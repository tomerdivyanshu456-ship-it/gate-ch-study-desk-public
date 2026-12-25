const app = document.querySelector('#app');
const storageKey = 'gate-ch-four-subjects-v1';
const questionNotePrefix = storageKey + ':question-note:';
let state = {attempts:{},bookmarks:{},drafts:{},mistakes:{},dueReviews:null,last:'',mixedQuiz:null,firstResults:null,retryResults:{},mistakeTags:{}};
let storageOK = true;
try {
  state = {...state,...JSON.parse(localStorage.getItem(storageKey))};
} catch { storageOK = false; }

const needsReview = status => status === 'Incorrect' || status === 'Skipped';
// Earlier versions stored the latest attempt only. Import any active mistakes.
for (const [id,attempt] of Object.entries(state.attempts)) {
  if (needsReview(attempt.status)) state.mistakes[id] = attempt.status;
}
state.firstResults ??= earlierFirstResults(state);

const reviewIntervals = [1,3,7,15,30];
const dayMs = 24 * 60 * 60 * 1000;

function queueReview(id,reason,now = Date.now()) {
  const previous = state.dueReviews[id];
  state.dueReviews[id] = {reason,streak:0,dueAt:Math.min(previous?.dueAt ?? now,now)};
}

// Seed the queue once for browsers with attempts from before spaced review.
if (!state.dueReviews) {
  state.dueReviews = {};
  const now = Date.now();
  for (const [id,reason] of Object.entries(state.mistakes)) {
    if (state.attempts[id]?.status !== 'Correct') queueReview(id,reason,now);
  }
}

function updateReview(id,status,{scheduled,assisted},now = Date.now()) {
  if (needsReview(status)) {
    queueReview(id,status,now);
    return scheduled ? 'This question is due again.' : '';
  }
  if (status !== 'Correct' || !scheduled) return '';
  if (assisted) return 'This question is due again because you used a hint.';
  const item = state.dueReviews[id];
  if (!item || item.dueAt > now) return '';
  const days = reviewIntervals[item.streak];
  if (days === undefined) {
    delete state.dueReviews[id];
    return 'Review complete.';
  }
  state.dueReviews[id] = {...item,streak:item.streak+1,dueAt:now+days*dayMs};
  return `Next review in ${days} days.`;
}

function trackReviewAttempt(id,hint,scheduled,retry) {
  let assisted = false;
  let submitted = false;
  const checkHint = () => {
    if (submitted || assisted || !hint?.open) return;
    assisted = true;
    queueReview(id,'Hint used');
    save();
  };
  if (hint) hint.ontoggle = checkHint;
  return () => {
    checkHint();
    submitted = true;
    return {scheduled,assisted,retry};
  };
}

function manualAttemptButton(id) {
  const status = state.attempts[id]?.status;
  return `<button type="button" class="secondary" data-mark-attempted ${status && status !== 'Skipped' ? 'disabled' : ''}>Mark attempted</button>`;
}

function bindManualAttempt(form, mark) {
  const control = form.querySelector('[data-mark-attempted]');
  control.onclick = () => {
    mark();
    control.disabled = true;
    control.textContent = 'Attempt recorded';
  };
}

function recordAttempt(id, status, answer, review = {}) {
  const previous = state.attempts[id];
  const assisted = Boolean(review.assisted || (previous?.status === 'Attempted' && previous.assisted));
  if (review.retry) recordRetryResult(id,status,assisted);
  else recordFirstResult(id,status,{...review,assisted});
  if (needsReview(status)) state.mistakes[id] = status;
  state.attempts[id] = {status,answer};
  if (status === 'Attempted' && assisted) state.attempts[id].assisted = true;
  state.drafts[id] = answer;
  state.last = id;
  const message = updateReview(id,status,review);
  save();
  return message;
}

function reviewQuestion(id,scheduled = false) {
  const official = questions.find(q => q.id === id);
  const q = official ?? archive.find(q => archiveId(q) === id);
  if (!q) return null;
  const title = `${q.year ?? 'Undated'} · Q${official ? q.no : q.num} · ${topics[q.topic]?.name ?? 'Topic pending'}`;
  const route = official ? 'practice?retry='+id : 'archived/'+id+'?subject='+q.subject+'&retry=1';
  return {title,route:route+(scheduled ? '&review=1' : '')};
}

