const studyQuestions = new Map([
  ...questions.map(q=>[q.id,{q,official:true}]),
  ...archive.map(q=>[archiveId(q),{q,official:false}])
]);
const mistakeLabels = {
  concept:'Concept gap',
  setup:'Wrong setup',
  units:'Unit error',
  calculation:'Calculation slip',
  formula:'Formula recall',
  careless:'Careless error'
};
const mistakeActions = {
  concept:'Read the explanation and state when the method applies before retrying.',
  setup:'Sketch the system and write the governing balance before substituting numbers.',
  units:'Convert the givens to one unit system and check the dimensions of the answer.',
  calculation:'Write the intermediate values and check the arithmetic before rounding.',
  formula:'Recall the governing formula before opening the notes.',
  careless:'Re-read the requested quantity, units and rounding before submitting.'
};

const studyQuestionKey = id => studyQuestions.get(id)?.q.counterpart ?? id;
const isStudyResult = status => status === 'Correct' || needsReview(status);

function earlierFirstResults({attempts,mistakes,mixedQuiz}) {
  const earlier = Object.entries(attempts).filter(([,item])=>isStudyResult(item.status)).map(([id])=>id);
  earlier.push(...Object.keys(mistakes));
  if (mixedQuiz?.finishedAt) earlier.push(...mixedQuiz.ids);
  return Object.fromEntries(earlier.map(id=>[studyQuestionKey(id),{status:'Earlier'}]));
}

function recordFirstResult(id,status,{scheduled = false,assisted = false} = {},now = Date.now()) {
  if (scheduled || !isStudyResult(status)) return;
  const key = studyQuestionKey(id);
  const topic = studyQuestions.get(id)?.q.topic;
  if (topics[topic] && !Object.hasOwn(state.firstResults,key)) {
    const usedHint = assisted || Object.entries(state.dueReviews).some(([reviewId,item])=>
      item.reason === 'Hint used' && studyQuestionKey(reviewId) === key);
    state.firstResults[key] = {topic,status,assisted:usedHint,at:now};
  }
}

function recordRetryResult(id,status,assisted = false,now = Date.now()) {
  const topic = studyQuestions.get(id)?.q.topic;
  if (topics[topic] && isStudyResult(status)) {
    state.retryResults[studyQuestionKey(id)] = {topic,status,assisted,at:now};
  }
}

function mistakeTagField(id,status) {
  const tag = state.mistakeTags[studyQuestionKey(id)];
  if (!tag && !needsReview(status)) return '';
  return `<label class="mistake-tag">Why did you miss this question?
    <select data-mistake-tag="${escaped(id)}">
      <option value="">No tag</option>
      ${Object.entries(mistakeLabels).map(([key,label])=>`<option value="${key}"${key===tag ? ' selected' : ''}>${label}</option>`).join('')}
    </select></label>`;
}

function saveMistakeTag(event) {
  const id = event.target.dataset?.mistakeTag;
  if (!studyQuestions.has(id)) return;
  const key = studyQuestionKey(id);
  const tag = event.target.value;
  if (Object.hasOwn(mistakeLabels,tag)) state.mistakeTags[key] = tag;
  else delete state.mistakeTags[key];
  save();
}

