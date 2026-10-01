import os
import json
import joblib
import numpy as np
import pandas as pd

from sklearn.model_selection import train_test_split, cross_val_score, StratifiedKFold
from sklearn.preprocessing import RobustScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    roc_auc_score, confusion_matrix, roc_curve
)

from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier, ExtraTreesClassifier, VotingClassifier

def engineer_features(df):
    """
    Computes financial domain ratio features and ordinal balance indices.
    """
    df_feat = df.copy()
    
    # Handle missing / NA strings
    df_feat['Saving accounts'] = df_feat['Saving accounts'].fillna('unknown').replace({'NA': 'unknown'})
    df_feat['Checking account'] = df_feat['Checking account'].fillna('unknown').replace({'NA': 'unknown'})

    # Financial domain ratio features
    df_feat['Monthly_Burden'] = df_feat['Credit amount'] / np.maximum(df_feat['Duration'], 1)
    df_feat['Credit_to_Age'] = df_feat['Credit amount'] / np.maximum(df_feat['Age'], 18)
    df_feat['Burden_to_Age'] = df_feat['Monthly_Burden'] / np.maximum(df_feat['Age'], 18)
    df_feat['Log_Credit_Amount'] = np.log1p(df_feat['Credit amount'])

    # Ordinal mappings
    chk_map = {'unknown': 0, 'little': 1, 'moderate': 2, 'rich': 3}
    sav_map = {'unknown': 0, 'little': 1, 'moderate': 2, 'quite rich': 3, 'rich': 4}

    df_feat['Checking_Num'] = df_feat['Checking account'].map(chk_map).fillna(0)
    df_feat['Savings_Num'] = df_feat['Saving accounts'].map(sav_map).fillna(0)

    # Liquidity vs Burden Indices
    df_feat['Total_Liquidity'] = df_feat['Checking_Num'] * 2.0 + df_feat['Savings_Num']
    df_feat['Liquidity_Index'] = (1.0 + df_feat['Total_Liquidity']) / (1.0 + df_feat['Monthly_Burden'] / 100.0)
    df_feat['Duration_to_Age'] = df_feat['Duration'] / np.maximum(df_feat['Age'], 18)

    return df_feat