function dueReviewPage(filters = new URLSearchParams()) {
  const now = Date.now();
  const requestedTopic = filters.get('topic');
  const topic = Object.hasOwn(topics,requestedTopic) ? requestedTopic : null;
  const entries = Object.entries(state.dueReviews).flatMap(([id,item]) => {
    if (topic && studyQuestions.get(id)?.q.topic !== topic) return [];
    const question = reviewQuestion(id,true);
    return question ? [{...question,...item}] : [];
  }).sort((a,b)=>a.dueAt-b.dueAt);
  const due = entries.filter(item=>item.dueAt<=now);
  const later = entries.filter(item=>item.dueAt>now);
  const rows = (items,ready) => `<ul class="archive-list">${items.map(item=>`<li><h3>${item.title}</h3>
    <p>${item.streak ? `${item.streak} of 3 correct retries without a hint` : escaped(item.reason)}${ready ? '' : ' · '+new Date(item.dueAt).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'})}</p>
    ${ready ? button(item.route,'Retry question',true) : ''}</li>`).join('')}</ul>`;
  return `<h1>Due for review</h1><p>Incorrect, skipped, and hint-assisted questions appear here. A correct retry without a hint schedules another review in 2 days, then 7 days. The third correct retry completes the review.</p>
    ${topics[topic] ? `<p><strong>${topics[topic].name}</strong> · ${button('due','All due reviews',true)}</p>` : ''}
    <section><h2>Due now (${due.length})</h2>${due.length ? rows(due,true) : '<p>No questions are due right now.</p>'}</section>
    ${later.length ? `<section><h2>Upcoming (${later.length})</h2>${rows(later,false)}</section>` : ''}
    <p>${button('review','Review mistakes',true)}</p>`;
}

function reviewPage() {
  const cards = Object.entries(state.mistakes).flatMap(([id,reason]) => {
    const question = reviewQuestion(id);
    return question ? [{...question,reason,corrected:state.attempts[id]?.status === 'Correct'}] : [];
  });
  const group = (title,items,empty) => `<section><h2>${title} (${items.length})</h2>
    ${items.length ? `<ul class="archive-list">${items.map(item => `<li><h3>${item.title}</h3><p>${item.reason}</p>
      ${button(item.route,'Retry question',true)}</li>`).join('')}</ul>` : `<p>${empty}</p>`}</section>`;
  return `<h1>Review mistakes</h1><p>Retry incorrect or skipped questions with the previous answer hidden.</p>
    ${group('To review',cards.filter(item=>!item.corrected),'Incorrect and skipped questions will appear here.')}
    ${group('Corrected',cards.filter(item=>item.corrected),'Questions move here after you solve them correctly.')}`;
}

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); }
  catch {
    storageOK = false;
    document.querySelector('#storage-warning').hidden = false;
  }
}

function questionNote(id,collapsed = false) {
  let note = '';
  let status = '';
  try {
    note = localStorage.getItem(questionNotePrefix + id) ?? '';
    if (note) status = 'Note saved on this browser.';
  } catch {
    status = 'Browser storage is unavailable.';
  }
  return `<details class="question-note"${note && !collapsed ? ' open' : ''}>
    <summary>Personal note</summary>
    <label>What did you miss or want to remember?
      <textarea data-question-note="${escaped(id)}" rows="3" placeholder="E.g. Use the outlet concentration in the CSTR rate law.">
${escaped(note)}</textarea>
    </label>
    <p class="muted" data-note-status role="status">${status}</p>
  </details>`;
}

app.oninput = event => {
  const field = event.target;
  const id = field.dataset?.questionNote;
  if (!id) return;
  const status = field.closest('.question-note').querySelector('[data-note-status]');
  const value = field.value;
  const hasNote = Boolean(value.trim());
  const key = questionNotePrefix + id;
  try {
    if (hasNote) localStorage.setItem(key,value);
    else localStorage.removeItem(key);
    status.textContent = hasNote ? 'Note saved on this browser.' : '';
  } catch {
    status.textContent = 'This change could not be saved. Copy your note before leaving.';
  }
};
app.onchange = saveMistakeTag;

