import os
import pandas as pd
import urllib.request

def create_german_credit_dataset():
    # 1. Fetch official UCI German credit ground truth labels
    url_data = 'https://archive.ics.uci.edu/ml/machine-learning-databases/statlog/german/german.data'
    print("Fetching ground truth targets from UCI repository...")
    req = urllib.request.Request(url_data, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as response:
        content = response.read().decode('utf-8')

    lines = [line.strip().split() for line in content.strip().split('\n') if line.strip()]
    
    # 2. Extract features and target from UCI german.data
    # Attributes:
    # A1: Status of checking account
    # A2: Duration in month
    # A3: Credit history
    # A4: Purpose
    # A5: Credit amount
    # A6: Savings account/bonds
    # A7: Present employment since
    # A8: Installment rate in percentage of disposable income
    # A9: Personal status and sex
    # A10: Other debtors / guarantors
    # A11: Present residence since
    # A12: Property
    # A13: Age in years
    # A14: Other installment plans
    # A15: Housing
    # A16: Number of existing credits at this bank
    # A17: Job
    # A18: Number of people being liable to provide maintenance for
    # A19: Telephone
    # A20: foreign worker
    # Target: 1 = Good, 2 = Bad
    
    checking_map = {
        'A11': 'little',
        'A12': 'moderate',
        'A13': 'rich',
        'A14': 'NA'
    }
    
    saving_map = {
        'A61': 'little',
        'A62': 'moderate',
        'A63': 'quite rich',
        'A64': 'rich',
        'A65': 'NA'
    }
    
    housing_map = {
        'A151': 'rent',
        'A152': 'own',
        'A153': 'free'
    }
    
    job_map = {
        'A171': 0,
        'A172': 1,
        'A173': 2,
        'A174': 3
    }
    
    purpose_map = {
        'A40': 'car',
        'A41': 'car',
        'A42': 'furniture/equipment',
        'A43': 'radio/TV',
        'A44': 'domestic appliances',
        'A45': 'repairs',
        'A46': 'education',
        'A47': 'vacation/others',
        'A48': 'retraining',
        'A49': 'business',
        'A410': 'others'
    }
    
    sex_map = {
        'A91': 'male',
        'A92': 'female',
        'A93': 'male',
        'A94': 'male',
        'A95': 'female'
    }
    
    data_rows = []
    for idx, line in enumerate(lines):
        checking = checking_map.get(line[0], 'NA')
        duration = int(line[1])
        purpose = purpose_map.get(line[3], 'car')
        amount = int(line[4])
        saving = saving_map.get(line[5], 'NA')
        sex = sex_map.get(line[8], 'male')
        housing = housing_map.get(line[14], 'own')
        age = int(line[12])
        job = job_map.get(line[16], 2)
        target = 'good' if line[20] == '1' else 'bad'
        
        data_rows.append({
            'Index': idx,
            'Age': age,
            'Sex': sex,
            'Job': job,
            'Housing': housing,
            'Saving accounts': saving,
            'Checking account': checking,
            'Credit amount': amount,
            'Duration': duration,
            'Purpose': purpose,
            'Risk': target
        })
        
    df = pd.DataFrame(data_rows)
    df_out = df[['Age', 'Sex', 'Job', 'Housing', 'Saving accounts', 'Checking account', 'Credit amount', 'Duration', 'Purpose', 'Risk']]
    out_path = 'german_credit_data.csv'
    df_out.to_csv(out_path, index_label='')
    print(f"Dataset created successfully with {len(df_out)} rows!")
    print("Class distribution:")
    print(df_out['Risk'].value_counts())
    print("Sample rows:")
    print(df_out.head(5))

if __name__ == '__main__':
    create_german_credit_dataset()
