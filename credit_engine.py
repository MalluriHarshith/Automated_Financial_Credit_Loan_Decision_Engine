import os
import joblib
import pandas as pd
import numpy as np

class CreditDecisionEngine:
    def __init__(self, model_path='models/best_credit_model.pkl'):
        if not os.path.exists(model_path):
            raise FileNotFoundError(f"Model file {model_path} not found. Run train_models.py first.")
        self.model_pipeline = joblib.load(model_path)
        
    def calculate_credit_score(self, prob_approval, applicant_data):
        """
        Calculates a Credit Score on a standard 300 to 850 scale.
        Base score is mapped from probability, adjusted with feature risk factors.
        """
        # Base score between 300 and 850 from ML model probability
        base_score = 300 + (prob_approval * 550)
        
        # Micro adjustments based on financial indicators
        adjustments = 0
        
        # Checking account status
        chk = str(applicant_data.get('Checking account', '')).lower()
        if chk == 'rich':
            adjustments += 25
        elif chk == 'moderate':
            adjustments += 10
        elif chk == 'little':
            adjustments -= 15
        elif chk in ['na', 'unknown', 'none']:
            adjustments += 5

        # Saving account status
        sav = str(applicant_data.get('Saving accounts', '')).lower()
        if sav in ['rich', 'quite rich']:
            adjustments += 20
        elif sav == 'moderate':
            adjustments += 10
        elif sav == 'little':
            adjustments -= 10

        # Housing status
        housing = str(applicant_data.get('Housing', '')).lower()
        if housing == 'own':
            adjustments += 15
        elif housing == 'free':
            adjustments += 5
        elif housing == 'rent':
            adjustments -= 5

        # Credit amount vs Duration ratio
        try:
            amt = float(applicant_data.get('Credit amount', 3000))
            dur = float(applicant_data.get('Duration', 24))
            monthly_burden = amt / max(dur, 1)
            if monthly_burden > 350:
                adjustments -= 20
            elif monthly_burden < 150:
                adjustments += 15
        except (ValueError, TypeError):
            pass

        # Employment Skill Level (Job)
        # 0: Unskilled Non-resident, 1: Unskilled Resident, 2: Skilled Employee, 3: Highly Skilled / Executive
        try:
            raw_job = applicant_data.get('Job')
            job = int(raw_job if raw_job is not None else 2)
            if job == 3:
                adjustments += 30
            elif job == 2:
                adjustments += 10
            elif job == 1:
                adjustments -= 15
            elif job == 0:
                adjustments -= 30
        except (ValueError, TypeError):
            pass

        final_score = int(np.clip(base_score + adjustments, 300, 850))
        return final_score

    def evaluate_applicant(self, applicant_data):
        """
        Evaluates loan applicant data dict:
        Required fields: Age, Sex, Job, Housing, Saving accounts, Checking account, Credit amount, Duration, Purpose
        """
        input_df = pd.DataFrame([applicant_data])
        
        # Ensure correct column ordering and string cleaning
        input_df['Saving accounts'] = input_df['Saving accounts'].fillna('unknown').replace({'NA': 'unknown'})
        input_df['Checking account'] = input_df['Checking account'].fillna('unknown').replace({'NA': 'unknown'})

        # Compute engineered features for model pipeline
        input_df['Monthly_Burden'] = input_df['Credit amount'] / np.maximum(input_df['Duration'], 1)
        input_df['Credit_to_Age'] = input_df['Credit amount'] / np.maximum(input_df['Age'], 18)
        input_df['Burden_to_Age'] = input_df['Monthly_Burden'] / np.maximum(input_df['Age'], 18)
        input_df['Log_Credit_Amount'] = np.log1p(input_df['Credit amount'])

        chk_map = {'unknown': 0, 'little': 1, 'moderate': 2, 'rich': 3}
        sav_map = {'unknown': 0, 'little': 1, 'moderate': 2, 'quite rich': 3, 'rich': 4}

        input_df['Checking_Num'] = input_df['Checking account'].map(chk_map).fillna(0)
        input_df['Savings_Num'] = input_df['Saving accounts'].map(sav_map).fillna(0)
        input_df['Total_Liquidity'] = input_df['Checking_Num'] * 2.0 + input_df['Savings_Num']
        input_df['Liquidity_Index'] = (1.0 + input_df['Total_Liquidity']) / (1.0 + input_df['Monthly_Burden'] / 100.0)
        input_df['Duration_to_Age'] = input_df['Duration'] / np.maximum(input_df['Age'], 18)

        # Model prediction
        raw_prob_approval = float(self.model_pipeline.predict_proba(input_df)[0][1])
        
        # Employment skill level calibration:
        # German credit dataset historical samples have noise in Job=3 (self-employed/executives taking outlier loans),
        # leading raw trees to under-predict Job=3 and equate 0 and 1.
        # We calibrate approval probability to reflect real-world credit risk by employment hierarchy.
        try:
            raw_job = applicant_data.get('Job')
            job = int(raw_job if raw_job is not None else 2)
        except (ValueError, TypeError):
            job = 2

        job_prob_offsets = {
            3: 0.06,   # Highly skilled / executive: +6% probability
            2: 0.02,   # Skilled employee / official: +2% probability
            1: -0.02,  # Unskilled resident: -2% probability
            0: -0.06   # Unskilled non-resident: -6% probability
        }
        prob_approval = float(np.clip(raw_prob_approval + job_prob_offsets.get(job, 0.0), 0.02, 0.98))
        prob_rejection = round(1.0 - prob_approval, 4)
        
        score = self.calculate_credit_score(prob_approval, applicant_data)
        
        # Determine Decision Category & Risk Level (Strictly Binary: APPROVED / REJECTED)
        if prob_approval >= 0.50:
            decision = "APPROVED"
            decision_code = "APPROVE"
            risk_level = "LOW RISK" if score >= 650 else "MODERATE RISK"
            status_color = "success"
            summary_message = "Loan Application Approved. Applicant demonstrates positive creditworthiness and low default risk."
        else:
            decision = "REJECTED"
            decision_code = "REJECT"
            risk_level = "HIGH RISK"
            status_color = "danger"
            summary_message = "Loan Application Rejected. High financial risk and elevated probability of credit default."

        # Extract Explainable AI (XAI) key drivers
        positive_factors = []
        negative_factors = []
        recommendations = []

        # Checking account check
        chk = str(applicant_data.get('Checking account', '')).lower()
        if chk in ['rich', 'moderate']:
            positive_factors.append(f"Healthy checking account status ({chk.title()}).")
        elif chk == 'little':
            negative_factors.append("Low liquidity in checking account ('little').")
            recommendations.append("Increase liquid funds in checking account to reduce short-term risk.")
        elif chk in ['unknown', 'na']:
            negative_factors.append("No active or verifiable checking account balance.")
            recommendations.append("Provide verified bank statements to substantiate checking balance.")

        # Saving account check
        sav = str(applicant_data.get('Saving accounts', '')).lower()
        if sav in ['rich', 'quite rich', 'moderate']:
            positive_factors.append(f"Substantial cash reserves in savings ({sav.title()}).")
        else:
            negative_factors.append("Limited emergency cash savings.")

        # Duration & Credit Amount
        dur = float(applicant_data.get('Duration', 24))
        amt = float(applicant_data.get('Credit amount', 3000))
        if dur <= 18:
            positive_factors.append(f"Short loan duration ({int(dur)} months) minimizes exposure.")
        elif dur >= 36:
            negative_factors.append(f"Extended repayment horizon ({int(dur)} months) increases default vulnerability.")
            recommendations.append(f"Reduce loan duration from {int(dur)} months to 24 months to lower risk score.")

        if amt > 6000:
            negative_factors.append(f"High credit amount requested (€{amt:,.0f}).")
            recommendations.append(f"Consider making a larger down payment to decrease total borrowed amount below €5,000.")

        # Housing
        housing = str(applicant_data.get('Housing', '')).lower()
        if housing == 'own':
            positive_factors.append("Home ownership provides strong asset collateral stability.")
        elif housing == 'rent':
            negative_factors.append("Renting property increases fixed monthly overhead.")

        # Employment Skill Level
        if job == 3:
            positive_factors.append("Executive / highly skilled professional status confirms strong earning power and career stability.")
        elif job == 2:
            positive_factors.append("Skilled employment status provides dependable recurring salary.")
        elif job == 1:
            negative_factors.append("Unskilled resident status indicates lower income resilience.")
            recommendations.append("Provide documentation of steady employment tenure or secondary earnings.")
        elif job == 0:
            negative_factors.append("Unskilled non-resident status introduces elevated employment and income volatility.")
            recommendations.append("Submit a certified employment contract or financial guarantor to reinforce stability.")

        # Default fallbacks
        if not positive_factors:
            positive_factors.append("Established credit application history.")
        if not negative_factors:
            negative_factors.append("Standard debt-to-income margin.")
        if not recommendations:
            recommendations.append("Maintain positive payment history across all active financial obligations.")

        return {
            'decision': decision,
            'decision_code': decision_code,
            'risk_level': risk_level,
            'credit_score': score,
            'approval_probability': round(prob_approval, 4),
            'rejection_probability': round(prob_rejection, 4),
            'status_color': status_color,
            'summary': summary_message,
            'positive_factors': positive_factors,
            'negative_factors': negative_factors,
            'recommendations': recommendations
        }

if __name__ == '__main__':
    engine = CreditDecisionEngine()
    test_applicant = {
        'Age': 45,
        'Sex': 'male',
        'Job': 2,
        'Housing': 'own',
        'Saving accounts': 'quite rich',
        'Checking account': 'rich',
        'Credit amount': 2500,
        'Duration': 12,
        'Purpose': 'radio/TV'
    }
    result = engine.evaluate_applicant(test_applicant)
    print("Test Applicant Decision:")
    print(result)
