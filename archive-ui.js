const archiveSource = item => archiveSources.find(s=>s.id===(item.sourceId ?? item.subject));
const archiveFile = item => 'sources/'+encodeURIComponent(archiveSource(item).filename);
const isTopicwise = q => Boolean(q.sourcePage);
const escaped = value => String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const archiveId = q => q.id+'-p'+q.page;
const archiveStatus = q => state.attempts[archiveId(q)]?.status ?? 'Unattempted';
const hasHistoricalSolution = q => Object.hasOwn(historicalSolutions,archiveId(q)) || Boolean(q.solutionPreviews?.length);

function historicalGrading(q,ambiguous,solution) {
  if (ambiguous || q.keyNote) return null;
  const explanation = [q.writtenExplanation ?? '',...(solution?.[1] ?? [])].join(' ');
  if (/\b(?:compilation|key)\b.{0,120}\b(?:disagree|differs?|conflicts?|inconsistent|misprint|typo|does not match|appears to be)\b/i.test(explanation)) return null;
  const key = q.key?.trim() ?? '';
  if (q.kind === 'MCQ' && /^[A-D]$/.test(key)) return {type:'MCQ',key:[key]};
  if (q.kind === 'MSQ' && /^[A-D](?:\s*,\s*[A-D]){1,3}$/.test(key)) {
    const values = key.split(/\s*,\s*/);
    return values.length === new Set(values).size ? {type:'MSQ',key:values} : null;
  }
  if (q.kind === 'Numeric') {
    const normalized = key.replace(/−/g,'-');
    const range = normalized.match(/^([+-]?\d+(?:\.\d+)?)\s*(?:to|[–—-])\s*([+-]?\d+(?:\.\d+)?)$/i);
    if (range && Number(range[1]) <= Number(range[2])) return {type:'NAT',key:[[Number(range[1]),Number(range[2])]]};
    if (/^[+-]?\d+(?:\.\d+)?$/.test(normalized)) {
      const value = Number(normalized);
      return {type:'NAT',key:[[value,value]]};
    }
  }
  return null;
}

function archiveResults(filters, currentQuestion) {
  const collection=filters.get('collection');
  const subject = filters.get('subject');
  const topic = filters.get('topic');
  const results = archive.filter(q =>
    (!collection || isTopicwise(q)===(collection==='topicwise')) &&
    (!subject || q.subject === subject) &&
    matchesQuestionTopic(q, topic) &&
    (!filters.get('year') || (q.year ? String(q.year) : 'undated') === filters.get('year')) &&
    (!filters.get('type') || q.kind === filters.get('type')) &&
    (!filters.get('solution') || (filters.get('solution') === 'worked' ? hasHistoricalSolution(q) : !hasHistoricalSolution(q))) &&
    (!filters.get('q') || questionSearchMatches(q, filters.get('q'))) &&
    (q === currentQuestion || !filters.get('status') || (filters.get('status')==='Bookmarked' ? state.bookmarks[archiveId(q)] : archiveStatus(q)===filters.get('status'))));
  return questionSyllabi.has(subject) ? results.sort((a,b) => compareSyllabusQuestions(a,b,subject)) : results;
}

function historicalQuestionPath(q, filters) {
  return 'archived/'+archiveId(q)+'?'+filters;
}

