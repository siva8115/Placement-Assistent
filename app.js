// Elements
const screens = document.querySelectorAll('.screen');
const dashBtnStart = document.getElementById('btn-start-new');

// Student Form
const studentForm = document.getElementById('student-form');
const finalCandidateInfo = document.getElementById('final-candidate-info');

// Setup Panel
const setupCategoryBtns = document.querySelectorAll('#category-selector .option-btn');
const setupDifficultyBtns = document.querySelectorAll('#difficulty-selector .option-btn');
const btnBeginSession = document.getElementById('btn-begin-session');
const btnCancelSetup = document.getElementById('btn-cancel-setup');

// Session Panel
const sessionTimer = document.getElementById('session-timer');
const labelCategory = document.getElementById('label-category');
const labelDifficulty = document.getElementById('label-difficulty');
const labelProgress = document.getElementById('label-progress');
const questionText = document.getElementById('question-text');
const ratingBtns = document.querySelectorAll('.rating-btn');
const nextContainer = document.getElementById('next-container');
const btnNextQuestion = document.getElementById('btn-next-question');

// Result Panel
const resQuestions = document.getElementById('res-questions');
const resScore = document.getElementById('res-score');
const resTime = document.getElementById('res-time');
const resFeedback = document.getElementById('res-feedback');
const resTimeFeedback = document.getElementById('res-time-feedback');
const btnPlayAgain = document.getElementById('btn-play-again');
const btnGoDashboard = document.getElementById('btn-go-dashboard');
const btnCancelStudent = document.getElementById('btn-cancel-student');
const btnDetailBack = document.getElementById('btn-detail-back');

// Dashboard Stats
const statTotalCandidates = document.getElementById('stat-total-candidates');

// State
let appState = {
  candidateDetails: null,
  selectedCategory: 'HR',
  selectedDifficulty: 'Easy',
  currentQuestions: [],
  currentQuestionIndex: 0,
  timerInterval: null,
  timeSpentOnCurrent: 0,
  sessionData: []
};

// Data Storage (localStorage)
function loadUserStats() {
  const data = JSON.parse(localStorage.getItem('interviewStats')) || {
    totalSessions: 0,
    history: [], // [{ avgScore, avgTime, categoryScores }]
    categories: { HR: { score: 0, count: 0 }, Technical: { score: 0, count: 0 }, Situational: { score: 0, count: 0 } }
  };
  return data;
}

function saveUserStats(data) {
  localStorage.setItem('interviewStats', JSON.stringify(data));
}

// UI Navigation
function showScreen(screenId) {
  screens.forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

// Option Selectors
function setupOptionSelector(buttons, stateKey) {
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      appState[stateKey] = btn.getAttribute('data-value');
    });
  });
}
setupOptionSelector(setupCategoryBtns, 'selectedCategory');
setupOptionSelector(setupDifficultyBtns, 'selectedDifficulty');

// Initialization
function initDashboard() {
  const candidates = JSON.parse(localStorage.getItem('evaluatedCandidates')) || [];
  statTotalCandidates.textContent = candidates.length;

  renderCandidatesGrid();
}

studentForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  appState.candidateDetails = {
    name: document.getElementById('student-name').value,
    college: document.getElementById('student-college').value,
    regNo: document.getElementById('student-regno').value,
    mobile: document.getElementById('student-mobile').value
  };
  showScreen('setup-screen');
});

btnCancelStudent?.addEventListener('click', () => {
  showScreen('dashboard-screen');
});

dashBtnStart.addEventListener('click', () => {
  studentForm.reset();
  showScreen('student-screen');
});
btnCancelSetup.addEventListener('click', () => {
  showScreen('dashboard-screen');
});

// Session Management
btnBeginSession.addEventListener('click', startSession);

function startSession() {
  // Filter questions
  const filtered = questionBank.filter(q => 
    q.category === appState.selectedCategory && 
    q.difficulty === appState.selectedDifficulty
  );
  
  if (filtered.length === 0) {
    alert("No questions available for this selection.");
    return;
  }

  // Shuffle and set max 5 questions (or list length)
  appState.currentQuestions = filtered.sort(() => 0.5 - Math.random()).slice(0, 5);
  appState.currentQuestionIndex = 0;
  appState.sessionData = [];
  
  showScreen('session-screen');
  loadQuestion();
}

