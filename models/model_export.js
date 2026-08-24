window.CREDIT_MODEL_METRICS = {
  "best_model": "Random Forest",
  "dataset_stats": {
    "total_samples": 1000,
    "approved_count": 700,
    "rejected_count": 300,
    "train_size": 800,
    "test_size": 200
  },
  "models": {
    "Voting Ensemble": {
      "accuracy": 0.755,
      "precision": 0.8054,
      "recall": 0.8571,
      "f1_score": 0.8304,
      "roc_auc": 0.7635,
      "cv_roc_auc_mean": 0.7751,
      "cv_roc_auc_std": 0.0669,
      "cv_accuracy_mean": 0.7412,
      "confusion_matrix": [
        [
          31,
          29
        ],
        [
          20,
          120
        ]
      ],
      "feature_importances": [
        {
          "feature": "Liquidity_Index",
          "importance": 0.3495
        },
        {
          "feature": "Checking account_little",
          "importance": 0.2456
        },
        {
          "feature": "Checking account_unknown",
          "importance": 0.1949
        },
        {
          "feature": "Monthly_Burden",
          "importance": 0.1818
        },
        {
          "feature": "Checking_Num",
          "importance": 0.1774
        },
        {
          "feature": "Purpose_radio/TV",
          "importance": 0.1645
        },
        {
          "feature": "Purpose_education",
          "importance": 0.1626
        },
        {
          "feature": "Checking account_rich",
          "importance": 0.1575
        },
        {
          "feature": "Saving accounts_little",
          "importance": 0.1388
        },
        {
          "feature": "Duration",
          "importance": 0.1275
        },
        {
          "feature": "Saving accounts_rich",
          "importance": 0.1242
        },
        {
          "feature": "Savings_Num",
          "importance": 0.1241
        },
        {
          "feature": "Credit amount",
          "importance": 0.1228
        },
        {
          "feature": "Age",
          "importance": 0.1112
        },
        {
          "feature": "Saving accounts_unknown",
          "importance": 0.1107
        }
      ],
      "roc_curve": [
        {
          "fpr": 0.0,
          "tpr": 0.0
        },
        {
          "fpr": 0.0,
          "tpr": 0.0786
        },
        {
          "fpr": 0.0167,
          "tpr": 0.1357
        },
        {
          "fpr": 0.0333,
          "tpr": 0.15
        },
        {
          "fpr": 0.05,
          "tpr": 0.2071
        },
        {
          "fpr": 0.0667,
          "tpr": 0.2214
        },
        {
          "fpr": 0.0833,
          "tpr": 0.2571
        },
        {
          "fpr": 0.1,
          "tpr": 0.4214
        },
        {
          "fpr": 0.1167,
          "tpr": 0.45
        },
        {
          "fpr": 0.1333,
          "tpr": 0.4714
        },
        {
          "fpr": 0.15,
          "tpr": 0.4929
        },
        {
          "fpr": 0.1667,
          "tpr": 0.5357
        },
        {
          "fpr": 0.1833,
          "tpr": 0.5429
        },
        {
          "fpr": 0.2,
          "tpr": 0.5571
        },
        {
          "fpr": 0.2333,
          "tpr": 0.5857
        },
        {
          "fpr": 0.25,
          "tpr": 0.5929
        },
        {
          "fpr": 0.2667,
          "tpr": 0.6071
        },
        {
          "fpr": 0.2833,
          "tpr": 0.6429
        },
        {
          "fpr": 0.3,
          "tpr": 0.6643
        },
        {
          "fpr": 0.3167,
          "tpr": 0.7071
        },
        {
          "fpr": 0.3333,
          "tpr": 0.7571
        },
        {
          "fpr": 0.35,
          "tpr": 0.7857
        },
        {
          "fpr": 0.3667,
          "tpr": 0.8429
        },
        {
          "fpr": 0.4167,
          "tpr": 0.8571
        },
        {
          "fpr": 0.5,
          "tpr": 0.8857
        },
        {
          "fpr": 0.55,
          "tpr": 0.8929
        },
        {
          "fpr": 0.5667,
          "tpr": 0.9
        },
        {
          "fpr": 0.6333,
          "tpr": 0.9357
        },
        {
          "fpr": 0.6833,
          "tpr": 0.9429
        },
        {
          "fpr": 0.7167,
          "tpr": 0.95
        },
        {
          "fpr": 0.7333,
          "tpr": 0.9571
        },
        {
          "fpr": 0.75,
          "tpr": 0.9643
        },
        {
          "fpr": 0.7667,
          "tpr": 0.9786
        },
        {
          "fpr": 0.85,
          "tpr": 0.9857
        },
        {
          "fpr": 0.8833,
          "tpr": 0.9929
        },
        {
          "fpr": 0.9,
          "tpr": 1.0
        }
      ]
    },
    "Random Forest": {
      "accuracy": 0.76,
      "precision": 0.8286,
      "recall": 0.8286,
      "f1_score": 0.8286,
      "roc_auc": 0.7735,
      "cv_roc_auc_mean": 0.7701,
      "cv_roc_auc_std": 0.0671,
      "cv_accuracy_mean": 0.7463,
      "confusion_matrix": [
        [
          36,
          24
        ],
        [
          24,
          116
        ]
      ],
      "feature_importances": [
        {
          "feature": "Liquidity_Index",
          "importance": 0.104
        },
        {
          "feature": "Monthly_Burden",
          "importance": 0.1032
        },
        {
          "feature": "Credit_to_Age",
          "importance": 0.1026
        },
        {
          "feature": "Credit amount",
          "importance": 0.0919
        },
        {
          "feature": "Duration",
          "importance": 0.0821
        },
        {
          "feature": "Age",
          "importance": 0.0748
        },
        {
          "feature": "Checking_Num",
          "importance": 0.0719
        },
        {
          "feature": "Checking account_unknown",
          "importance": 0.07
        },
        {
          "feature": "Checking account_little",
          "importance": 0.0324
        },
        {
          "feature": "Savings_Num",
          "importance": 0.0291
        },
        {
          "feature": "Purpose_radio/TV",
          "importance": 0.0196
        },
        {
          "feature": "Saving accounts_little",
          "importance": 0.0192
        },
        {
          "feature": "Housing_own",
          "importance": 0.0143
        },
        {
          "feature": "Checking account_moderate",
          "importance": 0.0138
        },
        {
          "feature": "Purpose_business",
          "importance": 0.013
        }
      ],
      "roc_curve": [
        {
          "fpr": 0.0,
          "tpr": 0.0
        },
        {
          "fpr": 0.0,
          "tpr": 0.1929
        },
        {
          "fpr": 0.0667,
          "tpr": 0.2429
        },
        {
          "fpr": 0.0833,
          "tpr": 0.2857
        },
        {
          "fpr": 0.1,
          "tpr": 0.3929
        },
        {
          "fpr": 0.1167,
          "tpr": 0.4857
        },
        {
          "fpr": 0.1333,
          "tpr": 0.4929
        },
        {
          "fpr": 0.1667,
          "tpr": 0.5143
        },
        {
          "fpr": 0.2,
          "tpr": 0.5643
        },
        {
          "fpr": 0.2167,
          "tpr": 0.5714
        },
        {
          "fpr": 0.2333,
          "tpr": 0.5929
        },
        {
          "fpr": 0.25,
          "tpr": 0.6
        },
        {
          "fpr": 0.2667,
          "tpr": 0.6571
        },
        {
          "fpr": 0.2833,
          "tpr": 0.6857
        },
        {
          "fpr": 0.3,
          "tpr": 0.7429
        },
        {
          "fpr": 0.3167,
          "tpr": 0.75
        },
        {
          "fpr": 0.3333,
          "tpr": 0.7714
        },
        {
          "fpr": 0.3667,
          "tpr": 0.8071
        },
        {
          "fpr": 0.4,
          "tpr": 0.8357
        },
        {
          "fpr": 0.4167,
          "tpr": 0.85
        },
        {
          "fpr": 0.4333,
          "tpr": 0.8643
        },
        {
          "fpr": 0.4833,
          "tpr": 0.8714
        },
        {
          "fpr": 0.55,
          "tpr": 0.8857
        },
        {
          "fpr": 0.5667,
          "tpr": 0.9143
        },
        {
          "fpr": 0.6,
          "tpr": 0.9214
        },
        {
          "fpr": 0.6167,
          "tpr": 0.9357
        },
        {
          "fpr": 0.65,
          "tpr": 0.9429
        },
        {
          "fpr": 0.6833,
          "tpr": 0.95
        },
        {
          "fpr": 0.7,
          "tpr": 0.9714
        },
        {
          "fpr": 0.7833,
          "tpr": 0.9786
        },
        {
          "fpr": 0.8,
          "tpr": 0.9857
        },
        {
          "fpr": 0.8333,
          "tpr": 0.9929
        },
        {
          "fpr": 0.8833,
          "tpr": 1.0
        }
      ]
    },
    "Gradient Boosting": {
      "accuracy": 0.73,
      "precision": 0.7688,
      "recall": 0.8786,
      "f1_score": 0.82,
      "roc_auc": 0.7205,
      "cv_roc_auc_mean": 0.7633,
      "cv_roc_auc_std": 0.0573,
      "cv_accuracy_mean": 0.7488,
      "confusion_matrix": [
        [
          23,
          37
        ],
        [
          17,
          123
        ]
      ],
      "feature_importances": [
        {
          "feature": "Monthly_Burden",
          "importance": 0.1684
        },
        {
          "feature": "Credit_to_Age",
          "importance": 0.1364
        },
        {
          "feature": "Credit amount",
          "importance": 0.1076
        },
        {
          "feature": "Liquidity_Index",
          "importance": 0.1015
        },
        {
          "feature": "Age",
          "importance": 0.0827
        },
        {
          "feature": "Duration",
          "importance": 0.0714
        },
        {
          "feature": "Checking account_unknown",
          "importance": 0.0709
        },
        {
          "feature": "Checking_Num",
          "importance": 0.0667
        },
        {
          "feature": "Saving accounts_little",
          "importance": 0.0261
        },
        {
          "feature": "Checking account_little",
          "importance": 0.0232
        },
        {
          "feature": "Savings_Num",
          "importance": 0.018
        },
        {
          "feature": "Purpose_radio/TV",
          "importance": 0.0171
        },
        {
          "feature": "Purpose_education",
          "importance": 0.017
        },
        {
          "feature": "Sex_female",
          "importance": 0.0117
        },
        {
          "feature": "Purpose_business",
          "importance": 0.0116
        }
      ],
      "roc_curve": [
        {
          "fpr": 0.0,
          "tpr": 0.0
        },
        {
          "fpr": 0.0,
          "tpr": 0.0429
        },
        {
          "fpr": 0.0333,
          "tpr": 0.0857
        },
        {
          "fpr": 0.05,
          "tpr": 0.1286
        },
        {
          "fpr": 0.0667,
          "tpr": 0.2357
        },
        {
          "fpr": 0.0833,
          "tpr": 0.2429
        },
        {
          "fpr": 0.1,
          "tpr": 0.2571
        },
        {
          "fpr": 0.1167,
          "tpr": 0.4214
        },
        {
          "fpr": 0.1333,
          "tpr": 0.4643
        },
        {
          "fpr": 0.15,
          "tpr": 0.4714
        },
        {
          "fpr": 0.1667,
          "tpr": 0.4929
        },
        {
          "fpr": 0.1833,
          "tpr": 0.5214
        },
        {
          "fpr": 0.2333,
          "tpr": 0.5357
        },
        {
          "fpr": 0.25,
          "tpr": 0.5714
        },
        {
          "fpr": 0.3,
          "tpr": 0.6357
        },
        {
          "fpr": 0.3333,
          "tpr": 0.6714
        },
        {
          "fpr": 0.35,
          "tpr": 0.6857
        },
        {
          "fpr": 0.3667,
          "tpr": 0.7143
        },
        {
          "fpr": 0.3833,
          "tpr": 0.7214
        },
        {
          "fpr": 0.4,
          "tpr": 0.7429
        },
        {
          "fpr": 0.4167,
          "tpr": 0.7714
        },
        {
          "fpr": 0.45,
          "tpr": 0.7786
        },
        {
          "fpr": 0.4667,
          "tpr": 0.8071
        },
        {
          "fpr": 0.5167,
          "tpr": 0.8143
        },
        {
          "fpr": 0.5333,
          "tpr": 0.8286
        },
        {
          "fpr": 0.5667,
          "tpr": 0.8357
        },
        {
          "fpr": 0.5833,
          "tpr": 0.85
        },
        {
          "fpr": 0.6,
          "tpr": 0.8571
        },
        {
          "fpr": 0.6167,
          "tpr": 0.8857
        },
        {
          "fpr": 0.6667,
          "tpr": 0.8929
        },
        {
          "fpr": 0.6833,
          "tpr": 0.9
        },
        {
          "fpr": 0.7,
          "tpr": 0.9143
        },
        {
          "fpr": 0.7167,
          "tpr": 0.9214
        },
        {
          "fpr": 0.7333,
          "tpr": 0.9357
        },
        {
          "fpr": 0.75,
          "tpr": 0.9429
        },
        {
          "fpr": 0.7667,
          "tpr": 0.9714
        },
        {
          "fpr": 0.7833,
          "tpr": 0.9786
        },
        {
          "fpr": 0.8167,
          "tpr": 0.9857
        },
        {
          "fpr": 0.9667,
          "tpr": 1.0
        }
      ]
    },
    "Extra Trees": {
      "accuracy": 0.71,
      "precision": 0.8475,
      "recall": 0.7143,
      "f1_score": 0.7752,
      "roc_auc": 0.7663,
      "cv_roc_auc_mean": 0.7437,
      "cv_roc_auc_std": 0.0689,
      "cv_accuracy_mean": 0.7063,
      "confusion_matrix": [
        [
          42,
          18
        ],
        [
          40,
          100
        ]
      ],
      "feature_importances": [
        {
          "feature": "Checking account_unknown",
          "importance": 0.1442
        },
        {
          "feature": "Checking account_little",
          "importance": 0.0681
        },
        {
          "feature": "Checking_Num",
          "importance": 0.0673
        },
        {
          "feature": "Duration",
          "importance": 0.0582
        },
        {
          "feature": "Liquidity_Index",
          "importance": 0.0552
        },
        {
          "feature": "Credit_to_Age",
          "importance": 0.0446
        },
        {
          "feature": "Monthly_Burden",
          "importance": 0.043
        },
        {
          "feature": "Credit amount",
          "importance": 0.0405
        },
        {
          "feature": "Purpose_radio/TV",
          "importance": 0.0383
        },
        {
          "feature": "Age",
          "importance": 0.0373
        },
        {
          "feature": "Saving accounts_little",
          "importance": 0.0368
        },
        {
          "feature": "Checking account_moderate",
          "importance": 0.03
        },
        {
          "feature": "Savings_Num",
          "importance": 0.0237
        },
        {
          "feature": "Purpose_business",
          "importance": 0.0236
        },
        {
          "feature": "Housing_own",
          "importance": 0.0228
        }
      ],
      "roc_curve": [
        {
          "fpr": 0.0,
          "tpr": 0.0
        },
        {
          "fpr": 0.0,
          "tpr": 0.0571
        },
        {
          "fpr": 0.0167,
          "tpr": 0.1643
        },
        {
          "fpr": 0.0333,
          "tpr": 0.1857
        },
        {
          "fpr": 0.05,
          "tpr": 0.2
        },
        {
          "fpr": 0.0667,
          "tpr": 0.2286
        },
        {
          "fpr": 0.0833,
          "tpr": 0.2571
        },
        {
          "fpr": 0.1167,
          "tpr": 0.3714
        },
        {
          "fpr": 0.1333,
          "tpr": 0.4071
        },
        {
          "fpr": 0.15,
          "tpr": 0.4786
        },
        {
          "fpr": 0.1667,
          "tpr": 0.5143
        },
        {
          "fpr": 0.1833,
          "tpr": 0.5786
        },
        {
          "fpr": 0.2,
          "tpr": 0.6071
        },
        {
          "fpr": 0.2167,
          "tpr": 0.6571
        },
        {
          "fpr": 0.2333,
          "tpr": 0.6929
        },
        {
          "fpr": 0.2667,
          "tpr": 0.7
        },
        {
          "fpr": 0.2833,
          "tpr": 0.7143
        },
        {
          "fpr": 0.3,
          "tpr": 0.7214
        },
        {
          "fpr": 0.3667,
          "tpr": 0.75
        },
        {
          "fpr": 0.3833,
          "tpr": 0.7929
        },
        {
          "fpr": 0.4,
          "tpr": 0.8143
        },
        {
          "fpr": 0.4167,
          "tpr": 0.8286
        },
        {
          "fpr": 0.45,
          "tpr": 0.8571
        },
        {
          "fpr": 0.4833,
          "tpr": 0.8714
        },
        {
          "fpr": 0.5167,
          "tpr": 0.8929
        },
        {
          "fpr": 0.5333,
          "tpr": 0.9
        },
        {
          "fpr": 0.55,
          "tpr": 0.9071
        },
        {
          "fpr": 0.6167,
          "tpr": 0.9143
        },
        {
          "fpr": 0.65,
          "tpr": 0.9357
        },
        {
          "fpr": 0.6833,
          "tpr": 0.95
        },
        {
          "fpr": 0.7,
          "tpr": 0.9643
        },
        {
          "fpr": 0.75,
          "tpr": 0.9714
        },
        {
          "fpr": 0.7833,
          "tpr": 0.9929
        },
        {
          "fpr": 0.9,
          "tpr": 1.0
        }
      ]
    },
    "Logistic Regression": {
      "accuracy": 0.755,
      "precision": 0.7826,
      "recall": 0.9,
      "f1_score": 0.8372,
      "roc_auc": 0.7502,
      "cv_roc_auc_mean": 0.7716,
      "cv_roc_auc_std": 0.0689,
      "cv_accuracy_mean": 0.7337,
      "confusion_matrix": [
        [
          25,
          35
        ],
        [
          14,
          126
        ]
      ],
      "feature_importances": [
        {
          "feature": "Liquidity_Index",
          "importance": 1.1374
        },
        {
          "feature": "Checking account_little",
          "importance": 0.8587
        },
        {
          "feature": "Purpose_education",
          "importance": 0.6082
        },
        {
          "feature": "Checking account_rich",
          "importance": 0.6079
        },
        {
          "feature": "Purpose_radio/TV",
          "importance": 0.5829
        },
        {
          "feature": "Checking_Num",
          "importance": 0.504
        },
        {
          "feature": "Checking account_unknown",
          "importance": 0.4944
        },
        {
          "feature": "Saving accounts_little",
          "importance": 0.4733
        },
        {
          "feature": "Saving accounts_rich",
          "importance": 0.4721
        },
        {
          "feature": "Savings_Num",
          "importance": 0.4254
        },
        {
          "feature": "Monthly_Burden",
          "importance": 0.4127
        },
        {
          "feature": "Saving accounts_unknown",
          "importance": 0.3987
        },
        {
          "feature": "Duration",
          "importance": 0.2982
        },
        {
          "feature": "Credit amount",
          "importance": 0.2513
        },
        {
          "feature": "Age",
          "importance": 0.2501
        }
      ],
      "roc_curve": [
        {
          "fpr": 0.0,
          "tpr": 0.0
        },
        {
          "fpr": 0.0,
          "tpr": 0.0214
        },
        {
          "fpr": 0.0167,
          "tpr": 0.1357
        },
        {
          "fpr": 0.0333,
          "tpr": 0.15
        },
        {
          "fpr": 0.05,
          "tpr": 0.2071
        },
        {
          "fpr": 0.0667,
          "tpr": 0.3143
        },
        {
          "fpr": 0.1,
          "tpr": 0.3786
        },
        {
          "fpr": 0.1167,
          "tpr": 0.4429
        },
        {
          "fpr": 0.15,
          "tpr": 0.4643
        },
        {
          "fpr": 0.1667,
          "tpr": 0.4714
        },
        {
          "fpr": 0.2,
          "tpr": 0.4786
        },
        {
          "fpr": 0.2167,
          "tpr": 0.6071
        },
        {
          "fpr": 0.2333,
          "tpr": 0.6429
        },
        {
          "fpr": 0.2667,
          "tpr": 0.6857
        },
        {
          "fpr": 0.2833,
          "tpr": 0.7071
        },
        {
          "fpr": 0.3167,
          "tpr": 0.7357
        },
        {
          "fpr": 0.3333,
          "tpr": 0.7429
        },
        {
          "fpr": 0.3667,
          "tpr": 0.75
        },
        {
          "fpr": 0.3833,
          "tpr": 0.7786
        },
        {
          "fpr": 0.4167,
          "tpr": 0.7929
        },
        {
          "fpr": 0.45,
          "tpr": 0.8
        },
        {
          "fpr": 0.4667,
          "tpr": 0.8071
        },
        {
          "fpr": 0.4833,
          "tpr": 0.8214
        },
        {
          "fpr": 0.5,
          "tpr": 0.8429
        },
        {
          "fpr": 0.55,
          "tpr": 0.85
        },
        {
          "fpr": 0.5667,
          "tpr": 0.8643
        },
        {
          "fpr": 0.5833,
          "tpr": 0.9143
        },
        {
          "fpr": 0.6,
          "tpr": 0.9286
        },
        {
          "fpr": 0.75,
          "tpr": 0.9357
        },
        {
          "fpr": 0.7667,
          "tpr": 0.95
        },
        {
          "fpr": 0.7833,
          "tpr": 0.9571
        },
        {
          "fpr": 0.8333,
          "tpr": 0.9714
        },
        {
          "fpr": 0.85,
          "tpr": 0.9929
        },
        {
          "fpr": 0.9833,
          "tpr": 1.0
        }
      ]
    }
  }
};
