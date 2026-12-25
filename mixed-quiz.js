const quizQuestionLimit = 65;
const quizMinuteLimit = 180;
let quizInterval = null;
let quizShownAt = null;

function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i],result[j]] = [result[j],result[i]];
  }
  return result;
}

function mixedQuestionIds(subjectIds,count,topic,marks) {
  const pools = shuffled(subjectIds).map(id => shuffled(questions.filter(q=>topics[q.topic].subject===id && matchesQuestionTopic(q,topic) && (!marks || q.marks===marks))));
  const selected = [];
  while (selected.length < count && pools.some(pool=>pool.length)) {
    for (const pool of pools) {
      if (pool.length && selected.length < count) selected.push(pool.pop().id);
    }
  }
  return shuffled(selected);
}

function quizSetup() {
  return `<h1>Timed mixed quiz</h1><p>Mix questions from the 2025 and 2026 official-key practice sets. The timer keeps running if you leave the page. Answers and explanations appear after you finish.</p>
    <form id="quiz-setup" class="reading">
      <fieldset><legend>Subjects</legend><div class="quiz-subjects">
        ${Object.entries(notesSubjects).map(([id,name])=>`<label><input type="checkbox" name="subject" value="${id}" checked>${name}</label>`).join('')}
      </div></fieldset>
      <div class="filters">
        <label>Topic <select name="topic"><option value="">All topics</option>
        ${[...questionSyllabi].map(([id,{groups}])=>`<optgroup label="${subjects[id][0]}">${groups.map(group=>`<option value="${group.id}">${escaped(group.name)}</option>`).join('')}</optgroup>`).join('')}
        </select></label>
        <label>Marks per question <select name="marks"><option value="">Any</option><option value="1">1 mark</option><option value="2">2 marks</option></select></label>
        <label>Questions <input type="number" name="count" min="1" max="${quizQuestionLimit}" value="10" required></label>
        <label>Minutes <input type="number" name="minutes" min="1" max="${quizMinuteLimit}" value="15" required></label>
      </div>
      <button>Start timed quiz</button>
      <p data-quiz-setup-status role="status"></p>
    </form>`;
}

