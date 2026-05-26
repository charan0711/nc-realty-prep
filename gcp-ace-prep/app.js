// State
let currentPage = 'home';
let fcCards = [], fcIndex = 0, fcFlipped = false;
let quizQuestions = [], quizIndex = 0, quizScore = 0, quizCount = 10, quizTopic = 'all', quizAnswered = false;
let progress = JSON.parse(localStorage.getItem('gcp_progress') || '{}');

// Navigation
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  const navBtn = document.querySelector('[data-page="' + page + '"]');
  if (navBtn) navBtn.classList.add('active');
  currentPage = page;
  if (page === 'study') renderStudy();
  if (page === 'flashcards') initFlashcards();
  if (page === 'quiz') initQuiz();
  if (page === 'progress') renderProgress();
  window.scrollTo(0, 0);
}

// STUDY
function renderStudy() {
  document.getElementById('core-topics').innerHTML = TOPICS.core.map(t => topicItem(t)).join('');
  document.getElementById('compute-topics').innerHTML = TOPICS.compute.map(t => topicItem(t)).join('');
  document.getElementById('data-topics').innerHTML = TOPICS.data.map(t => topicItem(t)).join('');
}

function topicItem(t) {
  const done = progress[t.id] ? '✅' : '›';
  const doneClass = progress[t.id] ? 'topic-done' : 'topic-arrow';
  return `<div class="topic-item" onclick="openTopic('${t.id}')">
    <div class="topic-item-left">
      <span class="topic-name">${t.icon} ${t.name}</span>
      <span class="topic-meta">${t.weight}</span>
    </div>
    <span class="${doneClass}">${done}</span>
  </div>`;
}

function openTopic(id) {
  const allTopics = [...TOPICS.core, ...TOPICS.compute, ...TOPICS.data];
  const topic = allTopics.find(t => t.id === id);
  const content = TOPIC_CONTENT[id];
  if (!content) return;
  document.getElementById('topic-title').textContent = topic.icon + ' ' + topic.name;
  document.getElementById('topic-content').innerHTML = renderTopicContent(content);
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-topic').classList.add('active');
  progress[id] = true;
  localStorage.setItem('gcp_progress', JSON.stringify(progress));
  window.scrollTo(0, 0);
}

function renderTopicContent(content) {
  return content.sections.map(s => {
    let html = `<div class="content-section"><h3>${s.heading}</h3><p>${s.body}</p>`;
    if (s.terms) {
      html += s.terms.map(t => `<div class="key-term"><strong>${t.term}</strong><span>${t.def}</span></div>`).join('');
    }
    if (s.tip) html += `<div class="tip-box"><p>💡 ${s.tip}</p></div>`;
    if (s.warn) html += `<div class="warn-box"><p>⚠️ ${s.warn}</p></div>`;
    html += '</div>';
    return html;
  }).join('');
}

// FLASHCARDS
function initFlashcards() {
  const sel = document.getElementById('fc-topic-select');
  sel.innerHTML = '<option value="all">All Topics</option>';
  [...TOPICS.core, ...TOPICS.compute, ...TOPICS.data].forEach(t => {
    sel.innerHTML += `<option value="${t.id}">${t.icon} ${t.name}</option>`;
  });
  loadFlashcards();
}

function loadFlashcards() {
  const topic = document.getElementById('fc-topic-select').value;
  fcCards = topic === 'all' ? [...FLASHCARDS] : FLASHCARDS.filter(c => c.topic === topic);
  fcCards = shuffle(fcCards);
  fcIndex = 0;
  fcFlipped = false;
  showCard();
}

function showCard() {
  if (!fcCards.length) return;
  const card = fcCards[fcIndex];
  document.getElementById('fc-front').textContent = card.q;
  document.getElementById('fc-back').textContent = card.a;
  document.getElementById('fc-current').textContent = fcIndex + 1;
  document.getElementById('fc-total').textContent = fcCards.length;
  const fc = document.getElementById('flashcard');
  fc.classList.remove('flipped');
  fcFlipped = false;
}

function flipCard() {
  const fc = document.getElementById('flashcard');
  fcFlipped = !fcFlipped;
  fc.classList.toggle('flipped', fcFlipped);
}

function nextCard() {
  if (fcIndex < fcCards.length - 1) { fcIndex++; showCard(); }
  else { fcIndex = 0; showCard(); }
}

function prevCard() {
  if (fcIndex > 0) { fcIndex--; showCard(); }
}

// QUIZ
function initQuiz() {
  document.getElementById('quiz-setup').style.display = 'block';
  document.getElementById('quiz-active').style.display = 'none';
  document.getElementById('quiz-results').style.display = 'none';
  const sel = document.getElementById('quiz-topic-select');
  sel.innerHTML = '<option value="all">All Topics (Mixed)</option>';
  [...TOPICS.core, ...TOPICS.compute, ...TOPICS.data].forEach(t => {
    sel.innerHTML += `<option value="${t.id}">${t.icon} ${t.name}</option>`;
  });
}

