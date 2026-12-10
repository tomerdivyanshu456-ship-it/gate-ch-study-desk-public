const backupFormat = 'GATE CH Study Desk progress';
const progressMaps = ['attempts','bookmarks','drafts','mistakes','dueReviews','firstResults','retryResults','mistakeTags'];

function isRecord(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function isAnswer(value) {
  return typeof value === 'string' || (Array.isArray(value) && value.length <= 4 &&
    new Set(value).size === value.length && value.every(letter=>['A','B','C','D'].includes(letter)));
}

function isTimestamp(value) {
  return Number.isSafeInteger(value) && value >= 0 && value <= 8640000000000000;
}

function backupPayload() {
  const notes = {};
  for (let index=0; index<localStorage.length; index++) {
    const key = localStorage.key(index);
    if (key?.startsWith(questionNotePrefix)) notes[key.slice(questionNotePrefix.length)] = localStorage.getItem(key);
  }
  const progress = Object.fromEntries(progressMaps.map(key=>[key,state[key]]));
  return {format:backupFormat,version:1,exportedAt:new Date().toISOString(),
    progress:{...progress,last:state.last,mixedQuiz:state.mixedQuiz},notes};
}

function validateBackupQuiz(quiz) {
  if (quiz === null) return;
  const bank = new Map(questions.map(q=>[q.id,q]));
  if (!isRecord(quiz) || !Array.isArray(quiz.ids) || !quiz.ids.length || quiz.ids.length>quizQuestionLimit ||
      new Set(quiz.ids).size!==quiz.ids.length || !quiz.ids.every(id=>bank.has(id)) ||
      !Number.isInteger(quiz.index) || quiz.index<0 || quiz.index>=quiz.ids.length ||
      !isTimestamp(quiz.startedAt) || !isTimestamp(quiz.deadline) || quiz.deadline<=quiz.startedAt ||
      quiz.deadline-quiz.startedAt>quizMinuteLimit*60000 ||
      !isRecord(quiz.answers) || !isRecord(quiz.spent) ||
      (quiz.finishedAt !== undefined && (!isTimestamp(quiz.finishedAt) ||
        quiz.finishedAt<quiz.startedAt || quiz.finishedAt>quiz.deadline || typeof quiz.expired!=='boolean'))) {
    throw new Error('The backup contains invalid quiz data.');
  }
  for (const [id,answer] of Object.entries(quiz.answers)) {
    if (!quiz.ids.includes(id) || !isAnswer(answer) || (bank.get(id).type==='NAT')!==(typeof answer==='string')) {
      throw new Error('The backup contains an invalid quiz answer.');
    }
  }
  for (const [id,elapsed] of Object.entries(quiz.spent)) {
    if (!quiz.ids.includes(id) || !isTimestamp(elapsed) || elapsed>quiz.deadline-quiz.startedAt) {
      throw new Error('The backup contains invalid quiz timing.');
    }
  }
}

function validateBackup(payload) {
  if (!isRecord(payload) || payload.format!==backupFormat || payload.version!==1 ||
      !isRecord(payload.progress) || !isRecord(payload.notes)) {
    throw new Error('Choose a Study Desk progress backup file.');
  }
  const {notes} = payload;
  const progress = {firstResults:{},retryResults:{},mistakeTags:{},...payload.progress};
  // Keep progress for IDs from earlier editions even if the current bank omits them.
  const isQuestionId = id => typeof id === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(id);
  const isScoredResult = value=>isRecord(value) && isStudyResult(value.status) &&
    Object.hasOwn(topics,value.topic) && typeof value.assisted==='boolean' && isTimestamp(value.at);
  const checks = {
    attempts:value=>isRecord(value) && ['Attempted','Correct','Incorrect','Skipped'].includes(value.status) &&
      (value.answer===undefined || isAnswer(value.answer)),
    bookmarks:value=>typeof value==='boolean',
    drafts:isAnswer,
    mistakes:needsReview,
    dueReviews:value=>isRecord(value) && ['Incorrect','Skipped','Hint used'].includes(value.reason) &&
      isTimestamp(value.dueAt) && Number.isInteger(value.streak) && value.streak>=0 && value.streak<=reviewIntervals.length,
    firstResults:value=>isScoredResult(value) || (isRecord(value) && value.status==='Earlier'),
    retryResults:isScoredResult,
    mistakeTags:value=>Object.hasOwn(mistakeLabels,value)
  };
  for (const [key,check] of Object.entries(checks)) {
    if (!isRecord(progress[key]) || !Object.entries(progress[key]).every(([id,value])=>isQuestionId(id) && check(value))) {
      throw new Error('The backup contains invalid question progress.');
    }
  }
  if (!Object.entries(notes).every(([id,value])=>isQuestionId(id) && typeof value==='string') ||
      (progress.last!=='' && !isQuestionId(progress.last))) {
    throw new Error('The backup contains an invalid question reference.');
  }
  validateBackupQuiz(progress.mixedQuiz);
  if (!Object.hasOwn(payload.progress,'firstResults')) progress.firstResults = earlierFirstResults(progress);
  return {progress,notes};
}

function importProgress(payload,preferBackup) {
  const {progress,notes} = validateBackup(payload);
  const merged = {...state};
  for (const key of progressMaps) {
    merged[key] = preferBackup ? {...state[key],...progress[key]} : {...progress[key],...state[key]};
  }
  for (const [id,external] of Object.entries(progress.firstResults)) {
    const local = state.firstResults[id];
    if (!local || local.status==='Earlier') merged.firstResults[id] = external;
    else merged.firstResults[id] = external.status==='Earlier' || local.at<=external.at ? local : external;
  }
  for (const [id,external] of Object.entries(progress.retryResults)) {
    const local = state.retryResults[id];
    merged.retryResults[id] = local && local.at>external.at ? local : external;
  }
  merged.last = preferBackup ? progress.last || state.last : state.last || progress.last;
  merged.mixedQuiz = preferBackup ? progress.mixedQuiz ?? state.mixedQuiz : state.mixedQuiz ?? progress.mixedQuiz;
  const changes = [[storageKey,JSON.stringify(merged),localStorage.getItem(storageKey)]];
  for (const [id,note] of Object.entries(notes)) {
    const key = questionNotePrefix+id;
    const previous = localStorage.getItem(key);
    if (preferBackup || previous===null) changes.push([key,note,previous]);
  }
  let written = 0;
  try {
    for (const [key,value] of changes) {
      localStorage.setItem(key,value);
      written++;
    }
  } catch (error) {
    for (const [key,,previous] of changes.slice(0,written).reverse()) {
      if (previous===null) localStorage.removeItem(key);
      else localStorage.setItem(key,previous);
    }
    throw error;
  }
  state = merged;
  return changes.length-1;
}

function backupView() {
  app.insertAdjacentHTML('beforeend',`<div class="reading"><h1>Progress backup</h1>
    <p>Download your attempts, bookmarks, personal notes, review schedule, and current or most recent mixed quiz. Import the file on another browser or device to carry your progress over.</p>
    <section><h2>Export progress</h2><button type="button" data-export-progress>Download backup</button></section>
    <section><h2>Import progress</h2><form id="progress-import">
      <label>Backup file <input type="file" name="backup" accept=".json,application/json" required></label>
      <p><label><input type="checkbox" name="preferBackup"> Use the backup when entries conflict</label></p>
      <p class="muted">By default, existing entries win conflicts. Entries that exist in only one copy and the earliest recorded first-attempt scores are kept.</p>
      <button>Import backup</button></form></section>
    <p data-backup-status role="status"></p></div>`);
  const status = app.querySelector('[data-backup-status]');
  app.querySelector('[data-export-progress]').onclick = () => {
    try {
      const payload = backupPayload();
      const url = URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'gate-study-desk-progress-'+payload.exportedAt.slice(0,10)+'.json';
      anchor.click();
      window.setTimeout(()=>URL.revokeObjectURL(url),1000);
      status.textContent = 'Progress backup downloaded.';
    } catch {
      status.textContent = 'Browser storage is unavailable. A backup could not be created.';
    }
  };
  const form = app.querySelector('#progress-import');
  form.onsubmit = async event => {
    event.preventDefault();
    const file = form.elements.backup.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      if (!form.isConnected) return;
      const count = importProgress(JSON.parse(text),form.elements.preferBackup.checked);
      form.reset();
      status.textContent = `Progress imported. ${count} personal ${count===1 ? 'note restored' : 'notes restored'}.`;
    } catch (error) {
      status.textContent = error instanceof SyntaxError ? 'This file is not a valid JSON backup.' :
        error.name==='QuotaExceededError' ? 'There is not enough browser storage to import this backup.' : error.message;
    }
  };
}
