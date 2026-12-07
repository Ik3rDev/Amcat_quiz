(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const QUIZZES = window.QUIZZES;
  const STORAGE_KEY = 'amcat-practice-ten-quizzes-v1';
  const DURATION_MS = 12 * 60 * 1000;
  const endpoint = String(window.AMCAT_AI_ENDPOINT || '').trim().replace(/\/$/, '');
  const store = (() => { try { localStorage.setItem('__amcat_check', '1'); localStorage.removeItem('__amcat_check'); return localStorage; } catch { return null; } })();
  const saved = (() => { try { return JSON.parse(store?.getItem(STORAGE_KEY) || '{}'); } catch { return {}; } })();
  let attempts = Array.isArray(saved.attempts) ? saved.attempts : [];
  let active = saved.active && Number.isInteger(saved.active.quizId) ? saved.active : null;
  let timerId = null;
  let recorder = null;
  let stream = null;
  let chunks = [];
  let recordingBlob = null;
  let recordingUrl = null;
  let recordingAttemptId = null;
  let autoStopId = null;
  let requestingMic = false;
  let focusGraceUntil = 0;
  let lastRecord = null;
  let finishing = false;
  let starting = false;

  function persist() { try { store?.setItem(STORAGE_KEY, JSON.stringify({ attempts, active })); } catch {} }
  function screen(name) { for (const id of ['home', 'test', 'result']) $(id).classList.toggle('hidden', id !== name); }
  function quizFor(id) { return QUIZZES.find(q => q.id === id); }
  function totalSteps(quiz) { return quiz.questions.length + 1; }

  function renderHome() {
    screen('home');
    $('homeMessage').textContent = '';
    const grid = $('quizGrid');
    grid.replaceChildren();
    for (const quiz of QUIZZES) {
      const tile = document.createElement('button');
      tile.type = 'button'; tile.className = 'quiz-tile';
      const title = document.createElement('strong'); title.textContent = `Quiz #${quiz.id}`;
      const level = document.createElement('span'); level.textContent = quiz.level;
      const focus = document.createElement('small'); focus.textContent = quiz.focus;
      tile.append(title, level, focus);
      tile.addEventListener('click', () => beginQuiz(quiz.id));
      grid.append(tile);
    }
    const history = $('historyList'); history.replaceChildren();
    if (!attempts.length) {
      const empty = document.createElement('p'); empty.className = 'empty'; empty.textContent = 'No saved results yet.'; history.append(empty);
    } else {
      for (const attempt of attempts.slice(0, 12)) {
        const row = document.createElement('div'); row.className = 'history-row';
        const detail = document.createElement('div');
        const title = document.createElement('strong'); title.textContent = `${attempt.name} · Quiz #${attempt.quizId}`;
        const meta = document.createElement('span'); meta.textContent = `  ·  ${attempt.reason === 'rule' ? 'Disqualified' : `${attempt.score}/${attempt.total}`} · ${new Date(attempt.finishedAt).toLocaleDateString('en-US')}`;
        detail.append(title, meta);
        const open = document.createElement('button'); open.type = 'button'; open.textContent = 'View result'; open.addEventListener('click', () => showResult(attempt));
        row.append(detail, open); history.append(row);
      }
    }
  }

  async function beginQuiz(quizId) {
    if (starting) return;
    const name = $('studentName').value.trim();
    if (!name) { $('homeMessage').textContent = 'Enter your name before starting.'; $('studentName').focus(); return; }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder || !window.speechSynthesis) {
      $('homeMessage').textContent = 'This quiz needs microphone recording and audio playback. Open it in a current browser over HTTPS.'; return;
    }
    starting = true;
    $('homeMessage').textContent = 'Checking microphone access…';
    try {
      const permissionStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      permissionStream.getTracks().forEach(track => track.stop());
    } catch {
      starting = false;
      $('homeMessage').textContent = 'Microphone access is required for the repeat task. Allow access in your browser and try again.'; return;
    }
    const quiz = quizFor(quizId);
    if (!quiz) { starting = false; return; }
    window.speechSynthesis.cancel();
    cleanupRecording();
    active = { quizId, name, index: 0, answers: Array(quiz.questions.length).fill(null), repeatDone: false, startedAt: Date.now(), endsAt: Date.now() + DURATION_MS };
    persist();
    renderStep();
    updateTimer();
    clearInterval(timerId); timerId = setInterval(updateTimer, 500);
    starting = false;
  }

  function renderStep() {
    if (!active) return;
    const quiz = quizFor(active.quizId);
    const isRepeat = active.index === quiz.questions.length;
    screen('test');
    window.speechSynthesis?.cancel();
    $('testLabel').textContent = `Quiz #${quiz.id} · ${quiz.level}`;
    $('testHeading').textContent = isRepeat ? 'Listen and repeat' : 'Choose the best answer';
    $('questionMeta').textContent = `${isRepeat ? 'Repeat' : quiz.questions[active.index].skill} · ${active.index + 1} of ${totalSteps(quiz)}`;
    $('progressFill').style.width = `${(active.index + 1) / totalSteps(quiz) * 100}%`;
    $('objectiveArea').classList.toggle('hidden', isRepeat);
    $('repeatArea').classList.toggle('hidden', !isRepeat);
    $('previousButton').disabled = active.index === 0;
    $('nextButton').textContent = isRepeat ? 'Finish quiz →' : 'Next →';
    const passage = $('readingPassage'); passage.classList.add('hidden');
    if (isRepeat) {
      $('questionPrompt').textContent = 'Repeat the sentence you hear.';
      $('repeatTranscript').textContent = `Original sentence: ${quiz.repeat}`;
      $('repeatTranscript').classList.toggle('hidden', !active.repeatDone);
      $('nextButton').disabled = !active.repeatDone || recorder?.state === 'recording';
      $('recordStatus').textContent = active.repeatDone ? 'Recording complete. You can play it back or record again.' : 'Record a short response to continue.';
      showPlayback();
      return;
    }
    const question = quiz.questions[active.index];
    $('questionPrompt').textContent = question.prompt;
    if (question.passage) { passage.textContent = question.passage; passage.classList.remove('hidden'); }
    $('audioControls').classList.toggle('hidden', question.skill !== 'Listening');
    const root = $('options'); root.replaceChildren();
    question.options.forEach((option, index) => {
      const button = document.createElement('button'); button.type = 'button';
      button.className = 'option' + (active.answers[active.index] === index ? ' selected' : '');
      const letter = document.createElement('span'); letter.className = 'option-letter'; letter.textContent = String.fromCharCode(65 + index);
      const label = document.createElement('span'); label.textContent = option;
      button.append(letter, label);
      button.addEventListener('click', () => { active.answers[active.index] = index; persist(); renderStep(); });
      root.append(button);
    });
    $('nextButton').disabled = active.answers[active.index] === null;
  }

  function say(text) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US'; utterance.rate = 0.88;
    const voices = window.speechSynthesis.getVoices();
    utterance.voice = voices.find(v => v.lang.toLowerCase().startsWith('en') && v.localService) || voices.find(v => v.lang.toLowerCase().startsWith('en')) || null;
    window.speechSynthesis.speak(utterance);
  }

  function updateTimer() {
    if (!active) return;
    const seconds = Math.max(0, Math.ceil((active.endsAt - Date.now()) / 1000));
    $('timer').textContent = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
    $('timer').classList.toggle('low', seconds <= 60);
    if (!seconds) finishQuiz('time');
  }

  function showPlayback() {
    const audio = $('recordPlayback');
    audio.classList.toggle('hidden', !recordingUrl);
    if (recordingUrl) audio.src = recordingUrl;
    else audio.removeAttribute('src');
    $('recordRepeat').textContent = recorder?.state === 'recording' ? '■ Stop recording' : '● Start recording';
    $('recordRepeat').classList.toggle('recording', recorder?.state === 'recording');
  }

  async function toggleRecording() {
    if (!active) return;
    if (recorder?.state === 'recording') { recorder.stop(); return; }
    requestingMic = true;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      focusGraceUntil = Date.now() + 1200;
      chunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
      recorder.onstop = () => {
        clearTimeout(autoStopId);
        const type = recorder.mimeType || chunks[0]?.type || 'audio/webm';
        const blob = new Blob(chunks, { type });
        stream?.getTracks().forEach(track => track.stop()); stream = null;
        if (recordingUrl) URL.revokeObjectURL(recordingUrl);
        recordingBlob = blob.size ? blob : null;
        recordingUrl = recordingBlob ? URL.createObjectURL(recordingBlob) : null;
        if (active) { active.repeatDone = !!recordingBlob; persist(); $('recordStatus').textContent = active.repeatDone ? 'Recording complete. Play it back or record again.' : 'No audio was captured. Try again.'; $('repeatTranscript').classList.toggle('hidden', !active.repeatDone); $('nextButton').disabled = !active.repeatDone; showPlayback(); }
      };
      recorder.start();
      $('recordStatus').textContent = 'Recording… speak clearly. Maximum: 25 seconds.';
      $('nextButton').disabled = true;
      showPlayback();
      autoStopId = setTimeout(() => { if (recorder?.state === 'recording') recorder.stop(); }, 25000);
    } catch {
      stream?.getTracks().forEach(track => track.stop()); stream = null;
      $('recordStatus').textContent = 'Could not start recording. Check microphone permission and try again.';
    } finally { requestingMic = false; focusGraceUntil = Date.now() + 1200; }
  }

  function cleanupRecording() {
    clearTimeout(autoStopId);
    if (recorder?.state === 'recording') { recorder.onstop = null; recorder.stop(); }
    stream?.getTracks().forEach(track => track.stop()); stream = null;
    recorder = null; chunks = [];
    if (recordingUrl) URL.revokeObjectURL(recordingUrl);
    recordingUrl = null; recordingBlob = null;
    recordingAttemptId = null;
  }

  function finishQuiz(reason) {
    if (!active || finishing) return;
    finishing = true;
    clearInterval(timerId);
    window.speechSynthesis?.cancel();
    const completed = active;
    const quiz = quizFor(completed.quizId);
    if (recorder?.state === 'recording') { recorder.onstop = null; recorder.stop(); stream?.getTracks().forEach(track => track.stop()); stream = null; }
    const score = completed.answers.reduce((total, answer, index) => total + Number(answer === quiz.questions[index].answer), 0);
    const result = { id: Date.now(), quizId: quiz.id, name: completed.name, answers: completed.answers, repeatDone: completed.repeatDone && !!recordingBlob, score, total: quiz.questions.length, reason, finishedAt: Date.now(), ai: null };
    recordingAttemptId = result.repeatDone ? result.id : null;
    attempts.unshift(result); attempts = attempts.slice(0, 40);
    active = null; persist();
    showResult(result);
    finishing = false;
  }

  function addDetail(root, value, label) {
    const box = document.createElement('div'); box.className = 'result-detail';
    const strong = document.createElement('strong'); strong.textContent = value;
    const small = document.createElement('span'); small.textContent = label;
    box.append(strong, small); root.append(box);
  }

  function makeAdvice(result, quiz) {
    if (result.reason === 'rule') return 'Strict mode ended this attempt after a rule violation. Review the answers you completed, then try again when ready.';
    const skills = ['Grammar', 'Vocabulary', 'Reading', 'Listening'];
    const counts = skills.map(skill => ({ skill, wrong: quiz.questions.reduce((n, q, i) => n + Number(q.skill === skill && result.answers[i] !== q.answer), 0) }));
    counts.sort((a, b) => b.wrong - a.wrong);
    const focus = counts[0];
    if (!focus.wrong) return 'Excellent work across every objective section. Keep practicing your repeat task and aim for a clear, natural rhythm.';
    const tips = { Grammar: 'review the grammar patterns in the questions you missed and write one new example for each rule', Vocabulary: 'use the missed words in your own sentences and review them tomorrow', Reading: 'read the question first, then locate the exact evidence in the passage', Listening: 'listen for the key detail, such as a time, reason, or change, before choosing an answer' };
    return `Your main focus is ${focus.skill.toLowerCase()}: ${tips[focus.skill]}.`;
  }

  function showResult(result) {
    lastRecord = result;
    const quiz = quizFor(result.quizId);
    if (!quiz) return;
    screen('result');
    $('resultHeading').textContent = `Quiz #${quiz.id} · ${result.name}`;
    $('resultSubtitle').textContent = `${quiz.level} · ${new Date(result.finishedAt).toLocaleString('en-US')} · ${result.reason === 'rule' ? 'Disqualified' : result.reason === 'time' ? 'Time expired' : 'Completed'}`;
    $('resultScore').textContent = `${result.score}/${result.total}`;
    const details = $('resultDetails'); details.replaceChildren();
    addDetail(details, `${result.score}/${result.total}`, 'Objective score');
    const listeningIndices = quiz.questions.map((q, i) => q.skill === 'Listening' ? i : -1).filter(i => i >= 0);
    addDetail(details, `${listeningIndices.filter(i => result.answers[i] === quiz.questions[i].answer).length}/${listeningIndices.length}`, 'Listening score');
    addDetail(details, result.repeatDone ? 'Done' : 'Missing', 'Repeat task');
    $('resultAdvice').textContent = makeAdvice(result, quiz);
    const review = $('answerReview'); review.replaceChildren();
    quiz.questions.forEach((q, i) => {
      const detail = document.createElement('details'); detail.className = 'review-item';
      const summary = document.createElement('summary');
      const answer = result.answers[i];
      summary.textContent = `${i + 1}. ${q.skill} — ${answer === q.answer ? 'Correct' : answer === null ? 'Unanswered' : 'Incorrect'}`;
      const p = document.createElement('p'); p.textContent = `${q.prompt} Your answer: ${answer === null ? 'Unanswered' : q.options[answer]}. Correct answer: ${q.options[q.answer]}. ${q.explanation}`;
      detail.append(summary, p); review.append(detail);
    });
    const repeatReview = document.createElement('details'); repeatReview.className = 'review-item';
    const repeatSummary = document.createElement('summary'); repeatSummary.textContent = `Repeat — ${result.repeatDone ? 'Recorded' : 'Not recorded'}`;
    const repeatText = document.createElement('p'); repeatText.textContent = `Original sentence: ${quiz.repeat}. A recording alone does not provide an automatic pronunciation score.`;
    repeatReview.append(repeatSummary, repeatText); review.append(repeatReview);
    const showAi = !!endpoint && result.reason !== 'rule';
    $('aiSection').classList.toggle('hidden', !showAi);
    $('aiMessage').textContent = '';
    renderAi(result.ai);
  }

  function renderAi(ai) {
    const root = $('aiFeedback'); root.replaceChildren(); root.classList.toggle('hidden', !ai);
    if (!ai) return;
    root.className = 'ai-output';
    for (const [label, value] of [['Summary', ai.summary], ['Focus areas', ai.focusAreas], ['Next steps', ai.nextSteps], ['Repeat feedback', ai.repeatFeedback]]) {
      const box = document.createElement('div'); const strong = document.createElement('strong'); strong.textContent = label; const text = document.createElement('span'); text.textContent = value || 'No audio was available for analysis.'; box.append(strong, text); root.append(box);
    }
    if (ai.transcript) { const box = document.createElement('div'); const strong = document.createElement('strong'); strong.textContent = 'Your recorded words'; const text = document.createElement('span'); text.textContent = ai.transcript; box.append(strong, text); root.append(box); }
  }

  async function requestAi() {
    if (!lastRecord || !endpoint) return;
    const code = $('classCode').value.trim();
    if (!code) { $('aiMessage').textContent = 'Enter the class access code first.'; return; }
    const quiz = quizFor(lastRecord.quizId);
    const button = $('aiButton'); button.disabled = true;
    $('aiMessage').textContent = 'Analyzing your answers…';
    const form = new FormData();
    form.set('code', code);
    form.set('quizId', String(quiz.id));
    form.set('score', String(lastRecord.score));
    form.set('total', String(lastRecord.total));
    form.set('repeatPhrase', quiz.repeat);
    form.set('answers', JSON.stringify(quiz.questions.map((q, i) => ({ skill: q.skill, question: q.prompt, selected: lastRecord.answers[i] === null ? 'Unanswered' : q.options[lastRecord.answers[i]], correct: q.options[q.answer], explanation: q.explanation }))));
    if (recordingBlob && lastRecord.repeatDone && lastRecord.id === recordingAttemptId) form.set('audio', recordingBlob, recordingBlob.type.includes('mp4') ? 'repeat.mp4' : 'repeat.webm');
    try {
      const response = await fetch(`${endpoint}/feedback`, { method: 'POST', body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Feedback is unavailable right now.');
      lastRecord.ai = data;
      persist(); renderAi(data);
      $('aiMessage').textContent = 'Feedback ready. Your objective score has not changed.';
    } catch (error) { $('aiMessage').textContent = error.message || 'Feedback is unavailable right now.'; }
    finally { button.disabled = false; }
  }

  $('playListening').addEventListener('click', () => { if (active) say(quizFor(active.quizId).listening); });
  $('playRepeat').addEventListener('click', () => { if (active) say(quizFor(active.quizId).repeat); });
  $('recordRepeat').addEventListener('click', toggleRecording);
  $('previousButton').addEventListener('click', () => { if (active && recorder?.state !== 'recording' && active.index > 0) { active.index--; persist(); renderStep(); } });
  $('nextButton').addEventListener('click', () => {
    if (!active || recorder?.state === 'recording') return;
    const quiz = quizFor(active.quizId);
    if (active.index === quiz.questions.length) { if (active.repeatDone) finishQuiz('complete'); return; }
    if (active.answers[active.index] === null) return;
    active.index++; persist(); renderStep();
  });
  $('returnHome').addEventListener('click', renderHome);
  $('printResult').addEventListener('click', () => window.print());
  $('aiButton').addEventListener('click', requestAi);
  $('studentName').addEventListener('keydown', event => { if (event.key === 'Enter') event.preventDefault(); });
  for (const eventName of ['copy', 'cut', 'paste']) document.addEventListener(eventName, event => { if (active) { event.preventDefault(); finishQuiz('rule'); } });
  document.addEventListener('visibilitychange', () => { if (active && document.hidden && !requestingMic) finishQuiz('rule'); });
  window.addEventListener('blur', () => { if (active && !requestingMic && Date.now() > focusGraceUntil) finishQuiz('rule'); });
  window.addEventListener('pagehide', () => { if (active) finishQuiz('rule'); });

  if (active) {
    const quiz = quizFor(active.quizId);
    if (quiz && Array.isArray(active.answers) && active.answers.length === quiz.questions.length) finishQuiz('rule');
    else { active = null; persist(); renderHome(); }
  } else renderHome();
})();