def train_and_evaluate():
    print("==================================================")
    print("   OPTIMIZED CREDIT MODEL TRAINING PIPELINE      ")
    print("==================================================")

    data_path = 'german_credit_data.csv'
    if not os.path.exists(data_path):
        raise FileNotFoundError(f"{data_path} not found!")

    df_raw = pd.read_csv(data_path)
    if '' in df_raw.columns or 'Unnamed: 0' in df_raw.columns:
        df_raw = df_raw.loc[:, ~df_raw.columns.str.contains('^Unnamed')]

    print(f"Loaded dataset: {len(df_raw)} records")

    # Apply Feature Engineering
    df = engineer_features(df_raw)

    # Target variable: 'good' -> 1 (Approved), 'bad' -> 0 (Rejected)
    df['Target'] = df['Risk'].apply(lambda x: 1 if str(x).strip().lower() == 'good' else 0)

    X = df.drop(columns=['Risk', 'Target'])
    y = df['Target']

    num_cols = [
        'Age', 'Credit amount', 'Duration', 'Monthly_Burden', 'Credit_to_Age',
        'Burden_to_Age', 'Log_Credit_Amount', 'Checking_Num', 'Savings_Num',
        'Total_Liquidity', 'Liquidity_Index', 'Duration_to_Age'
    ]
    cat_cols = ['Sex', 'Job', 'Housing', 'Saving accounts', 'Checking account', 'Purpose']

    print(f"Engineered numerical features ({len(num_cols)}): {num_cols}")
    print(f"Categorical features ({len(cat_cols)}): {cat_cols}")

    # Robust Preprocessing pipeline (Outlier resilient)
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', RobustScaler(), num_cols),
            ('cat', OneHotEncoder(handle_unknown='ignore', sparse_output=False), cat_cols)
        ]
    )

    # Stratified Train/Test Split (80% Train, 20% Test)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )

    print(f"Training set: {len(X_train)} samples | Testing set: {len(X_test)} samples")

    # Precision-tuned Classifier Algorithms
    rf_clf = RandomForestClassifier(
        n_estimators=350,
        max_depth=7,
        min_samples_split=2,
        class_weight='balanced',
        random_state=42,
        n_jobs=-1
    )
    gb_clf = GradientBoostingClassifier(
        n_estimators=100,
        learning_rate=0.05,
        max_depth=2,
        subsample=0.85,
        random_state=42
    )
    et_clf = ExtraTreesClassifier(
        n_estimators=350,
        max_depth=7,
        min_samples_split=3,
        class_weight={0: 1.6, 1: 1.0},
        random_state=42,
        n_jobs=-1
    )

    # Consensus Soft Voting Classifier with optimal weights
    voting_ensemble = VotingClassifier(
        estimators=[
            ('rf', rf_clf),
            ('gb', gb_clf),
            ('et', et_clf)
        ],
        voting='soft',
        weights=[3.0, 1.0, 2.0]
    )

    candidate_models = {
        'Voting Ensemble': voting_ensemble,
        'Random Forest': rf_clf,
        'Gradient Boosting': gb_clf,
        'Extra Trees': et_clf
    }

    os.makedirs('models', exist_ok=True)

    results = {}
    best_model_name = None
    best_roc_auc = -1.0
    best_pipeline = None

    skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)

    for name, clf in candidate_models.items():
        print(f"\n--- Training & Cross-Validating: {name} ---")
        pipeline = Pipeline(steps=[
            ('preprocessor', preprocessor),
            ('classifier', clf)
        ])

        # 5-Fold Stratified Cross-Validation
        cv_auc_scores = cross_val_score(pipeline, X_train, y_train, cv=skf, scoring='roc_auc')
        cv_acc_scores = cross_val_score(pipeline, X_train, y_train, cv=skf, scoring='accuracy')

        # Fit on training set
        pipeline.fit(X_train, y_train)

        # Predictions on holdout test set
        y_pred = pipeline.predict(X_test)
        y_proba = pipeline.predict_proba(X_test)[:, 1]

        acc = accuracy_score(y_test, y_pred)
        prec = precision_score(y_test, y_pred, zero_division=0)
        rec = recall_score(y_test, y_pred, zero_division=0)
        f1 = f1_score(y_test, y_pred, zero_division=0)
        auc = roc_auc_score(y_test, y_proba)
        cm = confusion_matrix(y_test, y_pred).tolist()

        # ROC Curve coordinates
        fpr, tpr, _ = roc_curve(y_test, y_proba)
        roc_points = [{'fpr': round(float(f), 4), 'tpr': round(float(t), 4)} for f, t in zip(fpr[::2], tpr[::2])]

        print(f"Test Accuracy: {acc*100:.2f}% | Test ROC-AUC: {auc:.4f} | F1-Score: {f1:.4f} | 5-Fold CV AUC: {cv_auc_scores.mean():.4f}")

        results[name] = {
            'accuracy': round(float(acc), 4),
            'precision': round(float(prec), 4),
            'recall': round(float(rec), 4),
            'f1_score': round(float(f1), 4),
            'roc_auc': round(float(auc), 4),
            'cv_roc_auc_mean': round(float(cv_auc_scores.mean()), 4),
            'cv_roc_auc_std': round(float(cv_auc_scores.std()), 4),
            'cv_accuracy_mean': round(float(cv_acc_scores.mean()), 4),
            'confusion_matrix': cm,
            'roc_curve': roc_points
        }

        if auc > best_roc_auc:
            best_roc_auc = auc
            best_model_name = name
            best_pipeline = pipeline

    print(f"\n==================================================")
    print(f"   BEST MODEL SELECTED: {best_model_name}")
    print(f"   HIGHEST ROC-AUC SCORE: {best_roc_auc:.4f}")
    print(f"==================================================")

    # Save artifacts
    joblib.dump(best_pipeline, 'models/best_credit_model.pkl')
    joblib.dump(best_pipeline.named_steps['preprocessor'], 'models/preprocessor.pkl')

    fitted_models = {
        name: Pipeline(steps=[('preprocessor', preprocessor), ('classifier', clf)]).fit(X_train, y_train)
        for name, clf in candidate_models.items()
    }
    joblib.dump(fitted_models, 'models/all_models.pkl')

    metrics_summary = {
        'best_model': best_model_name,
        'dataset_stats': {
            'total_samples': len(df),
            'approved_count': int((df['Target'] == 1).sum()),
            'rejected_count': int((df['Target'] == 0).sum()),
            'train_size': len(X_train),
            'test_size': len(X_test)
        },
        'models': results
    }

    with open('models/model_metrics.json', 'w') as f:
        json.dump(metrics_summary, f, indent=2)

    print("Saved models/best_credit_model.pkl, models/preprocessor.pkl, models/model_metrics.json successfully!")

    # Export JS data file for standalone web client
    js_content = f"window.CREDIT_MODEL_METRICS = {json.dumps(metrics_summary, indent=2)};\n"
    with open('models/model_export.js', 'w') as f:
        f.write(js_content)
    print("Exported models/model_export.js for web interface.")

if __name__ == '__main__':
    train_and_evaluate()
