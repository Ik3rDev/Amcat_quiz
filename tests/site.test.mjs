import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import worker from '../worker/feedback.mjs';

test('all ten quizzes have valid and progressively leveled content', () => {
  const context = { window: {} };
  vm.runInNewContext(readFileSync(new URL('../quiz-data.js', import.meta.url), 'utf8'), context);
  const quizzes = context.window.QUIZZES;
  assert.equal(quizzes.length, 10);
  assert.deepEqual(Array.from(quizzes, q => q.id), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.equal(quizzes[0].level, 'B1');
  assert.equal(quizzes.at(-1).level, 'B2+');
  const prompts = new Set();
  for (const quiz of quizzes) {
    assert.equal(quiz.questions.length, 12);
    assert.equal(quiz.questions.length + quiz.speaking.length, 16);
    assert.deepEqual(Array.from(new Set(quiz.questions.map(q => q.skill))).sort(), ['Grammar', 'Listening', 'Reading', 'Vocabulary']);
    assert.equal(quiz.questions.filter(q => q.skill === 'Listening').length, 6);
    assert.equal(quiz.questions.filter(q => q.skill === 'Reading').length, 2);
    assert.equal(quiz.questions.filter(q => q.skill === 'Vocabulary').length, 2);
    assert.ok(quiz.listening.length > 50);
    assert.ok(quiz.listeningExtra.length > 50);
    assert.ok(quiz.repeat.length > 25);
    assert.deepEqual(Array.from(quiz.speaking, task => task.type), ['Repeat', 'Read aloud', 'Short answer', 'Free speech']);
    for (const question of quiz.questions) {
      assert.equal(question.options.length, 4);
      assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 4);
      assert.ok(question.explanation.length > 15);
      assert.ok(!prompts.has(question.prompt), `Repeated prompt: ${question.prompt}`);
      prompts.add(question.prompt);
    }
  }
});