function loadQuestion() {
  const q = appState.currentQuestions[appState.currentQuestionIndex];
  
  labelCategory.textContent = q.category;
  labelCategory.className = `badge ${q.category.toLowerCase()}`;
  
  labelDifficulty.textContent = q.difficulty;
  labelDifficulty.className = `badge ${q.difficulty.toLowerCase()}`;
  
  labelProgress.textContent = `${appState.currentQuestionIndex + 1} / ${appState.currentQuestions.length}`;
  questionText.textContent = q.text;

  // Reset Rating Panel
  ratingBtns.forEach(b => {
    b.classList.remove('selected');
    b.disabled = false;
  });
  nextContainer.classList.remove('active');

  // Start Timer
  appState.timeSpentOnCurrent = 0;
  updateTimerUI();
  clearInterval(appState.timerInterval);
  appState.timerInterval = setInterval(() => {
    appState.timeSpentOnCurrent++;
    updateTimerUI();
  }, 1000);
}

function updateTimerUI() {
  const mins = String(Math.floor(appState.timeSpentOnCurrent / 60)).padStart(2, '0');
  const secs = String(appState.timeSpentOnCurrent % 60).padStart(2, '0');
  sessionTimer.textContent = `${mins}:${secs}`;
}

ratingBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Stop timer
    clearInterval(appState.timerInterval);
    
    // Disable buttons
    ratingBtns.forEach(b => b.disabled = true);
    btn.classList.add('selected');

    // Save Data
    appState.sessionData.push({
      question: appState.currentQuestions[appState.currentQuestionIndex],
      rating: parseInt(btn.getAttribute('data-score')),
      time: appState.timeSpentOnCurrent
    });

    nextContainer.classList.add('active');
    
    // Change button text if last question
    if (appState.currentQuestionIndex === appState.currentQuestions.length - 1) {
      btnNextQuestion.textContent = "Finish Session ✓";
    } else {
      btnNextQuestion.textContent = "Next Question ➔";
    }
  });
});

btnNextQuestion.addEventListener('click', () => {
  appState.currentQuestionIndex++;
  if (appState.currentQuestionIndex < appState.currentQuestions.length) {
    loadQuestion();
  } else {
    finishSession();
  }
});

function finishSession() {
  const stats = loadUserStats();
  
  const totalQ = appState.sessionData.length;
  const avgScore = appState.sessionData.reduce((acc, curr) => acc + curr.rating, 0) / totalQ;
  const avgTime = appState.sessionData.reduce((acc, curr) => acc + curr.time, 0) / totalQ;
  
  // Aggregate category stats
  const catScores = {};
  appState.sessionData.forEach(d => {
    if (!catScores[d.question.category]) catScores[d.question.category] = {score: 0, count: 0};
    catScores[d.question.category].score += d.rating;
    catScores[d.question.category].count++;
    
    // Update global category stats
    stats.categories[d.question.category].score += d.rating;
    stats.categories[d.question.category].count++;
  });

  stats.totalSessions++;
  stats.history.push({
    avgScore,
    avgTime,
    catScores
  });
  
  saveUserStats(stats);

  // Save to evaluated candidates
  const newCandidate = {
    id: Date.now().toString(),
    candidateDetails: appState.candidateDetails,
    interviewDate: new Date().toISOString(),
    selectedCategory: appState.selectedCategory,
    difficulty: appState.selectedDifficulty,
    totalQuestions: totalQ,
    avgScore: avgScore,
    avgTime: avgTime,
    categoryScores: catScores,
    questions: [...appState.sessionData]
  };
  const candidates = JSON.parse(localStorage.getItem('evaluatedCandidates')) || [];
  candidates.push(newCandidate);
  localStorage.setItem('evaluatedCandidates', JSON.stringify(candidates));

  showResultScreen(totalQ, avgScore, avgTime);
}