function quizClock(ms) {
  const seconds = Math.max(0,Math.ceil(ms/1000));
  return `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;
}

function checkpointQuiz(now = Date.now()) {
  const quiz = state.mixedQuiz;
  if (quizShownAt === null || !quiz || quiz.finishedAt) return;
  const id = quiz.ids[quiz.index];
  quiz.spent[id] = (quiz.spent[id] ?? 0) + Math.max(0,Math.min(now,quiz.deadline)-quizShownAt);
  quizShownAt = now;
}

function leaveQuizView() {
  if (quizInterval === null) return;
  checkpointQuiz();
  window.clearInterval(quizInterval);
  quizInterval = quizShownAt = null;
  save();
}

function quizResults(quiz) {
  return quiz.ids.map(id => {
    const question = questions.find(q=>q.id===id);
    const answer = quiz.answers[id] ?? (question.type === 'NAT' ? '' : []);
    const result = grade(question,answer);
    return {
      question,answer,spent:quiz.spent[id] ?? 0,
      status:result === null ? 'Skipped' : result ? 'Correct' : 'Incorrect',
      marks:result === null ? 0 : result ? question.marks : question.type === 'MCQ' ? -question.marks/3 : 0
    };
  });
}

function finishQuiz(now = Date.now()) {
  const quiz = state.mixedQuiz;
  if (!quiz || quiz.finishedAt) return;
  checkpointQuiz(now);
  quiz.finishedAt = Math.min(now,quiz.deadline);
  quiz.expired = now >= quiz.deadline;
  for (const {question,status} of quizResults(quiz)) {
    if (Object.hasOwn(state.firstResults,studyQuestionKey(question.id))) recordRetryResult(question.id,status,false,now);
    else recordFirstResult(question.id,status,{},now);
    if (needsReview(status)) queueReview(question.id,status,now);
  }
  save();
}

function quizReport(quiz) {
  const results = quizResults(quiz);
  const groups = new Map();
  for (const {question,status,spent} of results) {
    const group = groups.get(question.topic) ?? {count:0,correct:0,spent:0};
    group.count++;
    group.correct += Number(status === 'Correct');
    group.spent += spent;
    groups.set(question.topic,group);
  }
  const correct = results.filter(item=>item.status==='Correct').length;
  const score = Number(results.reduce((sum,item)=>sum+item.marks,0).toFixed(2));
  const total = results.reduce((sum,item)=>sum+item.question.marks,0);
  return `<h1>Mixed quiz results</h1>
    <p>${quiz.expired ? 'Time expired. ' : ''}<strong>${correct} of ${results.length} correct</strong> · ${score} / ${total} marks</p>
    <p>Incorrect and skipped questions are in your review queue. Topic accuracy counts skipped questions in the total. Time by topic counts time while the question was visible.</p>
    <div class="actions">${button('due','Due for review')}${button('quiz?new=1','Start another quiz',true)}</div>
    <h2>Topic breakdown</h2><div class="table-wrap"><table class="quiz-breakdown">
      <thead><tr><th scope="col">Topic</th><th scope="col">Correct</th><th scope="col">Accuracy</th><th scope="col">Time spent</th></tr></thead>
      <tbody>${[...groups].sort(([a],[b])=>topics[a].name.localeCompare(topics[b].name)).map(([id,item])=>`<tr><th scope="row"><a href="#topic/${id}">${topics[id].name}</a></th>
      <td>${item.correct}/${item.count}</td><td>${Math.round(100*item.correct/item.count)}%</td><td>${quizClock(item.spent)}</td></tr>`).join('')}</tbody></table></div>
    <h2>Review answers</h2>
    ${results.map(({question,answer,status},i)=>`<article class="question"><h3>${i+1}. ${question.year} · Q${question.no} · ${topics[question.topic].name}</h3>
      <p>${question.prompt}</p>
      ${question.figure ? `<img class="practice-figure" src="${escaped(question.figure.src)}" alt="${escaped(question.figure.alt)}" loading="lazy">` : ''}
      ${question.options.length ? `<ol type="A">${question.options.map(option=>`<li>${option}</li>`).join('')}</ol>` : ''}
      <p><strong>${status}</strong>${answer.length ? ' · Your answer '+escaped(Array.isArray(answer) ? answer.join(', ') : answer) : ''}</p>
      ${mistakeTagField(question.id,status)}
      ${solutionDisclosure(question.id,`<p><strong>Correct answer</strong> ${officialKey(question)}</p><h3>Worked solution</h3><p>${question.solution}</p>`)}
    </article>`).join('')}`;
}

function quizView(params) {
  const quiz = state.mixedQuiz;
  if (quiz && !quiz.finishedAt && Date.now() >= quiz.deadline) finishQuiz();
  if (!quiz || (quiz.finishedAt && params.get('new') === '1')) {
    const paperYear = Number(params.get('paper'));
    app.insertAdjacentHTML('beforeend',[2025,2026].includes(paperYear)
      ? `<h1>${paperYear} CH timed exam</h1><p>65 questions · 180 minutes · 100 marks</p>
        <form id="quiz-setup"><button>Start exam</button><p data-quiz-setup-status role="status"></p></form>`
      : quizSetup());
    const form = app.querySelector('#quiz-setup');
    form.onsubmit = event => {
      event.preventDefault();
      const data = new FormData(form);
      const subjectsSelected = data.getAll('subject');
      const count = Number(data.get('count'));
      const minutes = Number(data.get('minutes'));
      const topic = data.get('topic');
      const paperYear = Number(params.get('paper'));
      const ids = [2025,2026].includes(paperYear)
        ? questions.filter(q=>q.year===paperYear).sort((a,b)=>a.no-b.no).map(q=>q.id)
        : mixedQuestionIds(subjectsSelected,count,topic,Number(data.get('marks')));
      const status = form.querySelector('[data-quiz-setup-status]');
      if (![2025,2026].includes(paperYear) && !subjectsSelected.length) {
        status.textContent = 'Choose at least one subject.';
        return;
      }
      if (![2025,2026].includes(paperYear) && ids.length !== count) {
        status.textContent = `The selected subjects have ${ids.length} available questions. Reduce the question count or select more subjects.`;
        return;
      }
      const startedAt = Date.now();
      state.mixedQuiz = {ids,startedAt,deadline:startedAt+([2025,2026].includes(paperYear) ? 180 : minutes)*60000,index:0,answers:{},spent:{}};
      save();
      if (location.hash === '#quiz') render();
      else location.hash = 'quiz';
    };
    return;
  }
  if (quiz.finishedAt) {
    app.insertAdjacentHTML('beforeend',quizReport(quiz));
    return;
  }
  const q = questions.find(question=>question.id===quiz.ids[quiz.index]);
  const answer = quiz.answers[q.id] ?? (q.type==='NAT' ? '' : []);
  app.insertAdjacentHTML('beforeend',`<h1>Timed test</h1>
    <nav class="actions" aria-label="Question palette">${quiz.ids.map((id,index)=>`<button type="button" class="secondary" data-quiz-jump="${index}" ${index===quiz.index ? 'aria-current="step"' : ''} aria-label="Question ${index+1}${quiz.answers[id]?.length ? ', answered' : ''}">${index+1}${quiz.answers[id]?.length ? ' ✓' : ''}</button>`).join('')}</nav>
    <p>Question ${quiz.index+1} of ${quiz.ids.length} · <span data-quiz-answered></span> answered · <strong data-quiz-clock aria-label="Time remaining"></strong> remaining</p>
    <article class="question"><p class="eyebrow">${q.type} · ${q.marks} mark${q.marks===1 ? '' : 's'}</p>
    <button type="button" class="secondary" data-calculator aria-controls="scientific-pad">Calculator</button>
      <h2>Question ${quiz.index+1}</h2><p>${q.prompt}</p>
      ${q.figure ? `<img class="practice-figure" src="${escaped(q.figure.src)}" alt="${escaped(q.figure.alt)}">` : ''}
      <form id="quiz-answer">${answerFields(q,answer)}
        <div class="actions">
          <button type="button" class="secondary" data-quiz-step="-1" ${quiz.index===0 ? 'disabled' : ''}>Previous</button>
          <button type="button" data-quiz-step="1" ${quiz.index===quiz.ids.length-1 ? 'disabled' : ''}>Next</button>
          ${manualAttemptButton(q.id)}
          <button type="button" class="secondary" data-quiz-finish>Finish and grade</button>
        </div>
      </form></article>`);
  const form = app.querySelector('#quiz-answer');
  if (q.type==='NAT') form.elements.answer.value = answer;
  const answered = app.querySelector('[data-quiz-answered]');
  const clock = app.querySelector('[data-quiz-clock]');
  const refreshAnswered = () => {answered.textContent = quiz.ids.filter(id=>quiz.answers[id]?.length).length;};
  const saveAnswer = () => {
    if (Date.now() >= quiz.deadline) return;
    const value = readQuestionAnswer(form,q);
    if (value.length) quiz.answers[q.id] = value;
    else delete quiz.answers[q.id];
    checkpointQuiz();
    save();
    refreshAnswered();
  };
  for (const control of app.querySelectorAll('[data-quiz-jump]')) {
    control.onclick = () => {
      saveAnswer();
      leaveQuizView();
      quiz.index = Number(control.dataset.quizJump);
      save();
      render();
    };
  }
  bindManualAttempt(form, () => recordAttempt(q.id,'Attempted',state.drafts[q.id] ?? (q.type==='NAT' ? '' : [])));
  form.oninput = saveAnswer;
  form.onsubmit = event => event.preventDefault();
  for (const control of form.querySelectorAll('[data-quiz-step]')) {
    control.onclick = () => {
      saveAnswer();
      leaveQuizView();
      quiz.index += Number(control.dataset.quizStep);
      save();
      render();
    };
  }
  form.querySelector('[data-quiz-finish]').onclick = () => {
    saveAnswer();
    finishQuiz();
    render();
  };
  const tick = () => {
    const now = Date.now();
    clock.textContent = quizClock(quiz.deadline-now);
    if (now >= quiz.deadline) {
      finishQuiz(now);
      render();
    }
  };
  quizShownAt = document.hidden ? null : Date.now();
  quizInterval = window.setInterval(tick,1000);
  refreshAnswered();
  tick();
}