test('the page renders ten quiz choices and always applies strict mode', async () => {
  class Element {
    constructor() {
      this.children = [];
      this.listeners = {};
      this.style = {};
      this.value = '';
      this.textContent = '';
      this.hidden = false;
      this.attributes = {};
      this.parentElement = { classList: { toggle() {} } };
      this.classList = {
        toggle: (name, force) => { if (name === 'hidden') this.hidden = !!force; },
        add: name => { if (name === 'hidden') this.hidden = true; },
        remove: name => { if (name === 'hidden') this.hidden = false; }
      };
    }
    append(...children) { this.children.push(...children); }
    replaceChildren(...children) { this.children = children; }
    addEventListener(name, listener) { this.listeners[name] = listener; }
    removeAttribute() {}
    setAttribute(name, value) { this.attributes[name] = String(value); }
    getAttribute(name) { return this.attributes[name] ?? null; }
    focus() {}
  }
  const elements = new Map();
  const documentListeners = {};
  const document = {
    body: new Element(),
    getElementById(id) { if (!elements.has(id)) elements.set(id, new Element()); return elements.get(id); },
    createElement() { return new Element(); },
    createTextNode(text) { const node = new Element(); node.textContent = text; return node; },
    addEventListener(name, listener) { documentListeners[name] = listener; }
  };
  const data = new Map();
  data.set('amcat-practice-ten-quizzes-v1', JSON.stringify({
    attempts: [{ id: 1, quizId: 1, name: 'Previous student', answers: [1, 2, 0, 0, 1, 2], flags: Array(7).fill(false), timings: Array(7).fill(30000), repeatDone: true, score: 6, total: 6, reason: 'complete', finishedAt: Date.now(), ai: null }],
    active: null
  }));
  const localStorage = { setItem: (key, value) => data.set(key, value), getItem: key => data.get(key) ?? null, removeItem: key => data.delete(key) };
  class Recorder {
    constructor() { this.state = 'inactive'; this.mimeType = 'audio/webm'; }
    start() { this.state = 'recording'; }
    stop() { this.state = 'inactive'; this.ondataavailable?.({ data: new Blob(['voice'], { type: 'audio/webm' }) }); this.onstop?.(); }
  }
  let spokenText = '';
  const window = { AMCAT_AI_ENDPOINT: '', speechSynthesis: { cancel() {}, getVoices: () => [], speak(utterance) { spokenText = utterance.text; } }, MediaRecorder: Recorder, addEventListener() {}, print() {} };
  const context = vm.createContext({ window, document, localStorage, navigator: { mediaDevices: { getUserMedia: async () => ({ getTracks: () => [{ stop() {} }] }) } }, MediaRecorder: Recorder, SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } }, Blob, setInterval: () => 1, clearInterval() {}, setTimeout, clearTimeout, URL, Date, console });
  vm.runInContext(readFileSync(new URL('../quiz-data.js', import.meta.url), 'utf8'), context);
  vm.runInContext(readFileSync(new URL('../app.js', import.meta.url), 'utf8'), context);
  assert.equal(document.getElementById('quizGrid').children.length, 10);
  document.getElementById('historyList').children[0].children[1].listeners.click();
  assert.equal(document.getElementById('resultScore').textContent, '6/6');
  assert.equal(document.getElementById('answerReview').children.length, 7);
  assert.equal(document.getElementById('timeBreakdown').children.length, 7);
  document.getElementById('returnHome').listeners.click();
  document.getElementById('studentName').value = 'Student';
  await document.getElementById('quizGrid').children[0].listeners.click();
  assert.equal(document.getElementById('test').hidden, false);
  assert.equal(document.getElementById('statusGrid').children.length, 16);
  document.getElementById('flagButton').listeners.click();
  assert.equal(document.getElementById('flagButton').getAttribute('aria-pressed'), 'true');
  let prevented = false;
  documentListeners.copy({ preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(document.getElementById('result').hidden, false);
  assert.ok(document.getElementById('resultSubtitle').textContent.includes('Disqualified'));

  document.getElementById('returnHome').listeners.click();
  await document.getElementById('quizGrid').children[1].listeners.click();
  const secondQuiz = window.QUIZZES[1];
  for (const question of secondQuiz.questions) {
    if (question.skill === 'Listening') {
      document.getElementById('playListening').listeners.click();
      assert.equal(spokenText, question.audio === 'extra' ? secondQuiz.listeningExtra : secondQuiz.listening);
    }
    document.getElementById('options').children[question.answer].children[0].listeners.change();
    document.getElementById('nextButton').listeners.click();
  }
  assert.equal(document.getElementById('repeatArea').hidden, false);
  for (const type of ['Repeat', 'Read aloud', 'Short answer', 'Free speech']) {
    assert.ok(document.getElementById('testHeading').textContent.includes(type));
    await document.getElementById('recordRepeat').listeners.click();
    await document.getElementById('recordRepeat').listeners.click();
    document.getElementById('nextButton').listeners.click();
  }
  assert.equal(document.getElementById('resultScore').textContent, '12/12');
  assert.equal(document.getElementById('resultDetails').children[2].children[0].textContent, '4/4');
  assert.equal(document.getElementById('timeBreakdown').children.length, 16);
  assert.equal(document.getElementById('strengthChart').children.length, 5);
  assert.equal(document.getElementById('percentileEstimate').textContent, 'N/A');
});

function makeForm(code = 'class-secret') {
  const body = new FormData();
  body.set('code', code);
  body.set('quizId', '1');
  body.set('score', '1');
  body.set('total', '1');
  body.set('repeatPhrase', 'The workshop starts tomorrow.');
  body.set('answers', JSON.stringify([{ skill: 'Grammar', question: 'A question?', selected: 'A', correct: 'B', explanation: 'A useful explanation.' }]));
  return body;
}

test('feedback endpoint rejects an invalid class code before contacting OpenAI', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = () => { throw new Error('OpenAI should not be called'); };
  try {
    const request = new Request('https://worker.example/feedback', { method: 'POST', headers: { Origin: 'https://ik3rdev.github.io' }, body: makeForm('wrong') });
    const result = await worker.fetch(request, { OPENAI_API_KEY: 'test-key', CLASS_ACCESS_CODE: 'class-secret' });
    assert.equal(result.status, 401);
    assert.equal(result.headers.get('Access-Control-Allow-Origin'), 'https://ik3rdev.github.io');
  } finally { globalThis.fetch = originalFetch; }
});

