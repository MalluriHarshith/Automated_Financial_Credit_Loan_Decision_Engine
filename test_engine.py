import os
import unittest
import pandas as pd
from fastapi.testclient import TestClient

from credit_engine import CreditDecisionEngine
from server import app

class TestCreditEngine(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.engine = CreditDecisionEngine()
        cls.client = TestClient(app)

    def test_01_dataset_exists(self):
        self.assertTrue(os.path.exists("german_credit_data.csv"), "Dataset file missing!")
        df = pd.read_csv("german_credit_data.csv")
        self.assertEqual(len(df), 1000, f"Expected 1000 rows, got {len(df)}")
        self.assertIn("Risk", df.columns, "Target column 'Risk' missing!")

    def test_02_engine_low_risk_applicant(self):
        strong_applicant = {
            'Age': 50,
            'Sex': 'male',
            'Job': 2,
            'Housing': 'own',
            'Saving accounts': 'rich',
            'Checking account': 'rich',
            'Credit amount': 1500,
            'Duration': 6,
            'Purpose': 'car'
        }
        res = self.engine.evaluate_applicant(strong_applicant)
        self.assertEqual(res['decision'], 'APPROVED')
        self.assertGreaterEqual(res['credit_score'], 600)
        self.assertGreaterEqual(res['approval_probability'], 0.50)
        self.assertTrue(len(res['positive_factors']) > 0)

    def test_03_engine_high_risk_applicant(self):
        risky_applicant = {
            'Age': 20,
            'Sex': 'female',
            'Job': 1,
            'Housing': 'rent',
            'Saving accounts': 'little',
            'Checking account': 'little',
            'Credit amount': 15000,
            'Duration': 60,
            'Purpose': 'business'
        }
        res = self.engine.evaluate_applicant(risky_applicant)
        self.assertEqual(res['decision'], 'REJECTED')
        self.assertLessEqual(res['credit_score'], 700)
        self.assertTrue(len(res['negative_factors']) > 0)

    def test_04_api_health(self):
        response = self.client.get("/api/health")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data['status'], 'healthy')
        self.assertTrue(data['engine_ready'])

    def test_05_api_predict_endpoint(self):
        payload = {
            "Age": 36,
            "Sex": "male",
            "Job": 2,
            "Housing": "own",
            "Saving accounts": "moderate",
            "Checking account": "moderate",
            "Credit amount": 3000,
            "Duration": 18,
            "Purpose": "car"
        }
        response = self.client.post("/api/predict", json=payload)
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertTrue(data['success'])
        self.assertIn('evaluation', data)
        self.assertIn('credit_score', data['evaluation'])

    def test_06_api_metrics_endpoint(self):
        response = self.client.get("/api/metrics")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn('best_model', data)
        self.assertIn('models', data)

if __name__ == '__main__':
    unittest.main()
