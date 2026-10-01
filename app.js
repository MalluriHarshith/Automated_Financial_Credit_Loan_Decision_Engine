// Automated Financial Credit & Loan Decision Engine - Frontend Logic

document.addEventListener('DOMContentLoaded', () => {
  initNavTabs();
  initFormListeners();
  initPresets();
  checkApiHealth();
  
  // Initial evaluation with default form values
  evaluateCurrentForm();
  
  // Render Analytics if metrics available
  if (window.CREDIT_MODEL_METRICS) {
    renderAnalytics(window.CREDIT_MODEL_METRICS);
  } else {
    fetchMetricsFromApi();
  }
});

// API Base URL
const API_BASE = window.location.origin.includes('8000') ? '/api' : 'http://localhost:8000/api';

// Chart.js Global Instances (to prevent "Canvas is already in use" errors)
let chartComparison = null;
let chartRocCurve = null;

// Navigation Tab Switching
function initNavTabs() {
  const tabs = document.querySelectorAll('.nav-tab');
  const contents = document.querySelectorAll('.tab-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));

      tab.classList.add('active');
      const targetId = tab.getAttribute('data-tab');
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.classList.add('active');
      }

      // Re-render charts if opening analytics tab
      if (targetId === 'tab-analytics') {
        setTimeout(() => {
          if (window.CREDIT_MODEL_METRICS) {
            renderAnalytics(window.CREDIT_MODEL_METRICS);
          } else {
            fetchMetricsFromApi();
          }
        }, 50);
      }
    });
  });
}

// Health Check API
async function checkApiHealth() {
  const statusPill = document.getElementById('apiStatusPill');
  if (!statusPill) return;

  try {
    const res = await fetch(`${API_BASE}/health`);
    if (res.ok) {
      statusPill.innerHTML = `<div class="status-dot"></div> <span>API Connected</span>`;
      statusPill.style.borderColor = 'rgba(16, 185, 129, 0.4)';
    } else {
      throw new Error('API server offline');
    }
  } catch (err) {
    statusPill.innerHTML = `<div class="status-dot" style="background: var(--warning-amber); box-shadow: 0 0 10px var(--warning-amber);"></div> <span>Client Engine</span>`;
    statusPill.style.borderColor = 'rgba(245, 158, 11, 0.4)';
    statusPill.style.color = 'var(--warning-amber)';
  }
}

// Fetch Metrics from API
async function fetchMetricsFromApi() {
  try {
    const res = await fetch(`${API_BASE}/metrics`);
    if (res.ok) {
      const data = await res.json();
      window.CREDIT_MODEL_METRICS = data;
      renderAnalytics(data);
    }
  } catch (err) {
    console.log('Metrics API fetch failed, client analytics pending.', err);
  }
}

// Form & Presets Initialization
function initFormListeners() {
  const form = document.getElementById('loanForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    evaluateCurrentForm();
  });
}

function initPresets() {
  document.getElementById('presetLowRisk')?.addEventListener('click', () => {
    fillForm({
      Age: 48, Sex: 'male', Job: '2', Housing: 'own',
      Checking: 'rich', Saving: 'quite rich', Amount: 2500, Duration: 12, Purpose: 'car'
    });
  });

  document.getElementById('presetYoung')?.addEventListener('click', () => {
    fillForm({
      Age: 24, Sex: 'female', Job: '2', Housing: 'rent',
      Checking: 'moderate', Saving: 'little', Amount: 4200, Duration: 24, Purpose: 'furniture/equipment'
    });
  });

  document.getElementById('presetHighRisk')?.addEventListener('click', () => {
    fillForm({
      Age: 22, Sex: 'female', Job: '1', Housing: 'rent',
      Checking: 'little', Saving: 'little', Amount: 14500, Duration: 48, Purpose: 'business'
    });
  });

  document.getElementById('presetSenior')?.addEventListener('click', () => {
    fillForm({
      Age: 67, Sex: 'male', Job: '2', Housing: 'own',
      Checking: 'little', Saving: 'moderate', Amount: 1169, Duration: 6, Purpose: 'radio/TV'
    });
  });
}

