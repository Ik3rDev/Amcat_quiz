(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const QUIZZES = window.QUIZZES;
  const STORAGE_KEY = 'amcat-practice-ten-quizzes-v1';
  const DURATION_MS = 16 * 60 * 1000;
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
  let recordings = new Map();
  let recordingUrl = null;
  let recordingAttemptId = null;
  let autoStopId = null;
  let requestingMic = false;
  let focusGraceUntil = 0;
  let lastRecord = null;
  let finishing = false;
  let starting = false;
  let lowTimeAnnounced = false;

  function persist() { try { store?.setItem(STORAGE_KEY, JSON.stringify({ attempts, active })); } catch {} }
  function screen(name) { for (const id of ['home', 'test', 'result']) $(id).classList.toggle('hidden', id !== name); document.body.classList.toggle('taking-test', name === 'test'); }
  function quizFor(id) { return QUIZZES.find(q => q.id === id); }
  function totalSteps(quiz) { return quiz.questions.length + quiz.speaking.length; }
  function resultQuestions(result, quiz) { return quiz.questions.slice(0, Number.isInteger(result.total) ? result.total : quiz.questions.length); }
  function resultSpeaking(result, quiz) { return Array.isArray(result.speakingDone) ? quiz.speaking.slice(0, result.speakingDone.length) : quiz.speaking.slice(0, 1); }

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
      $('homeMessage').textContent = 'Microphone access is required for the speaking tasks. Allow access in your browser and try again.'; return;
    }
    const quiz = quizFor(quizId);
    if (!quiz) { starting = false; return; }
    window.speechSynthesis.cancel();
    cleanupRecording();
    recordings = new Map();
    active = { quizId, name, index: 0, answers: Array(quiz.questions.length).fill(null), flags: Array(totalSteps(quiz)).fill(false), timings: Array(totalSteps(quiz)).fill(0), stepStartedAt: Date.now(), speakingDone: Array(quiz.speaking.length).fill(false), startedAt: Date.now(), endsAt: Date.now() + DURATION_MS };
    lowTimeAnnounced = false;
    $('timerAlert').textContent = '';
    $('sidebarToggle').setAttribute('aria-expanded', 'true');
    $('testSidebar').classList.remove('hidden');
    $('assessmentLayout').classList.remove('sidebar-closed');
    persist();
    renderStep();
    updateTimer();
    clearInterval(timerId); timerId = setInterval(updateTimer, 500);
    starting = false;
  }

  function renderStep() {
    if (!active) return;
    const quiz = quizFor(active.quizId);
    const isSpeaking = active.index >= quiz.questions.length;
    const speakingIndex = active.index - quiz.questions.length;
    const task = isSpeaking ? quiz.speaking[speakingIndex] : null;
    screen('test');
    window.speechSynthesis?.cancel();
    $('testLabel').textContent = `Quiz #${quiz.id} · ${quiz.level}`;
    $('testHeading').textContent = isSpeaking ? `${task.type} · Spoken English` : `${quiz.questions[active.index].skill} · English Comprehension`;
    $('questionMeta').textContent = `${isSpeaking ? task.type : quiz.questions[active.index].skill} · ${active.index + 1} of ${totalSteps(quiz)}`;
    $('sectionProgressLabel').textContent = `Question ${active.index + 1} of ${totalSteps(quiz)}`;
    $('progressTrack').setAttribute('aria-valuemax', String(totalSteps(quiz)));
    $('progressTrack').setAttribute('aria-valuenow', String(active.index + 1));
    $('progressFill').style.width = `${(active.index + 1) / totalSteps(quiz) * 100}%`;
    $('objectiveArea').classList.toggle('hidden', isSpeaking);
    $('repeatArea').classList.toggle('hidden', !isSpeaking);
    $('nextButton').textContent = active.index === totalSteps(quiz) - 1 ? 'Submit Test →' : 'Save & Next →';
    $('flagButton').setAttribute('aria-pressed', String(!!active.flags?.[active.index]));
    renderStatuses();
    const passage = $('readingPassage'); passage.classList.add('hidden');
    if (isSpeaking) {
      $('questionPrompt').textContent = task.prompt;
      $('speakingInstruction').textContent = task.type === 'Free speech' ? 'Speak for up to 60 seconds. Give a clear answer with a reason or example.' : task.type === 'Short answer' ? 'Answer aloud in a complete sentence.' : task.type === 'Read aloud' ? 'Read the sentence displayed below, then record yourself.' : 'Listen to the sentence, then record yourself repeating it.';
      $('playRepeat').classList.toggle('hidden', task.type !== 'Repeat');
      $('repeatTranscript').textContent = task.type === 'Repeat' ? `Original sentence: ${task.phrase}` : task.type === 'Read aloud' ? task.phrase : '';
      $('repeatTranscript').classList.toggle('hidden', !task.phrase || task.type === 'Repeat' && !active.speakingDone[speakingIndex]);
      $('nextButton').disabled = !active.speakingDone[speakingIndex] || recorder?.state === 'recording';
      $('clearResponse').disabled = !active.speakingDone[speakingIndex];
      $('recordStatus').textContent = active.speakingDone[speakingIndex] ? 'Recording complete. You can play it back or record again.' : 'Record a short response to continue.';
      showPlayback();
      return;
    }
    const question = quiz.questions[active.index];
    $('questionPrompt').textContent = question.prompt;
    if (question.passage) { passage.textContent = question.passage; passage.classList.remove('hidden'); }
    $('audioControls').classList.toggle('hidden', question.skill !== 'Listening');
    const root = $('options'); root.replaceChildren();
    question.options.forEach((option, index) => {
      const label = document.createElement('label');
      label.className = 'option' + (active.answers[active.index] === index ? ' selected' : '');
      const radio = document.createElement('input'); radio.type = 'radio'; radio.name = 'answer'; radio.value = String(index); radio.checked = active.answers[active.index] === index;
      const text = document.createElement('span'); text.textContent = option;
      label.append(radio, text);
      radio.addEventListener('change', () => { active.answers[active.index] = index; persist(); for (const card of root.children) card.classList.toggle('selected', card === label); $('nextButton').disabled = false; $('clearResponse').disabled = false; renderStatuses(); });
      root.append(label);
    });
    $('nextButton').disabled = active.answers[active.index] === null;
    $('clearResponse').disabled = active.answers[active.index] === null;
  }

  function renderStatuses() {
    if (!active) return;
    const quiz = quizFor(active.quizId), root = $('statusGrid');
    root.replaceChildren();
    const answered = active.answers.filter(value => value !== null).length + active.speakingDone.filter(Boolean).length;
    $('sidebarSummary').textContent = `${answered} answered · ${totalSteps(quiz) - answered} remaining`;
    for (let index = 0; index < totalSteps(quiz); index++) {
      const done = index >= quiz.questions.length ? active.speakingDone[index - quiz.questions.length] : active.answers[index] !== null;
      const state = index === active.index ? 'current' : done ? 'answered' : 'unanswered';
      const chip = document.createElement('span');
      chip.className = `status-chip ${state}${active.flags?.[index] ? ' flagged' : ''}`;
      chip.textContent = String(index + 1);
      chip.setAttribute('aria-label', `Question ${index + 1}: ${state}${active.flags?.[index] ? ', flagged' : ''}`);
      root.append(chip);
    }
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
    $('timer').classList.toggle('low', seconds <= 120);
    $('timer').parentElement.classList.toggle('low', seconds <= 120);
    if (seconds <= 120 && !lowTimeAnnounced) { $('timerAlert').textContent = 'Two minutes remaining.'; lowTimeAnnounced = true; }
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
        if (active) {
          const speakingIndex = active.index - quizFor(active.quizId).questions.length;
          active.speakingDone[speakingIndex] = !!recordingBlob;
          persist();
          $('recordStatus').textContent = recordingBlob ? 'Recording complete. Play it back or record again.' : 'No audio was captured. Try again.';
          if (speakingIndex === 0) $('repeatTranscript').classList.toggle('hidden', !recordingBlob);
          $('nextButton').disabled = !recordingBlob;
          $('clearResponse').disabled = !recordingBlob;
          renderStatuses(); showPlayback();
        }
      };
      recorder.start();
      const task = quizFor(active.quizId).speaking[active.index - quizFor(active.quizId).questions.length];
      $('recordStatus').textContent = `Recording… speak clearly. Maximum: ${task.maxSeconds} seconds.`;
      $('nextButton').disabled = true;
      $('clearResponse').disabled = true;
      showPlayback();
      autoStopId = setTimeout(() => { if (recorder?.state === 'recording') recorder.stop(); }, task.maxSeconds * 1000);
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
    const timings = Array.isArray(completed.timings) ? completed.timings : Array(totalSteps(quiz)).fill(0);
    timings[completed.index] = (timings[completed.index] || 0) + Math.max(0, Date.now() - (completed.stepStartedAt || Date.now()));
    if (recorder?.state === 'recording') { recorder.onstop = null; recorder.stop(); stream?.getTracks().forEach(track => track.stop()); stream = null; }
    const score = completed.answers.reduce((total, answer, index) => total + Number(answer === quiz.questions[index].answer), 0);
    if (completed.index >= quiz.questions.length && recordingBlob) recordings.set(completed.index - quiz.questions.length, recordingBlob);
    const speakingDone = completed.speakingDone.map((done, index) => done && recordings.has(index));
    const result = { id: Date.now(), quizId: quiz.id, name: completed.name, answers: completed.answers, flags: completed.flags || [], timings, speakingDone, repeatDone: speakingDone[0], score, total: quiz.questions.length, reason, finishedAt: Date.now(), ai: null };
    recordingAttemptId = speakingDone.some(Boolean) ? result.id : null;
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

  function formatTime(milliseconds) {
    const seconds = Math.round(Math.max(0, milliseconds || 0) / 1000);
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  }

  function renderAnalytics(result, quiz) {
    $('percentileEstimate').textContent = 'N/A';
    const times = $('timeBreakdown'); times.replaceChildren();
    const durations = Array.isArray(result.timings) ? result.timings : [];
    const questions = resultQuestions(result, quiz);
    const tasks = resultSpeaking(result, quiz);
    for (let index = 0; index < questions.length + tasks.length; index++) {
      const row = document.createElement('div'); row.className = 'time-row';
      const label = document.createElement('span'); label.textContent = index >= questions.length ? tasks[index - questions.length].type : `Question ${index + 1} · ${questions[index].skill}`;
      const value = document.createElement('strong'); value.textContent = durations[index] ? formatTime(durations[index]) : '—';
      row.append(label, value); times.append(row);
    }
    const chart = $('strengthChart'); chart.replaceChildren();
    for (const skill of ['Grammar', 'Vocabulary', 'Reading', 'Listening', 'Speaking']) {
      const indices = questions.map((question, index) => question.skill === skill ? index : -1).filter(index => index >= 0);
      const total = skill === 'Speaking' ? tasks.length : indices.length;
      const correct = skill === 'Speaking' ? (result.speakingDone || [result.repeatDone]).filter(Boolean).length : indices.filter(index => result.answers[index] === questions[index].answer).length;
      const row = document.createElement('div'); row.className = 'strength-row';
      const name = document.createElement('span'); name.textContent = skill === 'Speaking' ? 'Speaking recorded' : skill;
      const track = document.createElement('div'); track.className = 'strength-track'; track.setAttribute('aria-hidden', 'true');
      const fill = document.createElement('div'); fill.className = 'strength-fill'; fill.style.width = `${total ? correct / total * 100 : 0}%`; track.append(fill);
      const value = document.createElement('strong'); value.textContent = `${correct}/${total}`;
      row.append(name, track, value); chart.append(row);
    }
  }

  function makeAdvice(result, quiz) {
    if (result.reason === 'rule') return 'Strict mode ended this attempt after a rule violation. Review the answers you completed, then try again when ready.';
    const skills = ['Grammar', 'Vocabulary', 'Reading', 'Listening'];
    const counts = skills.map(skill => ({ skill, wrong: resultQuestions(result, quiz).reduce((n, q, i) => n + Number(q.skill === skill && result.answers[i] !== q.answer), 0) }));
    counts.sort((a, b) => b.wrong - a.wrong);
    const focus = counts[0];
    if (!focus.wrong) return 'Excellent work across every objective section. Keep practicing the four speaking tasks and aim for clear, complete answers.';
    const tips = { Grammar: 'review the grammar patterns in the questions you missed and write one new example for each rule', Vocabulary: 'use the missed words in your own sentences and review them tomorrow', Reading: 'read the question first, then locate the exact evidence in the passage', Listening: 'listen for the key detail, such as a time, reason, or change, before choosing an answer' };
    return `Your main focus is ${focus.skill.toLowerCase()}: ${tips[focus.skill]}.`;
  }

  function showResult(result) {
    lastRecord = result;
    const quiz = quizFor(result.quizId);
    if (!quiz) return;
    const questions = resultQuestions(result, quiz);
    screen('result');
    $('resultHeading').textContent = `Quiz #${quiz.id} · ${result.name}`;
    $('resultSubtitle').textContent = `${quiz.level} · ${new Date(result.finishedAt).toLocaleString('en-US')} · ${result.reason === 'rule' ? 'Disqualified' : result.reason === 'time' ? 'Time expired' : 'Completed'}`;
    $('resultScore').textContent = `${result.score}/${result.total}`;
    const details = $('resultDetails'); details.replaceChildren();
    addDetail(details, `${result.score}/${result.total}`, 'Objective score');
    const listeningIndices = questions.map((q, i) => q.skill === 'Listening' ? i : -1).filter(i => i >= 0);
    addDetail(details, `${listeningIndices.filter(i => result.answers[i] === questions[i].answer).length}/${listeningIndices.length}`, 'Listening score');
    const speakingDone = result.speakingDone || [result.repeatDone];
    addDetail(details, `${speakingDone.filter(Boolean).length}/${speakingDone.length}`, 'Speaking recordings');
    $('resultAdvice').textContent = makeAdvice(result, quiz);
    renderAnalytics(result, quiz);
    const review = $('answerReview'); review.replaceChildren();
    questions.forEach((q, i) => {
      const detail = document.createElement('details'); detail.className = 'review-item';
      const summary = document.createElement('summary');
      const answer = result.answers[i];
      summary.textContent = `${i + 1}. ${q.skill} — ${answer === q.answer ? 'Correct' : answer === null ? 'Unanswered' : 'Incorrect'}${result.flags?.[i] ? ' · Flagged' : ''}`;
      const p = document.createElement('p'); p.textContent = `${q.prompt} Your answer: ${answer === null ? 'Unanswered' : q.options[answer]}. Correct answer: ${q.options[q.answer]}. ${q.explanation}`;
      detail.append(summary, p); review.append(detail);
    });
    resultSpeaking(result, quiz).forEach((task, index) => {
      const detail = document.createElement('details'); detail.className = 'review-item';
      const summary = document.createElement('summary'); summary.textContent = `${task.type} — ${speakingDone[index] ? 'Recorded' : 'Not recorded'}${result.flags?.[questions.length + index] ? ' · Flagged' : ''}`;
      const note = document.createElement('p'); note.textContent = `${task.prompt}${task.phrase ? ` Original sentence: ${task.phrase}.` : ''} A recording alone does not provide an automatic pronunciation score.`;
      detail.append(summary, note); review.append(detail);
    });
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
    const transcripts = Array.isArray(ai.transcripts) ? ai.transcripts : [ai.transcript];
    transcripts.forEach((transcript, index) => {
      if (!transcript) return;
      const box = document.createElement('div');
      const strong = document.createElement('strong'); strong.textContent = `${['Repeat', 'Read aloud', 'Short answer', 'Free speech'][index] || 'Speaking'}: your recorded words`;
      const words = document.createElement('span'); words.textContent = transcript;
      box.append(strong, words); root.append(box);
    });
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
    form.set('answers', JSON.stringify(resultQuestions(lastRecord, quiz).map((q, i) => ({ skill: q.skill, question: q.prompt, selected: lastRecord.answers[i] === null ? 'Unanswered' : q.options[lastRecord.answers[i]], correct: q.options[q.answer], explanation: q.explanation }))));
    form.set('speaking', JSON.stringify(resultSpeaking(lastRecord, quiz).map(task => ({ type: task.type, prompt: task.prompt, phrase: task.phrase }))));
    if (lastRecord.id === recordingAttemptId) {
      for (const [index, blob] of recordings) form.set(`audio${index}`, blob, blob.type.includes('mp4') ? `speaking-${index}.mp4` : `speaking-${index}.webm`);
    }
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

  $('playListening').addEventListener('click', () => { if (active) { const quiz = quizFor(active.quizId); say(quiz.questions[active.index].audio === 'extra' ? quiz.listeningExtra : quiz.listening); } });
  $('playRepeat').addEventListener('click', () => { if (active) say(quizFor(active.quizId).speaking[active.index - quizFor(active.quizId).questions.length].phrase); });
  $('recordRepeat').addEventListener('click', toggleRecording);
  $('flagButton').addEventListener('click', () => {
    if (!active) return;
    active.flags[active.index] = !active.flags[active.index];
    persist();
    $('flagButton').setAttribute('aria-pressed', String(active.flags[active.index]));
    renderStatuses();
  });
  $('sidebarToggle').addEventListener('click', () => {
    const closing = $('sidebarToggle').getAttribute('aria-expanded') === 'true';
    $('sidebarToggle').setAttribute('aria-expanded', String(!closing));
    $('testSidebar').classList.toggle('hidden', closing);
    $('assessmentLayout').classList.toggle('sidebar-closed', closing);
  });
  $('clearResponse').addEventListener('click', () => {
    if (!active || recorder?.state === 'recording') return;
    const quiz = quizFor(active.quizId);
    if (active.index >= quiz.questions.length) { cleanupRecording(); active.speakingDone[active.index - quiz.questions.length] = false; }
    else active.answers[active.index] = null;
    persist(); renderStep();
  });
  $('nextButton').addEventListener('click', () => {
    if (!active || recorder?.state === 'recording') return;
    const quiz = quizFor(active.quizId);
    if (active.index >= quiz.questions.length) {
      const speakingIndex = active.index - quiz.questions.length;
      if (!active.speakingDone[speakingIndex] || !recordingBlob) return;
      if (active.index === totalSteps(quiz) - 1) { finishQuiz('complete'); return; }
      recordings.set(speakingIndex, recordingBlob);
      active.timings[active.index] += Math.max(0, Date.now() - active.stepStartedAt);
      cleanupRecording();
      active.index++; active.stepStartedAt = Date.now(); persist(); renderStep();
      return;
    }
    if (active.answers[active.index] === null) return;
    active.timings[active.index] += Math.max(0, Date.now() - active.stepStartedAt);
    active.index++; active.stepStartedAt = Date.now(); persist(); renderStep();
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