const button = (path,label,secondary = false) => `<a class="button ${secondary ? 'secondary' : ''}" href="#${path}">${label}</a>`;
const link = (url,label) => `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
const extraStudyTopics = new Set(['mo-beds','mo-convey','econ-project','ct-materials']);

function syllabusTopicKeys(subject) {
  return [...new Set(syllabusNotes[subject].flatMap(([,keys]) => keys))]
    .filter(key => !extraStudyTopics.has(key));
}

function subjectTopics(subject) {
  const ordered = new Set(syllabusTopicKeys(subject));
  for (const [id,topic] of Object.entries(topics)) {
    if (topic.subject === subject) ordered.add(id);
  }
  return [...ordered].map(id => [id,topics[id]]);
}
const topicQuestions = id => questions.filter(q => q.topic === id || q.tags.includes(id));
const source = year => yearSources.find(record => record.year === year);
const section = (title,body,css = '') => `<section><h3>${title}</h3><p class="${css}">${body}</p></section>`;

function home() {
  const attempted = Object.values(state.attempts).filter(a => ['Attempted','Correct','Incorrect'].includes(a.status)).length;
  const last = questions.find(q => q.id === state.last);
  const previous = archive.find(q => archiveId(q) === state.last);
  return `<div class="hero"><div class="eyebrow">OFFLINE STUDY DESK</div><h1>GATE Chemical Engineering</h1>
    <p>Study the GATE CH syllabus, Engineering Mathematics, and General Aptitude. Read the supplied historical banks or practise recent questions with official-key grading.</p>
    <div class="actions">${button('subject/math','Study Engineering Mathematics')}
      ${last ? button('practice?year='+last.year+'#q-'+last.id,'Resume practice') : previous ? button('archived/'+archiveId(previous),'Resume practice') : button('archive','Historical question bank')}</div></div>
    <div class="metrics"><div><strong>1990–2026</strong>Indexed exam years and supplements</div><div><strong>${archive.length}</strong>Supplied-source entries</div>
      <div><strong>${attempted}</strong>Unique questions attempted</div></div>
    <h2>Subjects</h2><div class="grid">${Object.entries(notesSubjects).map(([id,name]) => {
      const count = subjectTopics(id).length;
      return `<article><h3>${name}</h3><p class="muted">${count ? count+' available topic'+(count === 1 ? '' : 's') : 'Lessons pending'}</p>
        ${count ? button('subject/'+id,'Open subject',true) : ''}</article>`;
    }).join('')}</div>`;
}

function subject(id) {
  const lessons = subjectTopics(id);
  const syllabusCount = syllabusTopicKeys(id).length;
  const cards = list => `<div class="grid">${list.map(([key,t]) => `<article><h2>${t.name}</h2>
    <p>${topicQuestions(key).length} official-key · ${archive.filter(q=>q.topic===key).length} primary historical</p>
    <div class="actions">${button('lesson/'+key,'Lesson')}${button('topic/'+key,'Topic notes',true)}</div></article>`).join('')}</div>`;
  return `<h1>${subjects[id][0]}</h1><p class="notice">Historical counts use the primary topic for each source entry. Some questions appear in both collections. Related questions can also appear in topic practice.</p>
    <div class="actions">${button('full/'+id,'Full subject notes',true)}${button('short/'+id,'Short subject notes',true)}${button('practice?subject='+id,'Official-key practice',true)}${button('archive?subject='+id,'Historical practice',true)}</div>
    ${cards(lessons.slice(0,syllabusCount))}
    ${lessons.length > syllabusCount ? '<h2>Additional study topics</h2>'+cards(lessons.slice(syllabusCount)) : ''}`;
}

function lesson(id) {
  const t = topics[id];
  return `<div class="reading"><p><a href="#subject/${t.subject}">${subjects[t.subject][0]}</a></p><h1>${t.name}</h1>
    <div class="actions">${button('topic/'+id,'Topic notes',true)}${button('practice?topic='+id,'Official-key practice')}${button('archive?topic='+id,'Historical practice',true)}</div>
    ${t.prerequisites.length ? `<p>Prerequisites: ${t.prerequisites.map(key => `<a href="#lesson/${key}">${topics[key].name}</a>`).join(', ')}</p>` : ''}
    ${section('Intuition',t.intro)}${t.principle === t.formula ? '' : section('Principles and assumptions',t.principle)}${section('Equations',t.formula,'formula')}
    ${section('Symbols and units',t.units)}${section('First example',t.basic)}${section('Exam-style example',t.worked)}
    ${section('Common errors',t.trap)}${t.pattern === t.basic ? '' : section('When to use the method',t.pattern)}</div>`;
}

function expandedTopicNotes(id, guide) {
  const topic = topics[id];
  const summaryHeading = ['ct','ga'].includes(topic.subject) ? 'Key ideas' : 'Key equations';
  const links = (title,items) => items.length ? `<section><h2>${title}</h2>
    <ul>${items.map(([key,reason]) => `<li><a href="#topic/${key}">${topics[key].name}</a>${reason ? '. '+escaped(reason) : ''}</li>`).join('')}</ul></section>` : '';
  return `<div class="reading"><div class="eyebrow">Topic notes</div>
    <p><a href="#subject/${topic.subject}">${subjects[topic.subject][0]}</a></p>
    <h1>${topic.name}</h1><p>${topic.intro}</p>
    ${links('Prerequisites',guide.prerequisites)}
    <section><h2>${summaryHeading}</h2><p class="formula">${topic.formula}</p><p>${topic.units}</p></section>
    <section><h2>How to solve the common question types</h2>
      ${guide.methods.map(([title,method])=>section(escaped(title),escaped(method))).join('')}
    </section>
    <section><h2>Worked examples</h2>
      ${guide.foundationExample ? `<article class="card"><h3>Core example</h3><p>${escaped(guide.foundationExample)}</p></article>` : ''}
      ${guide.examples.map(([title,prompt,steps]) => `<article class="card"><h3>${escaped(title)}</h3>
        <p>${escaped(prompt)}</p><ol>${steps.map(step=>`<li>${escaped(step)}</li>`).join('')}</ol></article>`).join('')}
    </section>
    <section><h2>Common mistakes</h2><p>${escaped(guide.checks)}</p></section>
    ${links('Related topic notes',guide.related ?? [])}
    <div class="actions">${button('archive?topic='+id,'Historical practice')}${button('practice?topic='+id,'Official-key practice',true)}${button('lesson/'+id,'Lesson',true)}</div>
  </div>`;
}

function practiceTopicGuide(id) {
  const topic = topics[id];
  const example = topicPracticeGuides[topic.subject]?.[id];
  if (!example) return creTopicGuides[id];

  const [method,prompt,steps] = example;
  const prerequisites = new Map(topic.prerequisites.map(key => [key,'']));
  for (const [key,reason] of crossSubjectPrerequisites[id] ?? []) prerequisites.set(key,reason);
  const methods = [['Set up the problem',method]];
  if (![topic.intro,topic.formula,method].includes(topic.principle)) {
    methods.push(['Principles and assumptions',topic.principle]);
  }
  if (![topic.basic,topic.intro,topic.principle,method].includes(topic.pattern)) {
    methods.push(['When to use this method',topic.pattern]);
  }
  return {
    prerequisites:[...prerequisites],
    methods,
    foundationExample:topic.worked,
    examples:[['Apply the method',prompt,steps]],
    checks:topic.trap
  };
}

function notes(mode,id) {
  if (mode === 'full') return fullSubjectNotes(id);
  if (mode === 'topic') return expandedTopicNotes(id,practiceTopicGuide(id));
  const selected = subjectTopics(id);
  return `<div class="reading"><div class="eyebrow">Short subject notes</div><h1>${subjects[id][0]}</h1>
    ${id === 'cre' ? `<div class="actions">${creNotebookLink('short','Open handwritten short notes')}</div>` :
      revisionPdfs[id] ? `<div class="actions">${revisionLink(id)}</div>` : ''}
    ${selected.map(([key,t]) => `<article><h2>${t.name}</h2>
      <p class="formula">${t.formula}</p>
      <p><strong>Use for</strong> ${t.pattern}</p><p><strong>Watch for</strong> ${t.trap}</p>
      <div class="actions">${button('lesson/'+key,'Lesson',true)}${button('archive?topic='+key,'Historical practice',true)}${button('practice?topic='+key,'Official-key practice',true)}</div></article>`).join('')}
    ${selected.length ? '' : '<p>Notes pending.</p>'}</div>`;
}

const notesSubjects = Object.fromEntries(
  ['math','process','thermo','fluids','mo','heat','mass','cre','ipc','econ','ct','ga'].map(id=>[id,subjects[id][0]])
);
const syllabusPdf = 'sources/CH_GATE2027_Syllabus.pdf';
const notesPdfs = {
  fluids:'notes/fluid-mechanics-and-mechanical-operations.pdf',
  heat:'notes/heat-transfer.pdf',
  mass:'notes/mass-transfer.pdf',
  cre:'notes/chemical-reaction-engineering.pdf',
  process:'notes/process-calculations.pdf',
  thermo:'notes/thermodynamics.pdf',
  ipc:'notes/instrumentation-and-process-control.pdf',
  math:'notes/engineering-mathematics.pdf',
  mo:'notes/mechanical-operations.pdf',
  econ:'notes/plant-design-and-economics.pdf',
  ct:'notes/chemical-technology.pdf',
  ga:'notes/general-aptitude.pdf'
};

function notebookLink(id) {
  return `<a class="button" href="${notesPdfs[id]}" target="_blank" rel="noopener">Open handwritten PDF</a>`;
}

const creNotebooks = {
  full:'notes/CRE-Handwritten-Full-Notes.pdf',
  short:'notes/CRE-Handwritten-Short-Notes.pdf'
};

function creNotebookLink(mode,label) {
  return `<a class="button" href="${creNotebooks[mode]}" target="_blank" rel="noopener">${label}</a>`;
}

const revisionPdfs = {
  process:'notes/process-calculations-revision.pdf',
  thermo:'notes/thermodynamics-revision.pdf',
  ipc:'notes/instrumentation-and-process-control-revision.pdf',
  math:'notes/engineering-mathematics-revision.pdf',
  mo:'notes/mechanical-operations-revision.pdf',
  econ:'notes/plant-design-and-economics-revision.pdf',
  ct:'notes/chemical-technology-revision.pdf',
  ga:'notes/general-aptitude-revision.pdf'
};
const revisionLink = id => `<a class="button" href="${revisionPdfs[id]}" target="_blank" rel="noopener">Open handwritten short notes</a>`;

function subjectNotebookLinks(id) {
  if (revisionPdfs[id]) return notebookLink(id) + revisionLink(id);
  if (id !== 'cre') return notebookLink(id);
  return `${creNotebookLink('full','Open tutor-ordered full notes')}
    ${creNotebookLink('short','Open handwritten short notes')}
    <a class="button secondary" href="${notesPdfs.cre}" target="_blank" rel="noopener">Open original syllabus-order notebook</a>`;
}

function notesIndex() {
  return `<h1>Full subject notes</h1><p>Handwritten-style PDF notebooks in GATE CH syllabus order, followed by General Aptitude. CRE also has a tutor-ordered edition. ${link(syllabusPdf,'Open the supplied syllabus')}</p>
    <div class="grid">${Object.entries(notesSubjects).map(([id,name]) => `<article><h2>${name}</h2>
      <p>${id === 'cre' ? 'Tutor-ordered full notes and a revision PDF' : syllabusNotes[id].length + ' chapters'}</p><div class="actions">${subjectNotebookLinks(id)}${button('full/'+id,'Browse chapter links',true)}</div></article>`).join('')}</div>`;
}

function fullSubjectNotes(id) {
  const chapters = syllabusNotes[id];
  const covered = new Set(chapters.flatMap(([,keys]) => keys));
  const extra = subjectTopics(id).filter(([key]) => !covered.has(key));
  const chapterLink = index => `#full/${id}#chapter-${index+1}`;
  const detail = (key,t) => `<div class="notes-topic"><h3>${t.name}</h3><p>${t.intro}</p>
    ${t.principle === t.formula ? '' : `<p>${t.principle}</p>`}
    <p class="formula">${t.formula}</p><p>${t.units}</p>
    <p><strong>Worked example</strong> ${t.worked}</p><p><strong>Watch for</strong> ${t.trap}</p>
    <div class="actions">${button('lesson/'+key,'Open lesson',true)}${button('archive?subject='+id+'&topic='+key,'Historical questions',true)}</div></div>`;
  return `<div class="reading"><p><a href="#notes">All full notes</a> · ${link(syllabusPdf,'GATE 2027 syllabus')}</p>
    <h1>${notesSubjects[id]}</h1>
    <div class="actions">${subjectNotebookLinks(id)}</div>
    <div class="card notes-contents"><h2>Contents</h2><ol>${chapters.map(([title],index) => `<li><a href="${chapterLink(index)}">${title}</a></li>`).join('')}</ol>
    ${extra.length ? `<p><a href="#full/${id}#additional-notes">Additional question-bank topics</a></p>` : ''}</div>
    ${chapters.map(([title,keys,body],index) => `<article class="notes-chapter" id="chapter-${index+1}"><h2>${title}</h2><p>${body}</p>
      ${keys.map(key => detail(key,topics[key])).join('')}</article>`).join('')}
    ${extra.length ? `<article class="notes-chapter" id="additional-notes"><h2>Additional question-bank topics</h2>${extra.map(([key,t]) => detail(key,t)).join('')}</article>` : ''}
  </div>`;
}