function fillForm(data) {
  if (document.getElementById('inputAge')) document.getElementById('inputAge').value = data.Age;
  if (document.getElementById('inputSex')) document.getElementById('inputSex').value = data.Sex;
  if (document.getElementById('inputJob')) document.getElementById('inputJob').value = data.Job;
  if (document.getElementById('inputHousing')) document.getElementById('inputHousing').value = data.Housing;
  if (document.getElementById('inputChecking')) document.getElementById('inputChecking').value = data.Checking;
  if (document.getElementById('inputSaving')) document.getElementById('inputSaving').value = data.Saving;
  if (document.getElementById('inputAmount')) document.getElementById('inputAmount').value = data.Amount;
  if (document.getElementById('inputDuration')) document.getElementById('inputDuration').value = data.Duration;
  if (document.getElementById('inputPurpose')) document.getElementById('inputPurpose').value = data.Purpose;

  evaluateCurrentForm();
}

// Client-side Credit Scoring & Decision Logic
function evaluateCurrentForm() {
  const applicant = {
    Age: parseInt(document.getElementById('inputAge')?.value) || 35,
    Sex: document.getElementById('inputSex')?.value || 'male',
    Job: isNaN(parseInt(document.getElementById('inputJob')?.value)) ? 2 : parseInt(document.getElementById('inputJob').value),
    Housing: document.getElementById('inputHousing')?.value || 'own',
    'Checking account': document.getElementById('inputChecking')?.value || 'moderate',
    'Saving accounts': document.getElementById('inputSaving')?.value || 'moderate',
    'Credit amount': parseFloat(document.getElementById('inputAmount')?.value) || 3500,
    Duration: parseInt(document.getElementById('inputDuration')?.value) || 18,
    Purpose: document.getElementById('inputPurpose')?.value || 'car'
  };

  fetch(`${API_BASE}/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(applicant)
  })
  .then(res => {
    if (!res.ok) throw new Error('API request failed');
    return res.json();
  })
  .then(data => {
    if (data.success && data.evaluation) {
      updateDecisionUI(data.evaluation);
    } else {
      updateDecisionUI(clientSidePredict(applicant));
    }
  })
  .catch(err => {
    const clientResult = clientSidePredict(applicant);
    updateDecisionUI(clientResult);
  });
}

// Client-side prediction engine (fallback)
function clientSidePredict(app) {
  let score = 650;
  let probApprove = 0.70;

  // Checking Account
  const chk = String(app['Checking account'] || '').toLowerCase();
  if (chk === 'rich') { score += 75; probApprove += 0.15; }
  else if (chk === 'moderate') { score += 35; probApprove += 0.08; }
  else if (chk === 'little') { score -= 45; probApprove -= 0.12; }
  else if (chk === 'na' || chk === 'unknown') { score += 15; probApprove += 0.04; }

  // Savings Account
  const sav = String(app['Saving accounts'] || '').toLowerCase();
  if (['rich', 'quite rich'].includes(sav)) { score += 55; probApprove += 0.10; }
  else if (sav === 'moderate') { score += 25; probApprove += 0.05; }
  else if (sav === 'little') { score -= 25; probApprove -= 0.05; }

  // Housing
  const housing = String(app.Housing || '').toLowerCase();
  if (housing === 'own') { score += 40; probApprove += 0.06; }
  else if (housing === 'rent') { score -= 20; probApprove -= 0.04; }

  // Duration & Amount
  const dur = app.Duration || 18;
  const amt = app['Credit amount'] || 3500;

  if (dur <= 12) { score += 30; probApprove += 0.05; }
  else if (dur >= 36) { score -= 50; probApprove -= 0.12; }

  if (amt > 8000) { score -= 60; probApprove -= 0.15; }
  else if (amt < 2000) { score += 25; probApprove += 0.05; }

  // Employment Skill Level (Job: 0: Unskilled non-resident, 1: Unskilled resident, 2: Skilled, 3: Highly skilled)
  const job = isNaN(parseInt(app.Job)) ? 2 : parseInt(app.Job);
  if (job === 3) { score += 40; probApprove += 0.07; }
  else if (job === 2) { score += 15; probApprove += 0.02; }
  else if (job === 1) { score -= 15; probApprove -= 0.02; }
  else if (job === 0) { score -= 40; probApprove -= 0.07; }

  // Clamp values
  score = Math.min(850, Math.max(300, Math.round(score)));
  probApprove = Math.min(0.98, Math.max(0.05, probApprove));
  const probReject = 1.0 - probApprove;

  let decision, decision_code, risk_level, status_color, summary;
  if (probApprove >= 0.50) {
    decision = 'APPROVED'; decision_code = 'APPROVE'; risk_level = score >= 650 ? 'LOW RISK' : 'MODERATE RISK'; status_color = 'success';
    summary = 'Loan Application Approved. Applicant demonstrates positive creditworthiness and low default risk.';
  } else {
    decision = 'REJECTED'; decision_code = 'REJECT'; risk_level = 'HIGH RISK'; status_color = 'danger';
    summary = 'Loan Application Rejected. High financial risk and elevated probability of credit default.';
  }

  const positive_factors = [];
  const negative_factors = [];
  const recommendations = [];

  if (['rich', 'moderate'].includes(chk)) positive_factors.push(`Healthy checking balance (${chk}).`);
  else negative_factors.push(`Low checking liquidity (${chk}).`);

  if (['rich', 'quite rich', 'moderate'].includes(sav)) positive_factors.push(`Substantial cash reserves in savings.`);
  else negative_factors.push(`Limited emergency savings.`);

  if (housing === 'own') positive_factors.push('Property ownership asset stability.');
  else if (housing === 'rent') negative_factors.push('Renting adds monthly overhead.');

  if (dur <= 18) positive_factors.push(`Short loan period (${dur} months).`);
  else if (dur >= 36) {
    negative_factors.push(`Extended loan horizon (${dur} months).`);
    recommendations.push(`Reduce loan duration to 24 months to lower exposure.`);
  }

  if (amt > 6000) {
    negative_factors.push(`Large loan requested (€${amt.toLocaleString()}).`);
    recommendations.push(`Consider a down payment to reduce loan total under €5,000.`);
  }

  // Employment status explainability
  if (job === 3) {
    positive_factors.push("Executive / highly skilled professional status confirms strong earning power and career stability.");
  } else if (job === 2) {
    positive_factors.push("Skilled employment status provides dependable recurring salary.");
  } else if (job === 1) {
    negative_factors.push("Unskilled resident status indicates lower income resilience.");
    recommendations.push("Provide documentation of steady employment tenure or supplementary income.");
  } else if (job === 0) {
    negative_factors.push("Unskilled non-resident status introduces elevated employment volatility.");
    recommendations.push("Submit a certified employment contract or financial guarantor to reinforce stability.");
  }

  if (!positive_factors.length) positive_factors.push('Standard application history.');
  if (!negative_factors.length) negative_factors.push('Standard debt margin.');
  if (!recommendations.length) recommendations.push('Maintain clean credit payment history.');

  return {
    decision, decision_code, risk_level, credit_score: score,
    approval_probability: Math.round(probApprove * 1000) / 1000,
    rejection_probability: Math.round(probReject * 1000) / 1000,
    status_color, summary, positive_factors, negative_factors, recommendations
  };
}

// Update UI with Decision Results
function updateDecisionUI(res) {
  if (!res) return;

  const scoreValEl = document.getElementById('scoreValue');
  if (scoreValEl) {
    animateCounter(scoreValEl, parseInt(scoreValEl.textContent) || 300, res.credit_score || 650, 800);
  }

  // SVG Gauge Arc (Circumference = 2 * PI * 68 = 427.25)
  const maxScore = 850;
  const minScore = 300;
  const currentScore = res.credit_score || 650;
  const pct = (currentScore - minScore) / (maxScore - minScore);
  const strokeDashoffset = 427.25 * (1 - Math.min(1, Math.max(0, pct)));
  
  const gaugeArc = document.getElementById('gaugeArc');
  if (gaugeArc) {
    gaugeArc.style.strokeDashoffset = strokeDashoffset;
  }

  // Decision Badge
  const badge = document.getElementById('decisionBadge');
  if (badge) {
    badge.className = `decision-badge ${res.status_color || 'success'}`;
    let iconClass = 'fa-circle-check';
    if (res.status_color === 'warning') iconClass = 'fa-circle-exclamation';
    if (res.status_color === 'danger') iconClass = 'fa-circle-xmark';
    badge.innerHTML = `<i class="fa-solid ${iconClass}"></i> ${res.decision || 'APPROVED'}`;
  }

  // Risk Level
  const riskSpan = document.getElementById('riskSpan');
  if (riskSpan) {
    riskSpan.textContent = res.risk_level || 'LOW RISK';
    if (res.status_color === 'success') riskSpan.style.color = 'var(--success-emerald)';
    if (res.status_color === 'warning') riskSpan.style.color = 'var(--warning-amber)';
    if (res.status_color === 'danger') riskSpan.style.color = 'var(--danger-rose)';
  }

  // Probability Bars
  const appProb = res.approval_probability !== undefined ? res.approval_probability : 0.75;
  const rejProb = res.rejection_probability !== undefined ? res.rejection_probability : 0.25;

  const appPct = (appProb * 100).toFixed(1);
  const rejPct = (rejProb * 100).toFixed(1);

  if (document.getElementById('probApproveText')) document.getElementById('probApproveText').textContent = `${appPct}%`;
  if (document.getElementById('probRejectText')) document.getElementById('probRejectText').textContent = `${rejPct}%`;
  if (document.getElementById('probApproveBar')) document.getElementById('probApproveBar').style.width = `${appPct}%`;
  if (document.getElementById('probRejectBar')) document.getElementById('probRejectBar').style.width = `${rejPct}%`;

  // Rationale Summary
  if (document.getElementById('summaryText')) {
    document.getElementById('summaryText').textContent = res.summary || '';
  }

  // XAI Lists
  renderList('positiveList', res.positive_factors || [], 'fa-check');
  renderList('negativeList', res.negative_factors || [], 'fa-xmark');
  renderList('recommendationList', res.recommendations || [], 'fa-arrow-right');
}

function renderList(elementId, items, icon) {
  const container = document.getElementById(elementId);
  if (!container) return;
  container.innerHTML = items.map(item => `<li><i class="fa-solid ${icon}"></i> ${item}</li>`).join('');
}

function animateCounter(el, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    el.textContent = Math.floor(progress * (end - start) + start);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// Batch Processor Implementation
function initBatchProcessor() {
  const dropzone = document.getElementById('csvDropzone');
  const fileInput = document.getElementById('csvFileInput');

  if (dropzone) {
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.style.borderColor = 'var(--primary-cyan)';
    });

    dropzone.addEventListener('dragleave', () => {
      dropzone.style.borderColor = 'rgba(0, 240, 255, 0.3)';
    });

    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.style.borderColor = 'rgba(0, 240, 255, 0.3)';
      if (e.dataTransfer.files.length) {
        handleBatchCsvFile(e.dataTransfer.files[0]);
      }
    });
  }

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length) {
        handleBatchCsvFile(e.target.files[0]);
      }
    });
  }

  document.getElementById('btnLoadSampleCsv')?.addEventListener('click', () => {
    fetch('german_credit_data.csv')
      .then(res => res.text())
      .then(csvText => {
        processCsvText(csvText);
      })
      .catch(err => {
        // Fallback sample data if file fetch fails
        processCsvText(generateSampleCsvText());
      });
  });

  document.getElementById('btnExportCsv')?.addEventListener('click', () => {
    exportBatchResultsCsv();
  });
}

function handleBatchCsvFile(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    processCsvText(e.target.result);
  };
  reader.readAsText(file);
}

let currentBatchResults = [];

function processCsvText(csvText) {
  if (!csvText) return;
  const lines = csvText.trim().split('\n');
  if (lines.length < 2) return;

  const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
  const dataRows = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim().replace(/^"|"$/g, ''));
    if (values.length < headers.length) continue;
    const row = {};
    headers.forEach((h, idx) => {
      row[h] = values[idx];
    });
    dataRows.push(row);
  }

  let approved = 0, conditional = 0, rejected = 0;
  let scoreSum = 0;

  currentBatchResults = dataRows.map((row, idx) => {
    const applicant = {
      Age: parseInt(row.Age) || 30,
      Sex: (row.Sex || 'male').toLowerCase(),
      Job: isNaN(parseInt(row.Job)) ? 2 : parseInt(row.Job),
      Housing: (row.Housing || 'own').toLowerCase(),
      'Checking account': row['Checking account'] || 'little',
      'Saving accounts': row['Saving accounts'] || 'little',
      'Credit amount': parseFloat(row['Credit amount']) || 2000,
      Duration: parseInt(row.Duration) || 12,
      Purpose: (row.Purpose || 'car').toLowerCase()
    };

    const res = clientSidePredict(applicant);
    if (res.decision_code === 'APPROVE') approved++;
    else if (res.decision_code === 'CONDITIONAL') conditional++;
    else rejected++;

    scoreSum += res.credit_score;

    return {
      id: 'APP-' + String(idx + 1).padStart(4, '0'),
      age: applicant.Age,
      sex: applicant.Sex,
      purpose: applicant.Purpose,
      amount: applicant['Credit amount'],
      duration: applicant.Duration,
      score: res.credit_score,
      decision: res.decision,
      status_color: res.status_color,
      risk_level: res.risk_level,
      prob: res.approval_probability
    };
  });

  const total = currentBatchResults.length;
  if (document.getElementById('kpiTotal')) document.getElementById('kpiTotal').textContent = total.toLocaleString();
  if (document.getElementById('kpiApproved')) document.getElementById('kpiApproved').textContent = approved.toLocaleString();
  if (document.getElementById('kpiRate')) document.getElementById('kpiRate').textContent = `${((approved / total) * 100).toFixed(1)}%`;
  if (document.getElementById('kpiAvgScore')) document.getElementById('kpiAvgScore').textContent = Math.round(scoreSum / total);

  renderBatchTable(currentBatchResults.slice(0, 100)); // Show top 100
  const exportBtn = document.getElementById('btnExportCsv');
  if (exportBtn) exportBtn.disabled = false;
}

function renderBatchTable(rows) {
  const tbody = document.getElementById('batchTableBody');
  if (!tbody) return;
  
  tbody.innerHTML = rows.map(r => `
    <tr>
      <td><code>${r.id}</code></td>
      <td>${r.age}</td>
      <td>${r.sex}</td>
      <td>${r.purpose}</td>
      <td>€${r.amount.toLocaleString()}</td>
      <td>${r.duration}m</td>
      <td><strong style="font-family: var(--font-mono);">${r.score}</strong></td>
      <td><span class="decision-badge ${r.status_color}" style="font-size: 0.75rem; padding: 0.25rem 0.6rem;">${r.decision}</span></td>
      <td>${r.risk_level}</td>
      <td>${(r.prob * 100).toFixed(1)}%</td>
    </tr>
  `).join('');
}

function exportBatchResultsCsv() {
  if (!currentBatchResults.length) return;
  let csv = 'ID,Age,Sex,Purpose,Credit Amount,Duration,Credit Score,Decision,Risk Level,Approval Probability\n';
  currentBatchResults.forEach(r => {
    csv += `${r.id},${r.age},${r.sex},${r.purpose},${r.amount},${r.duration},${r.score},${r.decision},${r.risk_level},${r.prob}\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.setAttribute('hidden', '');
  a.setAttribute('href', url);
  a.setAttribute('download', 'credit_decision_report.csv');
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function generateSampleCsvText() {
  return `Age,Sex,Job,Housing,Saving accounts,Checking account,Credit amount,Duration,Purpose
67,male,2,own,NA,little,1169,6,radio/TV
22,female,2,own,little,moderate,5951,48,radio/TV
49,male,1,own,little,NA,2096,12,education
45,male,2,free,little,little,7882,42,furniture/equipment
53,male,2,free,little,little,4870,24,car
35,male,1,free,NA,NA,9055,36,education
53,male,2,own,quite rich,NA,2835,24,furniture/equipment
35,male,3,rent,little,moderate,6948,36,car
61,male,1,own,rich,NA,3059,12,radio/TV
28,male,3,own,little,moderate,5234,30,car`;
}

// Render Analytics Dashboard Charts
function renderAnalytics(metrics) {
  if (!metrics || !metrics.models) return;

  const grid = document.getElementById('modelsCardsGrid');
  if (grid) {
    const models = metrics.models;
    const bestModel = metrics.best_model || 'Random Forest';

    grid.innerHTML = Object.entries(models).map(([name, m]) => `
      <div class="glass-panel model-card ${name === bestModel ? 'active-model' : ''}">
        <h4 style="font-weight: 700; margin-bottom: 0.5rem; font-size: 0.95rem; color: var(--text-main);">${name}</h4>
        <div style="font-size: 1.6rem; font-weight: 800; font-family: var(--font-mono); color: var(--primary-cyan);">
          ${(m.roc_auc * 100).toFixed(1)}% <span style="font-size: 0.75rem; color: var(--text-dim); font-weight: 600;">ROC-AUC</span>
        </div>
        <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.5rem; display: flex; justify-content: space-between;">
          <span>Accuracy: <strong>${(m.accuracy * 100).toFixed(1)}%</strong></span>
          <span>F1: <strong>${(m.f1_score * 100).toFixed(1)}%</strong></span>
        </div>
      </div>
    `).join('');
  }

  const models = metrics.models;
  const bestModel = metrics.best_model || Object.keys(models)[0];

  renderComparisonChart(models);
  if (models[bestModel]) {
    renderConfusionMatrix(models[bestModel].confusion_matrix);
  }
  renderRocCurveChart(models);
}

function renderComparisonChart(models) {
  const canvas = document.getElementById('chartModelComparison');
  if (!canvas || typeof Chart === 'undefined') return;
  const ctx = canvas.getContext('2d');

  if (chartComparison) {
    chartComparison.destroy();
  }

  const labels = Object.keys(models);
  const accuracyData = labels.map(k => models[k].accuracy);
  const rocAucData = labels.map(k => models[k].roc_auc);
  const f1Data = labels.map(k => models[k].f1_score);

  chartComparison = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'ROC-AUC', data: rocAucData, backgroundColor: '#0284c7', borderRadius: 4 },
        { label: 'Accuracy', data: accuracyData, backgroundColor: '#3b82f6', borderRadius: 4 },
        { label: 'F1-Score', data: f1Data, backgroundColor: '#10b981', borderRadius: 4 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { 
        legend: { 
          labels: { 
            color: '#1e293b',
            font: { family: 'Inter, sans-serif', weight: 600 }
          } 
        } 
      },
      scales: {
        x: { 
          ticks: { color: '#64748b', font: { family: 'Inter, sans-serif', weight: 600 } }, 
          grid: { color: '#f1f5f9' } 
        },
        y: { 
          min: 0.5, 
          max: 1.0, 
          ticks: { color: '#64748b', font: { family: 'Inter, sans-serif' } }, 
          grid: { color: '#f1f5f9' } 
        }
      }
    }
  });
}

