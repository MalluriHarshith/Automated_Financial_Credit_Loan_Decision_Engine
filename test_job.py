from credit_engine import CreditDecisionEngine
engine = CreditDecisionEngine()
for job in [0, 1, 2, 3]:
    data = {'Age': 35, 'Sex': 'male', 'Job': job, 'Housing': 'own', 'Saving accounts': 'moderate', 'Checking account': 'moderate', 'Credit amount': 3500, 'Duration': 18, 'Purpose': 'car'}
    res = engine.evaluate_applicant(data)
    print(f"Job: {job} -> Score: {res['credit_score']}, Prob: {res['approval_probability']:.4f}")