function papers() {
  return `<h1>Original paper order</h1><p class="notice">Attempt adaptations in the master-paper sequence, with scoring from the official key.</p>
    <div class="grid">${[2026,2025].map(year => {
      const s = source(year);
      const count = questions.filter(q => q.year === year).length;
      return `<article><h2>${year} · Session ${s.session}</h2><p>${count} of 65 questions adapted</p>
        ${button('paper/'+year,count===65?'Open complete paper':'Open partial paper')}
        ${count===65 ? button('quiz?new=1&paper='+year,'Timed exam',true) : ''}<p>${link(s.paper,'Original paper')} · ${link(s.key,'Official key')}</p></article>`;
    }).join('')}</div>`;
}

function select(name,label,options,filters) {
  const selected = filters.get(name);
  return `<label>${label}<select name="${name}"><option value="">All</option>
    ${options.map(([value,title]) => `<option value="${value}" ${String(value) === selected ? 'selected' : ''}>${title}</option>`).join('')}</select></label>`;
}

function topicSelect(filters) {
  const selected = filters.get('topic');
  const subject = filters.get('subject') ?? syllabusGroupById.get(selected)?.subject;
  const syllabus = questionSyllabi.get(subject);
  if (syllabus) {
    const options = syllabus.groups.map(({id, name}) => [id, name]);
    if (topics[selected]?.subject === subject) options.push([selected, topics[selected].name]);
    return select('topic','Topic',options,filters);
  }
  const options = Object.entries(topics)
    .filter(([, topic]) => !subject || topic.subject === subject)
    .map(([id, topic]) => [id, topic.name]);
  return select('topic','Topic',options,filters);
}

