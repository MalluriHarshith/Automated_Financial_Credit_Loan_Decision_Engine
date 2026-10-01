import os
import io
import json
import pandas as pd
from typing import List, Optional, Dict, Any
from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse, RedirectResponse
from pydantic import BaseModel, Field

from credit_engine import CreditDecisionEngine

app = FastAPI(
    title="Automated Financial Credit & Loan Decision Engine API",
    description="Machine Learning Powered Credit Scoring and Loan Approval API",
    version="1.0.0"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Credit Decision Engine
try:
    engine = CreditDecisionEngine()
except Exception as e:
    print(f"Warning initializing CreditDecisionEngine: {e}")
    engine = None

class ApplicantRequest(BaseModel):
    Age: int = Field(..., ge=18, le=100, example=35)
    Sex: str = Field(..., example="male")
    Job: int = Field(..., ge=0, le=3, example=2)
    Housing: str = Field(..., example="own")
    Saving_accounts: str = Field("little", alias="Saving accounts", example="moderate")
    Checking_account: str = Field("little", alias="Checking account", example="rich")
    Credit_amount: float = Field(..., alias="Credit amount", ge=100, example=3500)
    Duration: int = Field(..., ge=1, le=72, example=18)
    Purpose: str = Field(..., example="car")

    class Config:
        populate_by_name = True

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "engine_ready": engine is not None,
        "model": "Voting Ensemble Classifier",
        "dataset": "German Credit Risk Dataset (1,000 instances)"
    }

@app.get("/api/metrics")
def get_metrics():
    metrics_path = "models/model_metrics.json"
    if not os.path.exists(metrics_path):
        raise HTTPException(status_code=404, detail="Model metrics file not found. Run training script first.")
    with open(metrics_path, "r") as f:
        data = json.load(f)
    return data

@app.post("/api/predict")
def predict_single_application(applicant: Dict[str, Any]):
    if not engine:
        raise HTTPException(status_code=500, detail="Credit Engine is not initialized.")
    
    try:
        data_clean = {
            'Age': int(applicant.get('Age', 35)),
            'Sex': str(applicant.get('Sex', 'male')).lower(),
            'Job': int(applicant.get('Job') if applicant.get('Job') is not None else 2),
            'Housing': str(applicant.get('Housing', 'own')).lower(),
            'Saving accounts': str(applicant.get('Saving accounts', applicant.get('Saving_accounts', 'little'))).lower(),
            'Checking account': str(applicant.get('Checking account', applicant.get('Checking_account', 'little'))).lower(),
            'Credit amount': float(applicant.get('Credit amount', applicant.get('Credit_amount', 3000))),
            'Duration': int(applicant.get('Duration', 24)),
            'Purpose': str(applicant.get('Purpose', 'car')).lower()
        }
        
        result = engine.evaluate_applicant(data_clean)
        return {
            "success": True,
            "applicant": data_clean,
            "evaluation": result
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error evaluating application: {str(e)}")

@app.post("/api/batch-predict")
async def batch_predict(file: UploadFile = File(...)):
    if not engine:
        raise HTTPException(status_code=500, detail="Credit Engine is not initialized.")
    
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Only CSV files are supported.")
    
    try:
        content = await file.read()
        df = pd.read_csv(io.BytesIO(content))
        
        required_cols = ['Age', 'Sex', 'Job', 'Housing', 'Credit amount', 'Duration', 'Purpose']
        missing = [col for col in required_cols if col not in df.columns]
        if missing:
            raise HTTPException(status_code=400, detail=f"Missing required CSV columns: {missing}")

        results = []
        approved_count = 0
        conditional_count = 0
        rejected_count = 0
        total_credit_requested = 0.0

        for idx, row in df.iterrows():
            app_dict = {
                'Age': int(row.get('Age', 30)),
                'Sex': str(row.get('Sex', 'male')).lower(),
                'Job': int(row.get('Job') if pd.notna(row.get('Job')) else 2),
                'Housing': str(row.get('Housing', 'own')).lower(),
                'Saving accounts': str(row.get('Saving accounts', 'little')).lower() if pd.notna(row.get('Saving accounts')) else 'unknown',
                'Checking account': str(row.get('Checking account', 'little')).lower() if pd.notna(row.get('Checking account')) else 'unknown',
                'Credit amount': float(row.get('Credit amount', 2000)),
                'Duration': int(row.get('Duration', 12)),
                'Purpose': str(row.get('Purpose', 'car')).lower()
            }

            eval_res = engine.evaluate_applicant(app_dict)
            
            if eval_res['decision_code'] == 'APPROVE':
                approved_count += 1
            elif eval_res['decision_code'] == 'CONDITIONAL':
                conditional_count += 1
            else:
                rejected_count += 1

            total_credit_requested += app_dict['Credit amount']

            results.append({
                "applicant_id": f"APP-{idx+1:04d}",
                "age": app_dict['Age'],
                "sex": app_dict['Sex'],
                "purpose": app_dict['Purpose'],
                "credit_amount": app_dict['Credit amount'],
                "duration": app_dict['Duration'],
                "credit_score": eval_res['credit_score'],
                "decision": eval_res['decision'],
                "decision_code": eval_res['decision_code'],
                "risk_level": eval_res['risk_level'],
                "approval_probability": eval_res['approval_probability'],
                "status_color": eval_res['status_color']
            })

        total = len(results)
        summary = {
            "total_processed": total,
            "approved": approved_count,
            "conditional": conditional_count,
            "rejected": rejected_count,
            "approval_rate_pct": round((approved_count / max(total, 1)) * 100, 2),
            "average_credit_score": round(sum(r['credit_score'] for r in results) / max(total, 1), 1),
            "total_credit_volume_requested": total_credit_requested
        }

        return {
            "success": True,
            "summary": summary,
            "results": results
        }

    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to process CSV file: {str(e)}")

# Mount static model files
if os.path.exists("models"):
    app.mount("/models", StaticFiles(directory="models"), name="models")

# Static asset routes for frontend root files
@app.get("/")
def serve_index():
    if os.path.exists("index.html"):
        return FileResponse("index.html")
    return {"message": "Credit Engine API"}

@app.get("/dashboard")
def redirect_to_dashboard():
    return FileResponse("index.html") if os.path.exists("index.html") else RedirectResponse(url="/")

@app.get("/styles.css")
def serve_css():
    if os.path.exists("styles.css"):
        return FileResponse("styles.css", media_type="text/css")
    raise HTTPException(status_code=404, detail="styles.css not found")

@app.get("/app.js")
def serve_app_js():
    if os.path.exists("app.js"):
        return FileResponse("app.js", media_type="application/javascript")
    raise HTTPException(status_code=404, detail="app.js not found")

@app.get("/german_credit_data.csv")
def serve_dataset_csv():
    if os.path.exists("german_credit_data.csv"):
        return FileResponse("german_credit_data.csv", media_type="text/csv")
    raise HTTPException(status_code=404, detail="german_credit_data.csv not found")

if __name__ == "__main__":
    import uvicorn
    import webbrowser
    import threading

    def open_browser():
        webbrowser.open("http://localhost:8000/")

    # Open browser automatically on server launch (only once, avoiding reloader loops)
    if not os.environ.get("UVICORN_RELOADER_RUN"):
        threading.Timer(1.5, open_browser).start()

    uvicorn.run("server:app", host="0.0.0.0", port=8000, reload=True)

