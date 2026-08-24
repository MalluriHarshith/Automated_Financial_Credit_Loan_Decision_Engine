# 🏦 Automated Financial Credit Loan Decision Engine

A Machine Learning project that predicts credit risk and provides automated loan approval, conditional review, or rejection using applicant financial and personal information.

## 📌 Project Overview

This project uses Machine Learning algorithms to analyze applicant attributes such as:

* Age
* Sex
* Job
* Housing
* Checking Account
* Saving Accounts
* Credit Amount
* Duration
* Loan Purpose

The system predicts credit risk, generates an approval probability, calculates a credit score, and provides a loan decision.

The project includes:

* Data Preprocessing
* Multiple ML Models
* Model Evaluation
* Credit Score Generation
* Loan Decision Engine
* Explainable AI (XAI)
* Model Analytics Dashboard

## 🚀 Technologies Used

* Python
* Pandas
* NumPy
* Scikit-learn
* HTML
* CSS
* JavaScript

## 📊 Machine Learning Models Used

* Random Forest
* Voting Ensemble
* Extra Trees
* Logistic Regression
* Gradient Boosting

## 📈 Model Performance

| **Model**           | **ROC-AUC** | **Accuracy** | **F1-Score** |
| ------------------- | ----------: | -----------: | -----------: |
| Random Forest       |   **77.3%** |    **76.0%** |    **82.9%** |
| Voting Ensemble     |       76.3% |        75.5% |        83.0% |
| Extra Trees         |       76.6% |        71.0% |        77.5% |
| Logistic Regression |       75.0% |        75.5% |    **83.7%** |
| Gradient Boosting   |       72.0% |        73.0% |        82.0% |

**Production Model:** Random Forest

## 💳 Loan Decision Rules

* **Approved:** Credit Score ≥ 680 and Approval Probability ≥ 60%
* **Conditional Review:** Credit Score between 570–679
* **Rejected:** Credit Score below 570 or high-risk conditions

## 🎯 Features

* Credit Risk Prediction
* Credit Score Generation
* Loan Approval Probability
* Multiple Model Comparison
* Automated Loan Decision
* Explainable AI Support
* Model Analytics
* Feature Importance Analysis
* ROC Curve Visualization

## 📂 Project Structure

```text
Automated_Financial_Credit_Loan_Decision_Engine/
│
├── models/
│   ├── all_models.pkl
│   ├── best_credit_model.pkl
│   ├── model_export.js
│   ├── model_metrics.json
│   └── preprocessor.pkl
│
├── temp_charts/
│   ├── feature_importance.png
│   ├── model_comparison.png
│   └── roc_curves.png
│
├── app.js
├── credit_engine.py
├── Credit_Risk_Model_Prototype...
├── german_credit_data.csv
├── index.html
├── prepare_dataset.py
├── server.py
├── styles.css
├── test_engine.py
├── train_models.py
├── README.md
└── .gitignore
```

## 📊 Visualizations

The project includes visualizations for model analysis:

* Feature Importance
* Model Comparison
* ROC Curves

These visualizations are stored in the `temp_charts/` directory.

## 🧠 Model Files

The `models/` directory contains the trained machine-learning components:

* `all_models.pkl` — Saved trained models
* `best_credit_model.pkl` — Selected production model
* `preprocessor.pkl` — Data preprocessing pipeline
* `model_metrics.json` — Model evaluation metrics
* `model_export.js` — Model-related exported data

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/MalluriHarshith/Automated_Financial_Credit_Loan_Decision_Engine.git
```

Install dependencies:

```bash
pip install -r requirements.txt
```

## ▶️ Run the Project

Start the backend server:

```bash
python server.py
```

The application runs on:

```text
http://localhost:8000
```

API documentation can be accessed at:

```text
http://localhost:8000/docs
```

## 🧪 Testing

Run the decision-engine tests:

```bash
python test_engine.py
```

## 🔬 Model Training

To train the machine-learning models:

```bash
python train_models.py
```

## 🗃️ Dataset Preparation

To prepare the dataset:

```bash
python prepare_dataset.py
```

## 📚 Dataset

The project uses a **German Credit Risk Dataset** containing **1,000 applicant records**.

The dataset contains demographic, employment, housing, and financial information used to predict credit risk.

## 👨‍💻 Author

**Harshith Malluri**

GitHub: [MalluriHarshith](https://github.com/MalluriHarshith)