function dashboardStats(now) {
  const groups = new Map();
  const getGroup = topic => {
    if (!groups.has(topic)) groups.set(topic,{topic,total:0,correct:0,retryTotal:0,retryCorrect:0,recentMissed:0,due:0,tags:{}});
    return groups.get(topic);
  };
  for (const result of Object.values(state.firstResults)) {
    if (!isStudyResult(result.status) || !topics[result.topic]) continue;
    const group = getGroup(result.topic);
    const correct = result.status === 'Correct' && !result.assisted;
    group.total++;
    group.correct += Number(correct);
    if (!correct && result.at >= now-30*dayMs) group.recentMissed++;
  }
  for (const result of Object.values(state.retryResults)) {
    if (!isStudyResult(result.status) || !topics[result.topic]) continue;
    const group = getGroup(result.topic);
    group.retryTotal++;
    group.retryCorrect += Number(result.status === 'Correct' && !result.assisted);
  }
  for (const [id,item] of Object.entries(state.dueReviews)) {
    const topic = studyQuestions.get(id)?.q.topic;
    if (topics[topic] && item.dueAt <= now) getGroup(topic).due++;
  }
  for (const [id,tag] of Object.entries(state.mistakeTags)) {
    const topic = state.firstResults[id]?.topic ?? studyQuestions.get(id)?.q.topic;
    if (!topics[topic] || !Object.hasOwn(mistakeLabels,tag)) continue;
    const tags = getGroup(topic).tags;
    tags[tag] = (tags[tag] ?? 0)+1;
  }
  return [...groups.values()];
}

function recommendedTopic(groups) {
  return groups.filter(group=>group.due || group.recentMissed).sort((a,b)=>
    b.due-a.due || b.recentMissed-a.recentMissed ||
    topics[a.topic].name.localeCompare(topics[b.topic].name))[0];
}

const topMistake = tags => Object.entries(tags).sort(([,a],[,b])=>b-a)[0];

function freshTopicQuestions(topic,limit=3) {
  const seen = new Set(Object.keys(state.firstResults));
  for (const id of [...Object.keys(state.attempts),...Object.keys(state.dueReviews),...(state.mixedQuiz?.ids ?? [])]) {
    seen.add(studyQuestionKey(id));
  }
  const items = [];
  for (const [id,{q,official}] of studyQuestions) {
    const key = studyQuestionKey(id);
    if (q.topic !== topic || seen.has(key)) continue;
    seen.add(key);
    items.push({
      label:`${q.year ?? 'Undated'} Q${official ? q.no : q.num}`,
      route:official ? `practice?topic=${topic}#q-${id}` :
        historicalQuestionPath(q,new URLSearchParams({subject:q.subject,topic,status:'Unattempted'}))
    });
    if (items.length === limit) break;
  }
  return items;
}

function dashboardPlan(plan) {
  if (!plan) return `<section><h2>What should I study next?</h2>
    <p>Start a mixed quiz to find a topic that needs attention. Due reviews and misses from the last 30 days will guide this recommendation.</p>
    ${button('quiz','Start a mixed quiz')}</section>`;

  const fresh = freshTopicQuestions(plan.topic);
  const commonTag = topMistake(plan.tags)?.[0];
  const reason = plan.due ? `${plan.due} due ${plan.due===1 ? 'question' : 'questions'}` :
    `${plan.recentMissed} first ${plan.recentMissed===1 ? 'attempt needs' : 'attempts need'} work from the last 30 days`;
  return `<section><h2>What should I study next?</h2><article>
    <h3>${topics[plan.topic].name}</h3><p>${reason}.</p>
    ${commonTag ? `<p>${mistakeActions[commonTag]}</p>` : ''}
    <ol><li>${button('topic/'+plan.topic,'Review the topic notes',true)}</li>
    ${plan.due ? `<li>${button('due?topic='+plan.topic,`Retry ${Math.min(plan.due,2)} due ${plan.due===1 ? 'question' : 'questions'}`,true)}</li>` : ''}
    ${fresh.length ? `<li>Try ${fresh.length} fresh ${fresh.length===1 ? 'question' : 'questions'}. <div class="actions">${fresh.map(item=>button(item.route,item.label,true)).join('')}</div></li>` : ''}
    </ol></article></section>`;
}