function showResultScreen(totalQ, avgScore, avgTime) {
  if (appState.candidateDetails) {
    finalCandidateInfo.innerHTML = `
      <h3>Candidate Review</h3>
      <p><strong>Name:</strong> ${appState.candidateDetails.name}</p>
      <p><strong>Reg. No:</strong> ${appState.candidateDetails.regNo}</p>
      <p><strong>College:</strong> ${appState.candidateDetails.college}</p>
      <p><strong>Mobile:</strong> ${appState.candidateDetails.mobile}</p>
    `;
    finalCandidateInfo.style.display = 'block';
  } else {
    finalCandidateInfo.style.display = 'none';
  }

  resQuestions.textContent = totalQ;
  resScore.textContent = avgScore.toFixed(1);
  resTime.textContent = Math.round(avgTime);
  
  const candidateName = appState.candidateDetails ? appState.candidateDetails.name : "Candidate";
  const category = appState.selectedCategory;
  const difficulty = appState.selectedDifficulty;

  let feedbackHTML = `<strong>Detailed Review for ${candidateName}:</strong><br><br>`;

  if (avgScore >= 2.5) {
    feedbackHTML += `Outstanding performance in the <strong>${category} (${difficulty})</strong> section! You demonstrated a deep understanding of the concepts and articulated your answers with great confidence. Maintain this level of clarity and structure in your responses.`;
    resFeedback.className = "result-feedback";
  } else if (avgScore >= 2.0) {
    feedbackHTML += `Good effort in the <strong>${category} (${difficulty})</strong> section. You have a solid foundational understanding, but there is room to provide more specific examples and elaborate on your points. Focus on structuring your thoughts more clearly before answering.`;
    resFeedback.className = "result-feedback needs-improvement";
  } else {
    feedbackHTML += `There are notable areas for improvement in the <strong>${category} (${difficulty})</strong> section. It is highly recommended to revisit the core concepts and practice your delivery. Try to break down your answers logically and use the STAR method for behavioral questions.`;
    resFeedback.className = "result-feedback needs-improvement";
  }

  resFeedback.innerHTML = feedbackHTML;

  let timeFeedbackHTML = `<strong>Pacing Analysis:</strong><br>`;
  if (avgTime > 60) {
    timeFeedbackHTML += `You are averaging ${Math.round(avgTime)} seconds per question, which is slightly longer than optimal. Work on delivering your answers more concisely without losing substance.`;
  } else if (avgTime < 15) {
    timeFeedbackHTML += `You are answering very fast (averaging ${Math.round(avgTime)} seconds per question). Ensure you are fully addressing all parts of the question rather than rushing.`;
  } else {
    timeFeedbackHTML += `Solid response time (averaging ${Math.round(avgTime)} seconds per question). You are taking an appropriate amount of time to think and respond thoughtfully.`;
  }

  resTimeFeedback.innerHTML = timeFeedbackHTML;

  showScreen('result-screen');
}

btnPlayAgain.addEventListener('click', () => {
  showScreen('setup-screen');
});

btnGoDashboard.addEventListener('click', () => {
  initDashboard();
  showScreen('dashboard-screen');
});