function archiveView(filters) {
  const results = archiveResults(filters);
  const subject = filters.get('subject');
  const syllabusSubject = questionSyllabi.has(subject) ? subject : undefined;
  const page = Math.min(Math.max(1,Math.floor(Number(filters.get('page'))) || 1), Math.max(1,Math.ceil(results.length/30)));
  const go = n => {
    const next = new URLSearchParams(filters);
    if(n===1) next.delete('page'); else next.set('page',n);
    return 'archive?'+next;
  };
  const years = [...new Set(archive.map(q=>q.year).filter(Boolean))].sort((a,b)=>b-a);
  app.insertAdjacentHTML('beforeend', `<h1>Historical practice</h1>
    <p class="notice">Use the collection filter to browse the topicwise scan or the separate subject PDFs. A question can appear in both collections. Historical answer formats are provisional.</p>
    <form class="filters">
    ${select('subject','Subject',Object.entries(subjects).map(([id,[name]])=>[id,name]),filters)}
    ${select('collection','Collection',[['topicwise','GATE Academy topicwise PDF'],['individual','Separate subject PDFs']],filters)}
    ${topicSelect(filters)}
    ${questionSearchField(filters)}
    ${select('year','Year',[...years.map(y=>[y,y]),['undated','Undated']],filters)}
    ${select('type','Format',['MCQ','MSQ','Numeric','Options','Open'].map(t=>[t,t]),filters)}
    ${select('solution','Solutions',[['worked','Worked solution available'],['pending','Worked solution pending']],filters)}
    ${select('status','Status',['Unattempted','Attempted','Correct','Incorrect','Skipped','Bookmarked'].map(t=>[t,t]),filters)}
    </form><p>${results.length} entries · ${new Set(results.map(q=>studyQuestionKey(archiveId(q)))).size} after counting known counterparts once · ${results.filter(hasHistoricalSolution).length} with worked solutions · Page ${page} of ${Math.max(1,Math.ceil(results.length/30))}</p>
    <div class="actions">${page>1?button(go(page-1),'Previous page',true):''}${page*30<results.length?button(go(page+1),'Next page',true):''}</div>
    <ul class="archive-list">${results.slice((page-1)*30,page*30).map(q=>`<li>
      <a href="#${historicalQuestionPath(q, filters)}">${q.year ?? 'Undated'} · Q${q.num} · ${syllabusSubject ? questionSyllabusGroup(q, syllabusSubject).name : topics[q.topic]?.name ?? 'Topic pending'}</a>
      <div class="muted">${subjects[q.subject][0]} · ${q.kind} · ${archiveStatus(q)}${hasHistoricalSolution(q) ? ' · Worked solution' : ''}</div>
      ${/^(?:See the original question|Open the original question image|GATE \d{4}$)/i.test(q.prompt) 
        ? `<details><summary>Preview question scan</summary><img class="archive-page" loading="lazy" src="${escaped(q.preview ?? q.previews?.[0] ?? `pages/${q.subject}/${q.page}.jpg`)}" alt="Scan of question ${escaped(q.num)}"></details>`
        : `<p>${escaped(q.prompt)}</p>`}</li>`).join('')}</ul>
    <div class="actions">${page>1?button(go(page-1),'Previous page',true):''}${page*30<results.length?button(go(page+1),'Next page',true):''}</div>`);
  bindQuestionFilters('archive');
}

function archiveQuestionNavigation(q, filters) {
  const list = archiveResults(filters, q);
  const index = list.indexOf(q);
  const previous = list[index - 1];
  const next = list[index + 1];
  const back = new URLSearchParams(filters);
  back.set('page', String(Math.floor(Math.max(0,index) / 30) + 1));
  return `<div class="actions archive-question-nav" aria-label="Historical question navigation">
    ${index >= 0 ? `<strong role="status">Question ${index + 1} of ${list.length}</strong>` : ''}
    ${previous ? button(historicalQuestionPath(previous,filters),'Previous question',true) : ''}
    ${next ? button(historicalQuestionPath(next,filters),'Next question') : '<span class="muted">End of matching questions</span>'}
    ${button('archive?'+back,'Back to results',true)}</div>`;
}