function clearMismatchedTopic(filters) {
  const subject = filters.get('subject');
  const topic = filters.get('topic');
  const topicSubject = syllabusGroupById.get(topic)?.subject ?? topics[topic]?.subject;
  if (subject && topic && topicSubject !== subject) filters.delete('topic');
  return filters;
}

function questionSearchField(filters) {
  return `<label>Keyword <input type="search" name="q" value="${escaped(filters.get('q') ?? '')}" placeholder="Search questions"></label>
    <button type="submit">Search</button>`;
}

function questionSearchMatches(q, query) {
  const normalize = value => value.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const text = normalize([q.prompt, topics[q.topic]?.name, q.subject && questionSyllabusGroup(q,q.subject).name].filter(Boolean).join(' '));
  return normalize(query).split(' ').every(word => text.includes(word));
}

function bindQuestionFilters(route) {
  const form = app.querySelector('.filters');
  const apply = () => {
    const params = questionFilterParams(form);
    location.hash = route + (params.size ? '?' + params : '');
  };
  form.onchange = event => { if (event.target.name !== 'q') apply(); };
  form.onsubmit = event => { event.preventDefault(); apply(); };
}

function questionFilterParams(form) {
  const params = new URLSearchParams();
  for (const [name,value] of new FormData(form)) if (value) params.set(name,value);
  return clearMismatchedTopic(params);
}