// App Startup
function renderCandidatesGrid() {
  const candidates = JSON.parse(localStorage.getItem('evaluatedCandidates')) || [];
  const grid = document.getElementById('candidates-grid');
  
  if (candidates.length === 0) {
    grid.innerHTML = '<div class="empty-state">No candidates evaluated yet.</div>';
    return;
  }
  
  grid.innerHTML = '';
  
  // Sort by highest average score
  const sortedCandidates = [...candidates].sort((a, b) => b.avgScore - a.avgScore);
  
  sortedCandidates.forEach((c, index) => {
    const rank = index + 1;
    const card = document.createElement('div');
    card.className = 'leaderboard-row' + (rank === 1 ? ' top-ranked' : '');
    
    const dateStr = new Date(c.interviewDate).toLocaleDateString();
    
    let topPerformerBadge = rank === 1 ? '<div class="top-performer-badge">★ Top Performer</div>' : '';
    
    card.innerHTML = `
      <div class="rank-column">
        <span class="rank-number">#${rank}</span>
      </div>
      <div class="info-column">
        <div class="info-header">
          <h4>${c.candidateDetails.name}</h4>
          ${topPerformerBadge}
        </div>
        <p class="card-subtitle">${c.candidateDetails.college}</p>
        <div class="details-row">
          <span>📅 ${dateStr}</span>
          <span>Questions: <strong>${c.totalQuestions}</strong></span>
          <span>Time/Q: <strong>${Math.round(c.avgTime)}s</strong></span>
          <span>Category: <strong>${c.selectedCategory}</strong></span>
        </div>
      </div>
      <div class="score-column">
        <div class="score-label">Avg. Score</div>
        <div class="score-value">${c.avgScore.toFixed(1)}</div>
      </div>
    `;
    
    card.addEventListener('click', () => showCandidateDetail(c));
    grid.appendChild(card);
  });
}

function showCandidateDetail(c) {
  document.getElementById('detail-candidate-info').innerHTML = `
    <h3>${c.candidateDetails.name}</h3>
    <p><strong>Reg. No:</strong> ${c.candidateDetails.regNo}</p>
    <p><strong>College:</strong> ${c.candidateDetails.college}</p>
    <p><strong>Mobile:</strong> ${c.candidateDetails.mobile}</p>
    <p><strong>Date:</strong> ${new Date(c.interviewDate).toLocaleString()}</p>
    <p><strong>Category:</strong> ${c.selectedCategory} (${c.difficulty})</p>
  `;
  
  document.getElementById('detail-stats-grid').innerHTML = `
    <div class="stat-card">
      <h3>Questions</h3>
      <div class="stat-value">${c.totalQuestions}</div>
    </div>
    <div class="stat-card">
      <h3>Avg Score</h3>
      <div class="stat-value">${c.avgScore.toFixed(1)}</div>
    </div>
    <div class="stat-card">
      <h3>Avg Time (s)</h3>
      <div class="stat-value">${Math.round(c.avgTime)}</div>
    </div>
  `;
  
  const feedbackEl = document.getElementById('detail-feedback');
  if (c.avgScore >= 2.5) {
    feedbackEl.innerHTML = `<strong>Final Evaluation:</strong> Outstanding performance. Strong communication skills and deep understanding of the concepts.`;
    feedbackEl.className = "result-feedback";
  } else if (c.avgScore >= 2.0) {
    feedbackEl.innerHTML = `<strong>Final Evaluation:</strong> Good effort. Has solid foundational understanding but needs improvement in elaborating specific examples.`;
    feedbackEl.className = "result-feedback needs-improvement";
  } else {
    feedbackEl.innerHTML = `<strong>Final Evaluation:</strong> Needs noted improvement. Recommended to revisit core concepts and refine delivery structure.`;
    feedbackEl.className = "result-feedback needs-improvement";
  }
  
  const qList = document.getElementById('detail-questions');
  qList.innerHTML = '';
  c.questions.forEach((q, i) => {
    const qItem = document.createElement('div');
    qItem.className = 'q-breakdown-item';
    const ratingStr = q.rating === 3 ? 'Good' : q.rating === 2 ? 'Average' : 'Poor';
    const ratingColor = q.rating === 3 ? 'var(--success)' : q.rating === 2 ? 'var(--warning)' : 'var(--danger)';
    qItem.innerHTML = `
      <div class="q-text"><strong>Q${i+1}:</strong> ${q.question.text}</div>
      <div class="q-meta">
        <span style="color: ${ratingColor}; font-weight: 600;">${ratingStr}</span>
        <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> ${q.time}s</span>
      </div>
    `;
    qList.appendChild(qItem);
  });
  
  showScreen('candidate-detail-screen');
}

btnDetailBack?.addEventListener('click', () => {
  showScreen('dashboard-screen');
});

// App Startup
function initApp() {
  initDashboard();
  showScreen('dashboard-screen');
}

initApp();