function dashboardPage() {
  const groups = dashboardStats(Date.now());
  const counts = Object.fromEntries(Object.keys(mistakeLabels).map(key=>[key,0]));
  for (const {tags} of groups) for (const [tag,count] of Object.entries(tags)) counts[tag] += count;
  return `<h1>Study dashboard</h1>
    ${dashboardPlan(recommendedTopic(groups))}
    <section><h2>First-attempt accuracy</h2>
    <p>Accuracy counts answers you got right without a hint on the first scored attempt. Skips count in the total. Retry results use the latest recorded retry for each question. Older results from before the dashboard are excluded.</p>
    ${groups.length ? `<div class="table-wrap"><table><thead><tr><th scope="col">Topic</th><th scope="col">First attempts</th>
      <th scope="col">Correct without a hint</th><th scope="col">Accuracy</th><th scope="col">Retries correct without a hint</th><th scope="col">Due now</th><th scope="col">Most common tag</th></tr></thead>
      <tbody>${groups.sort((a,b)=>b.due-a.due || b.total-a.total || topics[a.topic].name.localeCompare(topics[b.topic].name))
      .map(group=>{
        const [tag,count] = topMistake(group.tags) ?? [];
        return `<tr><th scope="row"><a href="#topic/${group.topic}">${topics[group.topic].name}</a></th>
          <td>${group.total}</td><td>${group.correct}</td><td>${group.total ? Math.round(100*group.correct/group.total)+'%' : '—'}</td>
          <td>${group.retryTotal ? `${group.retryCorrect}/${group.retryTotal}` : '—'}</td><td>${group.due}</td>
          <td>${tag ? `${mistakeLabels[tag]} (${count})` : '—'}</td></tr>`;
      }).join('')}</tbody></table></div>` :
      '<p>No first-attempt results yet.</p>'}</section>
    <section><h2>Mistake patterns</h2><p>Tag a missed or skipped question after grading it. Each tagged question counts once.</p>
    ${Object.values(counts).some(Boolean) ? `<ul>${Object.entries(counts).map(([id,count])=>`<li>${mistakeLabels[id]} · ${count}</li>`).join('')}</ul>` :
      '<p>No mistakes tagged yet.</p>'}</section>`;
}