function renderConfusionMatrix(cm) {
  const container = document.getElementById('confusionMatrixContainer');
  if (!container || !cm || !Array.isArray(cm) || cm.length < 2) return;

  const [[tn, fp], [fn, tp]] = cm;
  container.innerHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: 100%; max-width: 340px; text-align: center;">
      <div style="background: #ecfdf5; border: 1px solid #a7f3d0; padding: 1.25rem; border-radius: 8px;">
        <div style="font-size: 2rem; font-weight: 800; color: #059669; font-family: var(--font-mono);">${tp}</div>
        <div style="font-size: 0.75rem; color: #065f46; font-weight: 700; text-transform: uppercase; margin-top: 4px;">True Positive (Good)</div>
      </div>
      <div style="background: #fff1f2; border: 1px solid #fecdd3; padding: 1.25rem; border-radius: 8px;">
        <div style="font-size: 2rem; font-weight: 800; color: #e11d48; font-family: var(--font-mono);">${fp}</div>
        <div style="font-size: 0.75rem; color: #9f1239; font-weight: 700; text-transform: uppercase; margin-top: 4px;">False Positive</div>
      </div>
      <div style="background: #fff1f2; border: 1px solid #fecdd3; padding: 1.25rem; border-radius: 8px;">
        <div style="font-size: 2rem; font-weight: 800; color: #e11d48; font-family: var(--font-mono);">${fn}</div>
        <div style="font-size: 0.75rem; color: #9f1239; font-weight: 700; text-transform: uppercase; margin-top: 4px;">False Negative</div>
      </div>
      <div style="background: #ecfdf5; border: 1px solid #a7f3d0; padding: 1.25rem; border-radius: 8px;">
        <div style="font-size: 2rem; font-weight: 800; color: #059669; font-family: var(--font-mono);">${tn}</div>
        <div style="font-size: 0.75rem; color: #065f46; font-weight: 700; text-transform: uppercase; margin-top: 4px;">True Negative (Bad)</div>
      </div>
    </div>
  `;
}

function renderRocCurveChart(models) {
  const canvas = document.getElementById('chartRocCurve');
  if (!canvas || !models || typeof Chart === 'undefined') return;
  const ctx = canvas.getContext('2d');

  if (chartRocCurve) {
    chartRocCurve.destroy();
  }

  const colors = ['#0284c7', '#8b5cf6', '#10b981', '#f59e0b'];
  const datasets = Object.keys(models).map((key, idx) => {
    const pts = models[key].roc_curve || [];
    return {
      label: key,
      data: pts.map(p => ({ x: p.fpr, y: p.tpr })),
      borderColor: colors[idx % colors.length],
      backgroundColor: colors[idx % colors.length],
      borderWidth: 2.5,
      pointRadius: 2,
      fill: false,
      tension: 0.2
    };
  });

  datasets.push({
    label: 'Random Guess',
    data: [{ x: 0, y: 0 }, { x: 1, y: 1 }],
    borderColor: '#94a3b8',
    borderDash: [5, 5],
    borderWidth: 1.5,
    pointRadius: 0,
    fill: false
  });

  chartRocCurve = new Chart(ctx, {
    type: 'line',
    data: { datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { 
        legend: { 
          labels: { 
            color: '#1e293b',
            font: { family: 'Inter, sans-serif', weight: 600 }
          } 
        } 
      },
      scales: {
        x: { 
          type: 'linear', 
          min: 0, 
          max: 1, 
          title: { display: true, text: 'False Positive Rate', color: '#475569', font: { weight: 600 } }, 
          ticks: { color: '#64748b' }, 
          grid: { color: '#f1f5f9' } 
        },
        y: { 
          type: 'linear', 
          min: 0, 
          max: 1, 
          title: { display: true, text: 'True Positive Rate', color: '#475569', font: { weight: 600 } }, 
          ticks: { color: '#64748b' }, 
          grid: { color: '#f1f5f9' } 
        }
      }
    }
  });
}