function setQCount(n, btn) {
  quizCount = n;
  document.querySelectorAll('.q-count-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function startQuiz() {
  quizTopic = document.getElementById('quiz-topic-select').value;
  let pool = quizTopic === 'all' ? [...QUIZ_QUESTIONS] : QUIZ_QUESTIONS.filter(q => q.topic === quizTopic);
  pool = shuffle(pool);
  quizQuestions = pool.slice(0, Math.min(quizCount, pool.length));
  quizIndex = 0;
  quizScore = 0;
  document.getElementById('quiz-setup').style.display = 'none';
  document.getElementById('quiz-active').style.display = 'block';
  document.getElementById('quiz-results').style.display = 'none';
  showQuestion();
}

function showQuestion() {
  const q = quizQuestions[quizIndex];
  const pct = (quizIndex / quizQuestions.length) * 100;
  document.getElementById('quiz-progress-fill').style.width = pct + '%';
  document.getElementById('quiz-qnum').textContent = `Question ${quizIndex + 1} of ${quizQuestions.length}`;
  document.getElementById('quiz-question').textContent = q.q;
  document.getElementById('quiz-options-list').innerHTML = q.options.map((opt, i) =>
    `<button class="quiz-option" onclick="selectAnswer(${i})">${opt}</button>`
  ).join('');
  document.getElementById('quiz-feedback').style.display = 'none';
  document.getElementById('next-q-btn').style.display = 'none';
  quizAnswered = false;
}

function selectAnswer(idx) {
  if (quizAnswered) return;
  quizAnswered = true;
  const q = quizQuestions[quizIndex];
  const opts = document.querySelectorAll('.quiz-option');
  opts.forEach(o => o.style.pointerEvents = 'none');
  opts[idx].classList.add(idx === q.answer ? 'correct' : 'wrong');
  if (idx !== q.answer) opts[q.answer].classList.add('correct');
  const fb = document.getElementById('quiz-feedback');
  if (idx === q.answer) {
    quizScore++;
    fb.className = 'quiz-feedback correct';
    fb.innerHTML = '✅ Correct! ' + q.explanation;
  } else {
    fb.className = 'quiz-feedback wrong';
    fb.innerHTML = '❌ Incorrect. ' + q.explanation;
  }
  fb.style.display = 'block';
  document.getElementById('next-q-btn').style.display = 'block';
}

function nextQuestion() {
  quizIndex++;
  if (quizIndex >= quizQuestions.length) showResults();
  else showQuestion();
}

function showResults() {
  document.getElementById('quiz-active').style.display = 'none';
  document.getElementById('quiz-results').style.display = 'block';
  const pct = Math.round((quizScore / quizQuestions.length) * 100);
  document.getElementById('results-score').textContent = pct + '%';
  const pass = pct >= 70;
  document.getElementById('results-label').textContent = pass ? '🎉 Passing Score!' : '📚 Keep Studying';
  document.getElementById('results-detail').textContent = `${quizScore} of ${quizQuestions.length} correct — need ~70% to pass`;
  const el = document.getElementById('results-score');
  el.style.color = pass ? '#34a853' : '#ea4335';
  let stats = JSON.parse(localStorage.getItem('gcp_quiz_stats') || '{"total":0,"correct":0,"sessions":0}');
  stats.total += quizQuestions.length;
  stats.correct += quizScore;
  stats.sessions++;
  localStorage.setItem('gcp_quiz_stats', JSON.stringify(stats));
}

function retakeQuiz() {
  quizIndex = 0;
  quizScore = 0;
  quizQuestions = shuffle(quizQuestions);
  document.getElementById('quiz-active').style.display = 'block';
  document.getElementById('quiz-results').style.display = 'none';
  showQuestion();
}

// PROGRESS
function renderProgress() {
  const stats = JSON.parse(localStorage.getItem('gcp_quiz_stats') || '{"total":0,"correct":0,"sessions":0}');
  const allTopics = [...TOPICS.core, ...TOPICS.compute, ...TOPICS.data];
  const studied = allTopics.filter(t => progress[t.id]).length;
  const avgPct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
  document.getElementById('progress-summary').innerHTML = `
    <div class="prog-stat"><div class="prog-stat-num">${studied}</div><div class="prog-stat-label">Topics Studied</div></div>
    <div class="prog-stat"><div class="prog-stat-num">${stats.sessions}</div><div class="prog-stat-label">Quizzes Taken</div></div>
    <div class="prog-stat"><div class="prog-stat-num">${avgPct}%</div><div class="prog-stat-label">Avg Quiz Score</div></div>
  `;
  document.getElementById('progress-topics').innerHTML = allTopics.map(t => {
    const done = progress[t.id] ? 100 : 0;
    return `<div class="prog-topic">
      <span class="prog-topic-name">${t.icon} ${t.name}</span>
      <div class="prog-topic-bar-wrap"><div class="prog-topic-bar" style="width:${done}%"></div></div>
    </div>`;
  }).join('');
}

function resetProgress() {
  if (confirm('Reset all progress and quiz stats?')) {
    progress = {};
    localStorage.removeItem('gcp_progress');
    localStorage.removeItem('gcp_quiz_stats');
    renderProgress();
  }
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Init
renderStudy();