function grade(q,answer) {
  if (q.type === 'NAT') {
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(answer.trim())) return null;
    const value = Number(answer);
    if (!Number.isFinite(value)) return null;
    return q.key.some(([low,high]) => value >= low && value <= high);
  }
  if (!answer.length) return null;
  return answer.length === q.key.length && q.key.every(letter => answer.includes(letter));
}

function solutionDisclosure(id,body) {
  return `<div class="solution-disclosure">
    <button class="secondary" type="button" data-show-solution aria-expanded="false" aria-controls="solution-${escaped(id)}">Reveal answer and solution</button>
    <div id="solution-${escaped(id)}" hidden><template>${body}</template></div>
  </div>`;
}

app.onclick = event => {
  const button = event.target.closest('[data-show-solution]');
  if (!button) return;
  const panel = button.nextElementSibling;
  const opening = panel.hidden;
  if (opening) {
    const template = panel.querySelector('template');
    if (template) panel.replaceChildren(template.content.cloneNode(true));
  }
  panel.hidden = !opening;
  button.setAttribute('aria-expanded',String(opening));
  button.textContent = opening ? 'Hide answer and solution' : 'Reveal answer and solution';
};

function officialKey(q) {
  return q.type === 'NAT' ? q.key.map(([lo,hi]) => lo === hi ? lo : lo+' to '+hi).join(' or ') : q.key.join(', ');
}

function answerFields(q,choice) {
  return `<fieldset><legend>${q.type === 'MSQ' ? 'Select all applicable options' : 'Your answer'}</legend>
    ${q.type === 'NAT' ? '<input type="text" inputmode="decimal" name="answer" aria-label="Numerical answer" autocomplete="off">' :
      q.options.map((opt,i) => {
        const letter = 'ABCD'[i];
        return `<label><input type="${q.type === 'MSQ' ? 'checkbox' : 'radio'}" name="answer" value="${letter}" ${choice.includes(letter) ? 'checked' : ''}>${letter}. ${opt}</label>`;
      }).join('')}</fieldset>`;
}

function readQuestionAnswer(form,q) {
  const data = new FormData(form);
  return q.type === 'NAT' ? data.get('answer') : data.getAll('answer');
}