function archived(q, filters = new URLSearchParams({subject:q.subject})) {
  const id=archiveId(q);
  const retry = filters.get('retry') === '1';
  const scheduled = retry && filters.get('review') === '1';
  filters = new URLSearchParams(filters);
  filters.delete('retry');
  filters.delete('review');
  const solution = historicalSolutions[id];
  const counterpartSolution = q.counterpart && historicalSolutions[q.counterpart];
  const hint = solution?.[0] ?? q.hint ?? counterpartSolution?.[0] ?? (topics[q.topic] ? 'Start with the governing relation from '+topics[q.topic].name+'. Identify what the question holds fixed and what it asks you to find.' : '');
  const pdf=archiveFile(q);
  const questionSource=q.restoredQuestion ? archive.find(item=>archiveId(item)===q.counterpart) : q;
  const questionLink=archiveFile(questionSource)+'#page='+questionSource.page;
  const keyLabel=q.keyPage?link(pdf+'#page='+q.keyPage,'Compilation key page'): 'Compilation key pages';
  const declared = archiveSource(q);
  const ambiguous = archive.filter(item=>item.id===q.id).length>1;
  const grading = historicalGrading(q,ambiguous,solution);
  const navigation = scheduled ? '' : `<div data-historical-nav>${archiveQuestionNavigation(q,filters)}</div>`;
  app.insertAdjacentHTML('beforeend',`
    ${navigation}
    ${retry ? `<p>${scheduled ? button('due','Back to Due for review',true) : button('review','Back to Review mistakes',true)}</p>` : ''}
    <div class="eyebrow">${subjects[q.subject][0]} · ${q.year??'Undated bank'} · ${q.kind}${q.marks ? ' · '+q.marks+(q.marks===1?' mark':' marks') : ''}</div>
    <button type="button" class="secondary" data-calculator aria-controls="scientific-pad">Calculator</button>
    <h1>Compilation question ${q.num}</h1>
    <p>${q.sourcePage ? 'Supplied scan page '+q.sourcePage : 'PDF page '+q.page}${q.page===q.end?'':' onward'} · ${topics[q.topic]?`<a href="#lesson/${q.topic}">${topics[q.topic].name}</a>`:'Topic pending'}</p>
    <div class="actions">${link(questionLink,'Open original question page')}${q.page!==q.end && !q.restoredQuestion ? ' '+link(archiveFile(q)+'#page='+q.end,'Open continuation page') : ''}</div>
    ${q.counterpart ? `<p class="muted">Related question in a separate compilation. ${button('archived/'+q.counterpart+'?collection=individual&subject='+q.subject,'Open related entry',true)}</p>` : ''}
    ${q.subject === 'mass' && (q.page === 134 || q.page === 135) ? `<details><summary>Shared distillation diagram</summary><a href="${pdf}#page=133" target="_blank" rel="noopener"><img class="archive-page" src="pages/mass/133.jpg" alt="McCabe–Thiele diagram for questions 131–133."></a></details>` : ''}
    ${q.preview || q.previews
      ? (q.previews ?? [q.preview]).map((preview,index) => `<a href="${questionLink}" target="_blank" rel="noopener"><img class="archive-page" src="${escaped(preview)}" alt="Original question ${q.num}, part ${index+1}."></a>`).join('')
      : Array.from({length:Math.min(q.end,declared.keyStart-1)-q.page+1},(_,offset)=>`<a href="${pdf}#page=${q.page+offset}" target="_blank" rel="noopener"><img class="archive-page" src="pages/${q.subject}/${q.page+offset}.jpg" alt="Original PDF page ${q.page+offset}. Open the source for selectable text."></a>`).join('')}
    ${q.sourceDetail ? `<p class="notice">${escaped(q.sourceDetail)} ${link(q.paperUrl,'Question paper reference')}</p>` : ''}
    ${q.scopeNote ? `<p class="notice">${escaped(q.scopeNote)}</p>` : ''}
    ${questionNote(id,scheduled)}
    <form id="historical-answer" class="card">
      <label>Your answer<textarea name="draft" rows="3" placeholder="Enter an option, number or written answer"></textarea></label>
      <div class="actions"><button>Check answer</button><button class="secondary" type="button" data-record="Skipped">Skip</button>
      <button type="button" class="secondary" data-calculator aria-controls="scientific-pad">Calculator</button>
      ${manualAttemptButton(id)}
      <button class="secondary" type="button" data-bookmark aria-pressed="${Boolean(state.bookmarks[id])}">${state.bookmarks[id]?'Bookmarked':'Bookmark'}</button></div>
      <p role="status">${retry ? 'Retry in progress' : archiveStatus(q)}</p>
      ${scheduled ? '<p data-review-message class="muted"></p>' : ''}
      ${hint && (!retry || scheduled) ? `<details data-review-hint><summary>Hint</summary><p>${escaped(hint)}</p></details>` : ''}
      <div data-key></div>
      <div data-mistake-controls>${retry ? '' : mistakeTagField(id,archiveStatus(q))}</div>
    </form>
    ${scheduled ? `<p>${button('due','Back to Due for review',true)}</p>` : navigation}`);
  const form=app.querySelector('#historical-answer');
  const panel=form.querySelector('[data-key]');
  const feedback=form.querySelector('[role=status]');
  const review = trackReviewAttempt(id,form.querySelector('[data-review-hint]'),scheduled,retry);
  form.elements.draft.value=retry ? '' : state.drafts[id] ?? state.attempts[id]?.answer ?? '';
  const track = () => {state.last=id;save();};
  const refreshNavigation = () => {
    for (const nav of app.querySelectorAll('[data-historical-nav]')) nav.innerHTML = archiveQuestionNavigation(q,filters);
  };
  form.elements.draft.oninput=()=>{state.drafts[id]=form.elements.draft.value;track();};
  const reveal = () => {
    if (!state.attempts[id]) return;
    const walkthrough = solution
      ? `<ol>${solution[1].map(step=>`<li>${escaped(step)}</li>`).join('')}</ol>`
      : q.solutionPreviews?.length
        ? `${q.writtenExplanation ? '<p>'+escaped(q.writtenExplanation)+'</p>' : ''}
          <p class="muted">Answer and explanation as printed in the supplied GATE Academy scan. ${link(pdf+'#page='+q.keyPage,'Open the original solution page')}</p>${q.solutionPreviews.map((preview,index)=>`<img class="archive-page" src="${escaped(preview)}" alt="Answer or explanation for question ${q.num}, part ${index+1}." loading="lazy">`).join('')}`
        : '';
    const key = q.keyNote ? [q.key,q.keyNote].filter(Boolean).join(' · ')
      : q.solutionPreviews ? q.key ? 'Extracted answer label: '+q.key+'. Check the worked scan for exact notation.' : 'See the answer in the worked scan or its compilation answer table.'
      : ambiguous ? 'The compilation repeats this question number. Match the source page to the key manually.'
      : q.key || 'A readable key entry was not extracted.';
    panel.innerHTML=solutionDisclosure(id,`
      <p><strong>Compilation answer</strong> ${escaped(key)}</p>
      ${walkthrough ? `<h3>Worked solution</h3>${walkthrough}` : '<p class="muted">Worked solution pending.</p>'}
      <p>${keyLabel}${q.keyPage!==declared.keyStart ? ' · '+link(pdf+'#page='+declared.keyStart,'First answer-key page') : ''}</p>
      ${grading ? '' : `<div class="actions"><button type="button" data-self="Correct" class="secondary">Mark correct</button><button type="button" data-self="Incorrect" class="secondary">Mark incorrect</button></div>`}`);
  };
  panel.onclick=event=>{
    const self = event.target.closest('[data-self]');
    if (self) record(self.dataset.self,false);
  };
  const record=(status,redraw=true,manual=false)=>{
    const message = recordAttempt(id,status,form.elements.draft.value,review());
    form.querySelector('[data-mark-attempted]').disabled = status !== 'Skipped';
    form.querySelector('[data-mark-attempted]').textContent = status === 'Attempted' ? 'Attempt recorded' : 'Mark attempted';
    feedback.textContent=manual ? 'Attempted' : status === 'Attempted' ? 'Answer recorded. This question needs manual grading.' : status;
    if (scheduled) form.querySelector('[data-review-message]').textContent=message;
    form.querySelector('[data-mistake-controls]').innerHTML=mistakeTagField(id,status);
    refreshNavigation();
    if(redraw) reveal();
  };
  form.onsubmit=event=>{
    event.preventDefault();
    const draft = form.elements.draft.value.trim();
    if (!draft) {
      feedback.textContent='Enter an answer or skip this question.';
      return;
    }
    if (!grading) {
      record('Attempted');
      return;
    }
    const answer = grading.type === 'NAT' ? draft.replace(/−/g,'-') : draft.toUpperCase().split(/[\s,;]+/);
    const valid = grading.type === 'NAT' || (answer.every(letter=>/^[A-D]$/.test(letter)) &&
      (grading.type !== 'MCQ' || answer.length === 1) && new Set(answer).size === answer.length);
    const result = valid ? grade(grading,answer) : null;
    if (result === null) {
      feedback.textContent=grading.type === 'NAT' ? 'Enter a number in the requested units.' : 'Enter the option letter or letters.';
      return;
    }
    record(result ? 'Correct' : 'Incorrect');
  };
  bindManualAttempt(form, () => record('Attempted',true,true));
  form.querySelector('[data-record]').onclick=()=>record('Skipped');
  form.querySelector('[data-bookmark]').onclick=event=>{
    state.bookmarks[id]=!state.bookmarks[id];
    event.currentTarget.textContent=state.bookmarks[id]?'Bookmarked':'Bookmark';
    event.currentTarget.setAttribute('aria-pressed',state.bookmarks[id]);
    save();
    refreshNavigation();
  };
  if (!retry) reveal();
}