test('feedback endpoint returns structured advice without exposing the API key', async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url, options) => {
    calls.push({ url, options });
    return new Response(JSON.stringify({ output: [{ content: [{ type: 'output_text', text: JSON.stringify({ summary: 'Good progress.', focusAreas: 'Review conditionals.', nextSteps: 'Write two examples.', repeatFeedback: 'No recording was provided.' }) }] }] }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  try {
    const request = new Request('https://worker.example/feedback', { method: 'POST', headers: { Origin: 'https://ik3rdev.github.io' }, body: makeForm() });
    const result = await worker.fetch(request, { OPENAI_API_KEY: 'test-key', CLASS_ACCESS_CODE: 'class-secret', AI_RATE_LIMITER: { limit: async () => ({ success: true }) } });
    const data = await result.json();
    assert.equal(result.status, 200);
    assert.equal(data.summary, 'Good progress.');
    assert.equal(data.transcript, '');
    assert.equal(calls.length, 1);
    assert.ok(calls[0].url.endsWith('/v1/responses'));
    assert.ok(!JSON.stringify(data).includes('test-key'));
  } finally { globalThis.fetch = originalFetch; }
});

test('repeat audio is transcribed before whole-quiz feedback is generated', async () => {
  const originalFetch = globalThis.fetch;
  const urls = [];
  globalThis.fetch = async (url, options) => {
    urls.push(url);
    if (url.endsWith('/audio/transcriptions')) {
      assert.equal(options.body.get('model'), 'gpt-transcribe');
      return new Response(JSON.stringify({ text: 'The workshop starts tomorrow.' }), { status: 200 });
    }
    const requestBody = JSON.parse(options.body);
    assert.ok(requestBody.input[1].content.includes('The workshop starts tomorrow.'));
    return new Response(JSON.stringify({ output_text: JSON.stringify({ summary: 'Good work.', focusAreas: 'Review articles.', nextSteps: 'Try again tomorrow.', repeatFeedback: 'The words matched the original.' }) }), { status: 200 });
  };
  try {
    const form = makeForm();
    form.set('audio', new File(['audio bytes'], 'repeat.webm', { type: 'audio/webm' }));
    const request = new Request('https://worker.example/feedback', { method: 'POST', headers: { Origin: 'https://ik3rdev.github.io' }, body: form });
    const result = await worker.fetch(request, { OPENAI_API_KEY: 'test-key', CLASS_ACCESS_CODE: 'class-secret' });
    const data = await result.json();
    assert.equal(result.status, 200);
    assert.equal(data.transcript, 'The workshop starts tomorrow.');
    assert.equal(urls.length, 2);
  } finally { globalThis.fetch = originalFetch; }
});

test('four speaking recordings reach feedback with their own task labels', async () => {
  const originalFetch = globalThis.fetch;
  let transcribed = 0;
  globalThis.fetch = async (url, options) => {
    if (url.endsWith('/audio/transcriptions')) {
      transcribed++;
      return new Response(JSON.stringify({ text: `Spoken response ${transcribed}` }), { status: 200 });
    }
    const body = JSON.parse(options.body);
    const speaking = JSON.parse(body.input[1].content).speaking;
    assert.deepEqual(speaking.map(task => task.type), ['Repeat', 'Read aloud', 'Short answer', 'Free speech']);
    assert.deepEqual(speaking.map(task => task.transcript), ['Spoken response 1', 'Spoken response 2', 'Spoken response 3', 'Spoken response 4']);
    return new Response(JSON.stringify({ output_text: JSON.stringify({ summary: 'Good work.', focusAreas: 'Review listening.', nextSteps: 'Practice again.', repeatFeedback: 'All four recordings were received.' }) }), { status: 200 });
  };
  try {
    const form = makeForm();
    form.set('speaking', JSON.stringify(['Repeat', 'Read aloud', 'Short answer', 'Free speech'].map(type => ({ type, prompt: 'Speak.', phrase: type === 'Repeat' ? 'Repeat me.' : '' }))));
    for (let index = 0; index < 4; index++) form.set(`audio${index}`, new File(['voice'], `speaking-${index}.webm`, { type: 'audio/webm' }));
    const request = new Request('https://worker.example/feedback', { method: 'POST', headers: { Origin: 'https://ik3rdev.github.io' }, body: form });
    const result = await worker.fetch(request, { OPENAI_API_KEY: 'test-key', CLASS_ACCESS_CODE: 'class-secret' });
    const data = await result.json();
    assert.equal(result.status, 200);
    assert.equal(transcribed, 4);
    assert.deepEqual(data.transcripts, ['Spoken response 1', 'Spoken response 2', 'Spoken response 3', 'Spoken response 4']);
  } finally { globalThis.fetch = originalFetch; }
});