function questionCard(q,paper,{retry = false,scheduled = false,syllabusSubject} = {}) {
  const attempt = state.attempts[q.id];
  const emptyAnswer = q.type === 'NAT' ? '' : [];
  const choice = retry ? emptyAnswer : state.drafts[q.id] ?? attempt?.answer ?? emptyAnswer;
  const entry = document.createElement('article');
  entry.className = 'question';
  entry.id = 'q-'+q.id;
  entry.innerHTML = `<div class="eyebrow">${q.year} · Session ${q.session} · Q${q.no} · ${q.type} · ${q.marks} mark${q.marks === 1 ? '' : 's'} · Adaptation</div>
    <h2>${syllabusSubject ? questionSyllabusGroup(q, syllabusSubject).name : topics[q.topic].name}</h2><p>${q.prompt}</p>
    ${q.figure ? `<img class="practice-figure" src="${escaped(q.figure.src)}" alt="${escaped(q.figure.alt)}" loading="lazy">` : ''}
    <button type="button" class="secondary" data-calculator aria-controls="scientific-pad">Calculator</button>
    ${questionNote(q.id,scheduled)}
    ${paper ? '' : `<details data-review-hint><summary>Hint</summary><p>${q.hint}</p></details>`}
    <form>${answerFields(q,choice)}
    <div class="actions"><button>Check answer</button><button class="secondary" type="button" data-action="skip">Skip</button>
    ${manualAttemptButton(q.id)}
    <button class="secondary" type="button" data-action="bookmark" aria-pressed="${Boolean(state.bookmarks[q.id])}">${state.bookmarks[q.id] ? 'Bookmarked' : 'Bookmark'}</button></div>
    <p data-feedback role="status">${retry ? 'Retry in progress' : attempt?.status ?? 'Unattempted'}</p>
    ${scheduled ? '<p data-review-message class="muted"></p>' : ''}</form>
    <div data-reveal></div>
    <div data-mistake-controls></div>
    <p class="muted"><a href="#lesson/${q.topic}">Lesson</a> · ${link(source(q.year).paper+'#page='+q.page,'Original question')}</p>`;
  const form = entry.querySelector('form');
  const review = trackReviewAttempt(q.id,entry.querySelector('[data-review-hint]'),scheduled,retry);
  if (q.type === 'NAT') form.elements.answer.value = choice;
  const answer = () => readQuestionAnswer(form,q);
  const reveal = () => {
    const current = state.attempts[q.id];
    entry.querySelector('[data-reveal]').innerHTML = current ? solutionDisclosure(q.id,`
      <p><strong>Correct answer</strong> ${officialKey(q)}</p>
      <h3>Worked solution</h3><p>${q.solution}</p>
      <p>${link(source(q.year).key,'Official answer key')}</p>`) : '';
    entry.querySelector('[data-mistake-controls]').innerHTML = mistakeTagField(q.id,current?.status);
  };
  const record = (status,response) => {
    const message = recordAttempt(q.id,status,response,review());
    form.querySelector('[data-mark-attempted]').disabled = status !== 'Skipped';
    form.querySelector('[data-mark-attempted]').textContent = status === 'Attempted' ? 'Attempt recorded' : 'Mark attempted';
    entry.querySelector('[data-feedback]').textContent = status;
    if (scheduled) entry.querySelector('[data-review-message]').textContent = message;
    reveal();
    if (paper) updateScore(q.year);
  };
  form.addEventListener('input',() => {state.drafts[q.id] = answer();state.last = q.id;save();});
  form.addEventListener('submit',event => {
    event.preventDefault();
    const response = answer();
    const result = grade(q,response);
    if (result === null) {
      entry.querySelector('[data-feedback]').textContent = 'Enter a valid answer or skip the question.';
      return;
    }
    record(result ? 'Correct' : 'Incorrect',response);
  });
  bindManualAttempt(form, () => record('Attempted',answer()));
  entry.querySelector('[data-action=skip]').onclick = () => record('Skipped',answer());
  entry.querySelector('[data-action=bookmark]').onclick = event => {
    const active = !state.bookmarks[q.id];
    state.bookmarks[q.id] = active;
    event.target.textContent = active ? 'Bookmarked' : 'Bookmark';
    event.target.setAttribute('aria-pressed',active);
    save();
  };
  if (!retry) reveal();
  return entry;
}

function updateScore(year) {
  const set = questions.filter(q => q.year === year);
  const total = set.reduce((sum,q) => {
    const status = state.attempts[q.id]?.status;
    if (status === 'Correct') return sum + q.marks;
    return status === 'Incorrect' && q.type === 'MCQ' ? sum - q.marks/3 : sum;
  },0);
  document.querySelector('#paper-score').textContent = `Score for available items: ${Number(total.toFixed(2))} / ${set.reduce((sum,q) => sum+q.marks,0)}`;
}

