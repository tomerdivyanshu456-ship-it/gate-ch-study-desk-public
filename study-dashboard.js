const studyQuestions = new Map([
  ...questions.map(q=>[q.id,{q,official:true}]),
  ...archive.map(q=>[archiveId(q),{q,official:false}])
]);
const mistakeLabels = {
  concept:'Concept gap',
  setup:'Wrong setup',
  units:'Unit error',
  calculation:'Calculation slip'
};
const mistakeActions = {
  concept:'Read the explanation and state when the method applies before retrying.',
  setup:'Sketch the system and write the governing balance before substituting numbers.',
  units:'Convert the givens to one unit system and check the dimensions of the answer.',
  calculation:'Write the intermediate values and check the arithmetic before rounding.'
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