function studyTools(filters) {
  const subject = questionSyllabi.has(filters.get('subject')) ? filters.get('subject') : 'mass';
  const {groups} = questionSyllabi.get(subject);
  const groupFor = q => questionSyllabusGroup(q,subject);
  const historical = archive.filter(q=>q.subject===subject);
  const official = questions.filter(q=>topics[q.topic].subject===subject);
  const statuses = new Map();
  const bookmarked = new Set();
  for (const q of [...historical,...official]) {
    const id = q.subject ? archiveId(q) : q.id;
    const key = studyQuestionKey(id);
    const status = state.attempts[id]?.status ?? state.retryResults[key]?.status ?? state.firstResults[key]?.status;
    const known = statuses.get(key) ?? new Set();
    if (status) known.add(status);
    statuses.set(key,known);
    if (state.bookmarks[id]) bookmarked.add(key);
  }
  const progress = groups.map(group=>{
    const entries = historical.filter(q=>groupFor(q)===group);
    const recent = official.filter(q=>groupFor(q)===group);
    const ids = [...new Set([...entries.map(q=>studyQuestionKey(archiveId(q))),...recent.map(q=>q.id)])];
    const solved = ids.filter(id=>statuses.get(id)?.has('Correct')).length;
    const incorrect = ids.filter(id=>statuses.get(id)?.has('Incorrect') && !statuses.get(id).has('Correct')).length;
    const marks = year=>recent.filter(q=>q.year===year).reduce((sum,q)=>sum+q.marks,0);
    return {group,solved,incorrect,remaining:ids.length-solved,bookmarks:ids.filter(id=>bookmarked.has(id)).length,
      historical:new Set(entries.map(q=>studyQuestionKey(archiveId(q)))).size,marks25:marks(2025),marks26:marks(2026)};
  });
  const focus = progress.filter(row=>row.remaining).sort((a,b)=>b.incorrect-a.incorrect || b.marks26+b.marks25-a.marks26-a.marks25 || b.remaining-a.remaining)[0];
  const formulaCards = Object.entries(topics).filter(([,topic])=>topic.subject===subject && topic.formula);
  return `<section><h2>Syllabus progress and PYQ weightage</h2>
    <p>${Object.entries(subjects).map(([id,[name]])=>button('dashboard?subject='+id,name,id!==subject)).join(' ')}</p>
    <p>Historical counts use known counterpart links. Marks are from the 2025 Session 7 and 2026 Session 2 papers.</p>
    <div class="table-wrap"><table><thead><tr><th>Topic</th><th>Solved</th><th>Remaining</th><th>Incorrect</th><th>Bookmarked</th><th>Historical PYQs</th><th>2025 marks</th><th>2026 marks</th></tr></thead>
    <tbody>${progress.map(({group,solved,remaining,incorrect,bookmarks,historical,marks25,marks26})=>`<tr>
      <th scope="row"><a href="#archive?subject=${subject}&topic=${group.id}">${escaped(group.name)}</a></th>
      <td>${solved}</td><td>${remaining}</td><td>${incorrect}</td><td>${bookmarks}</td><td>${historical}</td><td>${marks25}</td><td>${marks26}</td></tr>`).join('')}</tbody></table></div>
    </section>
    <section><h2>Today’s study plan</h2>
      <ol><li>${button('due','Complete due reviews',true)}</li>
      ${focus ? `<li>Work on ${escaped(focus.group.name)}. Aim to solve ${Math.min(5,focus.remaining)} remaining questions.
        ${button('archive?subject='+subject+'&topic='+focus.group.id,'Historical Bank',true)}
        ${button('practice?subject='+subject+'&topic='+focus.group.id,'Practice',true)}</li>` : ''}
      <li>${button('review','Revisit your mistake notebook',true)}</li></ol>
    </section>
    <section id="coverage-drills"><h2>Worked syllabus drills</h2><p>Original exercises for topics with no assigned PYQs.</p><article><h3>Use of tie components</h3><p>A feed of 100 kg/h contains 12 wt% inert solids. All solids leave in a product containing 30 wt% solids. Find the product flow.</p><details><summary>Worked answer</summary><p>40 kg/h. The solids balance is 100 × 0.12 = 0.30 × product flow.</p></details></article><article><h3>Inviscid flows and Euler equation</h3><p>Horizontal inviscid water flow accelerates from 2 to 4 m/s along a streamline. For a density of 1,000 kg/m³, find the static pressure drop.</p><details><summary>Worked answer</summary><p>6 kPa. Integrate Euler’s equation along the streamline at fixed elevation to obtain Δp = ρ(4² − 2²)/2.</p></details></article><article><h3>Equation of energy</h3><p>A 2 kg/s stream with heat capacity 4 kJ/(kg·K) is heated by 40 kW at steady state. Neglect shaft work and changes in kinetic and potential energy. Find the temperature rise.</p><details><summary>Worked answer</summary><p>5 K. The steady-flow energy balance gives ΔT = 40/(2 × 4).</p></details></article><article><h3>State-space models</h3><p>A first-order system obeys 3 dx/dt + x = 2u and y = x. Find A, B, C and D in the standard state-space form.</p><details><summary>Worked answer</summary><p>A = −1/3, B = 2/3, C = 1, D = 0. Divide the differential equation by 3.</p></details></article><article><h3>Batch plant scheduling</h3><p>Three batches each require 2 h in reactor A followed by 3 h in reactor B. Each reactor handles one batch at a time. With unlimited intermediate storage and negligible transfer time, find the earliest completion time.</p><details><summary>Worked answer</summary><p>11 h. A releases batches at hours 2, 4 and 6. B runs them in the intervals 2–5, 5–8 and 8–11.</p></details></article></section>
    <section><h2>Formula recall</h2><p>Recall the formula from the topic name, then reveal it to check your answer.</p>
      ${formulaCards.map(([id,topic])=>`<details><summary>${escaped(topic.name)}</summary><p class="formula">${topic.formula}</p>${button('topic/'+id,'Open notes',true)}</details>`).join('')}
    </section>`;
}