function fullCoverage() {
  const checked = questions.filter(q=>q.year===2026);
  const ids = [...new Set(archive.map(q=>q.year).filter(Boolean))].sort((a,b)=>b-a);
  const countFor = (id,year) => archive.filter(q=>q.subject===id && q.year===year).length;
  const summary = Object.entries(subjects).map(([id,[name]])=>{
    const sources = archiveSources.filter(r=>(r.subject ?? r.id)===id);
    const subset=archive.filter(q=>q.subject===id);
    return `<article><h2>${name}</h2>
      <p>${subset.length} archive entries · ${subset.filter(q=>q.topic).length} topic assignments</p>
      <p>${subset.filter(hasHistoricalSolution).length} / ${subset.length} with worked solutions</p>
      ${sources.map(s=>`<p>${link('sources/'+encodeURIComponent(s.filename),s.filename)} · ${s.pages} pages · ${s.author}${s.scanStart ? ' · Original scan pp. '+s.scanStart+'–'+(s.scanStart+s.pages-1) : ''}</p>`).join('')}
      <p>2026 Session 2: ${checked.filter(q=>(topics[q.topic].subject===id || q.tags.some(tag=>topics[tag].subject===id))).map(q=>'Q'+q.no).join(', ')}</p></article>`;
  }).join('');
  return `<h1>Source coverage</h1>
  <p class="notice">The GATE Academy collection indexes ${archive.filter(isTopicwise).length} questions from all 12 chapters. Some questions also appear in the separate subject compilations and counts are by source entry. The two-mark Mass Transfer item 6.20 and Process Control items 8.17–8.20 use matching question text from the separate supplied compilations where the topicwise scan is missing or incomplete.</p>
  <p>Recent practice covers ${questions.filter(q=>q.year===2025).length} of 65 questions from 2025 Session 7 and ${checked.length} of 65 from 2026 Session 2. Six 2026 fluid-mechanics entries in the supplied PDF are represented by their official question IDs in practice.</p>
  <p>${link(source(2025).paper,'2025 official paper')} · ${link(source(2025).key,'2025 final key')} · ${link(source(2026).paper,'2026 official paper')} · ${link(source(2026).key,'2026 final key')} · ${link(syllabus,'Syllabus')}</p>
  <div class="grid">${summary}</div>
  <h2>Year-by-year index</h2><p>The separate Heat Transfer compilation covers 1990–2025. Its Q27 has no printed year. A zero indicates no indexed entries for that subject and year. Historical coverage still needs checking against the full original papers.</p>
  <div class="table-wrap"><table><thead><tr><th>Year</th>${Object.values(subjects).map(([name])=>`<th>${name}</th>`).join('')}<th>Official-key practice</th></tr></thead><tbody>
  ${[...ids,null].map(year=>`<tr><th scope="row">${year??'Undated'}</th>${Object.keys(subjects).map(id=>`<td>${countFor(id,year)}</td>`).join('')}
  <td>${questions.filter(q=>q.year===year).length}</td></tr>`).join('')}</tbody></table></div>
  <p>Some source question numbers repeat or are skipped. Missing or ambiguous keys stay flagged. The supplied compilations and excerpts are provided for private study. Official-key practice uses the linked exam papers and final keys.</p>`;
}