function practice(filters,paperYear) {
  const retry = questions.find(q => q.id === filters.get('retry'));
  if (retry) {
    const scheduled = filters.get('review') === '1';
    app.insertAdjacentHTML('beforeend', `<h1>Retry question</h1><p>${scheduled ? button('due','Back to Due for review',true) : button('review','Back to Review mistakes',true)}</p>`);
    app.append(questionCard(retry,false,{retry:true,scheduled}));
    return;
  }
  const paper = Boolean(paperYear);
  const subject = filters.get('subject');
  const topic = filters.get('topic');
  const status = filters.get('status');
  const syllabusSubject = !paper && questionSyllabi.has(subject) ? subject : undefined;
  const set = questions.filter(q => {
    if (paper) return q.year === paperYear;
    return matchesQuestionTopic(q, topic) &&
      (!filters.get('q') || questionSearchMatches(q, filters.get('q'))) &&
      (!subject || questionInSubject(q, subject)) &&
      (!filters.get('year') || q.year === Number(filters.get('year'))) &&
      (!filters.get('type') || q.type === filters.get('type')) &&
      (!status || (status === 'Bookmarked' ? state.bookmarks[q.id] : status === (state.attempts[q.id]?.status ?? 'Unattempted')));
  }).sort((a,b) => {
    const groupOrder = syllabusSubject ? compareSyllabusQuestions(a,b,syllabusSubject) : 0;
    return groupOrder || b.year-a.year || a.no-b.no;
  });
  app.insertAdjacentHTML('beforeend',paper ?
    `<h1>${paperYear} CH</h1><p class="notice">${set.length} of 65 questions in master-paper order. MCQ errors lose one-third of the item’s marks. MSQ and NAT errors score zero.</p><p id="paper-score" role="status"></p>` :
    `<h1>Question practice</h1><p class="muted">Check your answer to see whether it is correct. You can reveal the answer and solution separately.</p>
    <form class="filters">
      ${select('subject','Subject',Object.entries(subjects).map(([id,[name]]) => [id,name]),filters)}
      ${topicSelect(filters)}
      ${questionSearchField(filters)}
      ${select('year','Year',[[2026,2026],[2025,2025]],filters)}
      ${select('type','Format',['MCQ','MSQ','NAT'].map(x => [x,x]),filters)}
      ${select('status','Status',['Unattempted','Attempted','Correct','Incorrect','Skipped','Bookmarked'].map(x => [x,x]),filters)}
    </form><p>${set.length} matching question${set.length === 1 ? '' : 's'}</p>`);
  if (paper) updateScore(paperYear);
  else {
    bindQuestionFilters('practice');
    const historical = new URLSearchParams();
    for (const key of ['subject','topic','q']) {
      const value = filters.get(key);
      if (value) historical.set(key,value);
    }
    const count = archiveResults(historical).length;
    if (historical.size && count) app.insertAdjacentHTML('beforeend',
      `<p>${button('archive?'+historical,`Browse ${count} matching Historical Bank entries`,true)}</p>`);
    if (!set.length) app.insertAdjacentHTML('beforeend','<p>Try clearing a filter, browsing the Historical Bank, or opening the <a href="#dashboard#coverage-drills">worked syllabus drills</a>.</p>');
  }
  set.forEach(q => app.append(questionCard(q,paper,{syllabusSubject})));
}

function render() {
  leaveQuizView();
  const [route,anchor] = location.hash.slice(1).split('#');
  const [path,query] = route.split('?');
  const [page,id] = path.split('/');
  const filters = clearMismatchedTopic(new URLSearchParams(query));
  const menu = (filters.get('review') === '1' && (page === 'practice' || page === 'archived')) ? 'due' :
    ({notes:'notes',full:'notes',practice:'practice',quiz:'quiz',backup:'backup',review:'review',due:'due',dashboard:'dashboard',archive:'archive',archived:'archive',paper:'papers',papers:'papers',coverage:'coverage'}[page] ?? 'home');
  document.querySelectorAll('nav a').forEach(a => {
    if (a.hash === '#'+menu) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  app.innerHTML = `<p id="storage-warning" class="notice" role="status" ${storageOK ? 'hidden' : ''}>Browser storage is unavailable. Progress may be lost when this page closes.</p>`;
  if (page === 'practice') practice(filters);
  else if (page === 'quiz') quizView(filters);
  else if (page === 'backup') backupView();
  else if (page === 'archive') archiveView(filters);
  else if (page === 'archived' && archive.some(q=>archiveId(q)===id)) archived(archive.find(q=>archiveId(q)===id),query === undefined ? undefined : filters);
  else if (page === 'paper' && [2025,2026].includes(Number(id))) practice(new URLSearchParams(),Number(id));
  else {
    let html;
    if (page === 'lesson' && Object.hasOwn(topics,id)) html = lesson(id);
    else if (page === 'subject' && Object.hasOwn(subjects,id)) html = subject(id);
    else if (page === 'topic' && Object.hasOwn(topics,id)) html = notes(page,id);
    else if (['full','short'].includes(page) && Object.hasOwn(subjects,id)) html = notes(page,id);
    else if (page === 'coverage') html = fullCoverage();
    else if (page === 'notes') html = notesIndex();
    else if (page === 'review') html = reviewPage();
    else if (page === 'due') html = dueReviewPage(filters);
    else if (page === 'dashboard') html = dashboardPage() + studyTools(filters);
    else if (page === 'papers') html = papers();
    else html = home();
    app.insertAdjacentHTML('beforeend',html);
  }
  const target = anchor && document.getElementById(anchor);
  if (target) target.scrollIntoView();
  else window.scrollTo(0,0);
}

window.addEventListener('hashchange',render);
window.addEventListener('pagehide',leaveQuizView);
window.addEventListener('pageshow',event=> {
  if (event.persisted && /^#quiz(?:\?|$)/.test(location.hash)) render();
});
window.addEventListener('visibilitychange',()=>{
  if (quizInterval === null) return;
  if (!document.hidden) {
    quizShownAt = Date.now();
    return;
  }
  checkpointQuiz();
  quizShownAt = null;
  save();
});
render();
