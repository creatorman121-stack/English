const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const baseVocab = [
  ['ability','kakayahan','abilidad','a-BIL-i-ty','Your ability improves with daily practice.'],
  ['accept','tanggapin','dawaton','ak-SEPT','Please accept the updated file.'],
  ['accurate','tumpak','sakto','AK-yuh-rit','The report must be accurate.'],
  ['address','tirahan / tugunan','adres / tubagon','a-DRESS','We need to address the customer concern.'],
  ['advise','payuhan','tambagan','ad-VIZE','Please advise me about the next step.'],
  ['agree','sumang-ayon','uyon','a-GREE','I agree with your suggestion.'],
  ['amount','halaga','kantidad','a-MOUNT','Please confirm the total amount.'],
  ['appointment','tipanan','appointment','a-POINT-ment','I have an appointment at 3 PM.'],
  ['approve','aprubahan','aprobahan','a-PROOV','My manager will approve the request.'],
  ['arrange','ayusin','hikayon','a-RANGE','Can you arrange the meeting?'],
  ['assist','tumulong','motabang','a-SIST','I am happy to assist you.'],
  ['available','magagamit / bakante','available','a-VAIL-a-ble','I am available after lunch.'],
  ['benefit','benepisyo','benepisyo','BEN-e-fit','This training is a big benefit.'],
  ['brief','maikli','mubo','BREEF','Please send a brief update.'],
  ['budget','badyet','budget','BUD-jet','We need to check the budget.'],
  ['cancel','kanselahin','kanselahon','KAN-sel','Please cancel my old booking.'],
  ['clarify','linawin','klarohon','KLA-ri-fy','Can you clarify the instruction?'],
  ['client','kliyente','kliyente','KLY-ent','The client requested a revision.'],
  ['concern','alalahanin','kabalaka','kon-SERN','I understand your concern.'],
  ['confirm','kumpirmahin','kompirmahon','kon-FIRM','Please confirm your email address.'],
  ['deadline','takdang oras','deadline','DED-line','The deadline is Friday.'],
  ['delay','pagkaantala','kalangan','dee-LAY','There is a short delay.'],
  ['deliver','ihatid / isumite','ihatod','di-LIV-er','We will deliver the project today.'],
  ['details','mga detalye','mga detalye','DEE-tails','Please send the complete details.'],
  ['document','dokumento','dokumento','DOK-yu-ment','Attach the document to the email.'],
  ['efficient','mahusay','episyente','e-FI-shent','This process is more efficient.'],
  ['employee','empleyado','empleyado','em-PLOY-ee','Each employee needs training.'],
  ['estimate','tantiyahin','banabana','ES-ti-mate','Can you give an estimate?'],
  ['feedback','puna / suhestiyon','feedback','FEED-bak','Thank you for your feedback.'],
  ['follow up','mag-follow up','follow up','FOL-low up','I will follow up tomorrow.'],
  ['improve','pagbutihin','pauswagon','im-PROOV','I want to improve my speaking.'],
  ['important','mahalaga','importante','im-POR-tant','This message is important.'],
  ['issue','isyu / problema','isyu','ISH-oo','We are checking the issue.'],
  ['meeting','pulong','miting','MEE-ting','The meeting starts at ten.'],
  ['payment','bayad','bayad','PAY-ment','The payment was received.'],
  ['polite','magalang','matinahuron','po-LITE','Use a polite tone in emails.'],
  ['priority','prayoridad','prayoridad','pry-OR-i-ty','This task is our priority.'],
  ['process','proseso','proseso','PRO-ses','Please follow the process.'],
  ['request','kahilingan','hangyo','re-KWEST','I received your request.'],
  ['resolve','lutasin','sulbaron','re-ZOLV','We will resolve this today.'],
  ['schedule','iskedyul','eskedyul','SKE-jool','Let us update the schedule.'],
  ['status','kalagayan','kahimtang','STA-tus','What is the status of the task?'],
  ['support','suporta','suporta','su-PORT','Our team can support you.'],
  ['urgent','kagyat','dinalian','UR-jent','This is an urgent request.'],
  ['verify','beripikahin','i-verify','VER-i-fy','Let me verify the information.']
];
const categories = ['work','daily','service','email','meeting','freelance'];
const vocab = [];
for (let i = 0; i < 240; i++) {
  const item = baseVocab[i % baseVocab.length];
  const cycle = Math.floor(i / baseVocab.length);
  const label = cycle === 0 ? item[0] : `${item[0]} ${cycle + 1}`;
  const example = cycle === 0 ? item[4] : item[4].replace('.', ` during ${categories[cycle % categories.length]} practice.`);
  vocab.push([label, item[1], item[2], item[3], example]);
}

const pronunciation = [
  {title:'V vs B', note:'Keep the top teeth on the lower lip for /v/. Do not close both lips like /b/.', pairs:['vine / bine','very / berry','vote / boat','save / sabe'], sentence:'The very busy vendor verified the invoice.'},
  {title:'F vs P', note:'Use teeth and lip for /f/. Use both lips with a small burst for /p/.', pairs:['fan / pan','file / pile','fast / past','coffee / copy'], sentence:'Please file the final form before five.'},
  {title:'TH sound', note:'Place the tongue lightly between the teeth. Voice it in “this”; keep it soft in “think.”', pairs:['think / sink','three / tree','this / dis','bath / bass'], sentence:'I think this is the third request.'},
  {title:'S vs SH', note:'Smile slightly for /s/. Round the lips gently for /sh/.', pairs:['see / she','sip / ship','sell / shell','same / shame'], sentence:'She said the shipment is safe.'},
  {title:'Long vs short vowels', note:'Hold long vowels longer. Short vowels should be quick and relaxed.', pairs:['ship / sheep','bit / beat','full / fool','live / leave'], sentence:'Please leave the file in the shared folder.'},
  {title:'Word stress', note:'Stress makes English easier to understand. Make the stressed syllable louder and longer.', pairs:['im-POR-tant','a-VAIL-a-ble','con-FIRM','re-SOLVE'], sentence:'Please confirm the important available schedule.'}
];

const grammarFixes = [
  ['Missing subject','Is already done.','It is already done.','Subject + verb + complement'],
  ['Tense mixing','Yesterday I send the file.','Yesterday I sent the file.','Past time → past verb'],
  ['He / she confusion','My manager said he will call. (manager is Maria)','My manager said she will call.','Pronoun must match the person'],
  ['Countable noun','I need many information.','I need a lot of information.','Information is uncountable'],
  ['Article use','I have meeting later.','I have a meeting later.','A/an + singular countable noun'],
  ['Word order','I will tomorrow send the report.','I will send the report tomorrow.','Subject + verb + object + time'],
  ['Polite request','Send me update.','Could you send me an update?','Could you + base verb'],
  ['Subject-verb agreement','She work from home.','She works from home.','He/she/it + verb-s'],
  ['Preposition','I am interested with the role.','I am interested in the role.','Interested in'],
  ['Question form','You can help me?','Can you help me?','Auxiliary + subject + verb']
];

const dialogueTopics = ['greeting','phone','problem'];
const dialogueTemplates = [
  ['greeting','Morning check-in','A: Good morning. How are you today?\nB: I am doing well, thank you. I am preparing the report.\nA: Great. Please message me if you need help.'],
  ['greeting','First day introduction','A: Hi, I am Carlo from support.\nB: Nice to meet you, Carlo. I am Ana from operations.\nA: Nice to meet you too. I am excited to work with the team.'],
  ['phone','Opening a call','A: Thank you for calling. This is Mae. How may I help you?\nB: Hi Mae, I need help with my account.\nA: Sure. May I have your registered email address?'],
  ['phone','Putting someone on hold','A: May I place you on a brief hold while I check that?\nB: Sure.\nA: Thank you for your patience. I will be back shortly.'],
  ['problem','Describing a problem','A: Can you describe the issue?\nB: The file opens, but the numbers are missing.\nA: Thank you. I will check the latest version.'],
  ['problem','Clarifying instructions','A: I want to make sure I understood correctly.\nB: Sure. What do you need to clarify?\nA: Should I send the final file today or tomorrow morning?']
];
const dialogues = Array.from({length: 30}, (_, i) => {
  const base = dialogueTemplates[i % dialogueTemplates.length];
  return {category: base[0], title: `${base[1]} ${Math.floor(i / dialogueTemplates.length) + 1}`, body: base[2]};
});

const professional = {
  updates: Array.from({length: 30}, (_, i) => ({title:`Update template ${i+1}`, body:`Hi team, quick update: I have completed step ${i%5+1}. I am now working on the next part. I will send another update before the end of the day.`})),
  customer: Array.from({length: 40}, (_, i) => ({title:`Customer service scenario ${i+1}`, body:`I understand your concern. Thank you for your patience. Let me check the account details and see what I can do to resolve this for you.`})),
  emails: Array.from({length: 30}, (_, i) => ({title:`Email request ${i+1}`, body:`Subject: Request for Confirmation\n\nHi [Name],\n\nCould you please confirm the details for item ${i+1}? I want to make sure I complete this correctly.\n\nThank you,\n[Your Name]`})),
  interviews: Array.from({length: 25}, (_, i) => ({title:`STAR answer ${i+1}`, body:`Situation: In my previous task, we had a tight deadline.\nTask: I needed to organize the files and update the client.\nAction: I created a checklist and sent clear updates.\nResult: We finished on time and reduced confusion.`})),
  clients: Array.from({length: 30}, (_, i) => ({title:`Client dialogue ${i+1}`, body:`Client: Can you finish this today?\nFreelancer: I can complete the first version today. To keep the quality high, may I send the final revision tomorrow morning?`}))
};

const thinkingPrompts = Array.from({length: 30}, (_, i) => `Narrate your actions for two minutes: explain what you are doing now, what you will do next, and why it matters. Topic ${i+1}: ${['morning routine','work setup','answering a client','preparing food','checking messages','planning a task'][i%6]}.`);
const shadowScripts = Array.from({length: 60}, (_, i) => `Script ${i+1}: Good morning. I am checking the details now. I will confirm the update after I review the file. Thank you for your patience. Task: Listen, write what you hear, then read aloud 3 times.`);
const worksheets = Array.from({length: 40}, (_, i) => {
  const items = [
    ['Yesterday I send the report.','Yesterday I sent the report.'],
    ['She work from home today.','She works from home today.'],
    ['Can you give me many information?','Can you give me a lot of information?'],
    ['I have meeting at 2 PM.','I have a meeting at 2 PM.'],
    ['Please explain me the issue.','Please explain the issue to me.']
  ];
  const item = items[i % items.length];
  return {question:`Correct this sentence: “${item[0]}”`, answer:item[1]};
});
let currentWorksheet = null;

function renderVocabulary(list = vocab) {
  const tbody = $('#vocabTable tbody');
  tbody.innerHTML = list.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('');
}
function renderPronunciation() {
  $('#pronunciationCards').innerHTML = pronunciation.map(item => `<article class="card"><h3>${item.title}</h3><p>${item.note}</p><ul class="pair-list">${item.pairs.map(pair => `<li>${pair}</li>`).join('')}</ul><p><strong>Sentence:</strong> ${item.sentence}</p></article>`).join('');
}
function renderGrammar() {
  $('#grammarTable tbody').innerHTML = grammarFixes.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('');
}
function renderDialogues(filter = 'all') {
  const filtered = filter === 'all' ? dialogues : dialogues.filter(d => d.category === filter);
  $('#dialogueCards').innerHTML = filtered.map(d => `<article class="card"><p class="eyebrow">${d.category}</p><h3>${d.title}</h3><div class="dialogue">${d.body}</div></article>`).join('');
}
function renderProfessional(tab = 'updates') {
  $('#tabPanel').innerHTML = professional[tab].map(item => `<article class="card"><h3>${item.title}</h3><div class="dialogue">${item.body}</div></article>`).join('');
}
function renderPlan() {
  const plan = $('#planGrid');
  plan.innerHTML = Array.from({length: 60}, (_, i) => {
    const day = i + 1;
    const done = localStorage.getItem(`day-${day}`) === 'done';
    const focus = ['Vocabulary chunks','Pronunciation drill','Work dialogue','Email writing','Shadowing script','Worksheet correction'][i % 6];
    return `<article class="day-card ${done ? 'done' : ''}"><div><h3>Day ${day}</h3><p>${focus}</p><p>10m vocab · 5m shadowing · 5m dialogue · 1m recording</p></div><button data-day="${day}" type="button">${done ? 'Done' : 'Mark'}</button></article>`;
  }).join('');
}
function updateProgress() {
  const possible = 67;
  let done = 0;
  for (let i=1; i<=60; i++) if (localStorage.getItem(`day-${i}`) === 'done') done++;
  ['foundation-1','foundation-2','foundation-3','speaking-skill','grammar-skill','writing-skill','work-skill'].forEach(k => { if(localStorage.getItem(k)==='done') done++; });
  const pct = Math.round((done / possible) * 100);
  $('#progressText').textContent = `${pct}%`;
  $('#progressFill').style.width = `${pct}%`;
  $$('.check-card').forEach(card => {
    const key = card.dataset.progress;
    const btn = card.querySelector('button');
    const isDone = localStorage.getItem(key) === 'done';
    btn.classList.toggle('done', isDone);
    btn.textContent = isDone ? 'Done' : 'Mark done';
  });
}
function randomFrom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

$('.nav-toggle').addEventListener('click', () => {
  const menu = $('#navMenu');
  const open = menu.classList.toggle('open');
  $('.nav-toggle').setAttribute('aria-expanded', String(open));
});
$('#vocabSearch').addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase().trim();
  renderVocabulary(vocab.filter(row => row.join(' ').toLowerCase().includes(q)));
});
$$('.chip').forEach(btn => btn.addEventListener('click', () => {
  $$('.chip').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderDialogues(btn.dataset.filter);
}));
$$('.tab').forEach(btn => btn.addEventListener('click', () => {
  $$('.tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProfessional(btn.dataset.tab);
}));
$('#newPrompt').addEventListener('click', () => $('#thinkingPrompt').textContent = randomFrom(thinkingPrompts));
$('#newScript').addEventListener('click', () => $('#shadowScript').textContent = randomFrom(shadowScripts));
$('#newWorksheet').addEventListener('click', () => {
  currentWorksheet = randomFrom(worksheets);
  $('#worksheetQuestion').textContent = currentWorksheet.question;
  $('#worksheetAnswer').value = '';
  $('#worksheetFeedback').textContent = '';
  $('#worksheetFeedback').className = 'feedback';
});
$('#checkWorksheet').addEventListener('click', () => {
  if (!currentWorksheet) { $('#newWorksheet').click(); return; }
  const answer = $('#worksheetAnswer').value.trim().replace(/[.?!]$/,'').toLowerCase();
  const correct = currentWorksheet.answer.replace(/[.?!]$/,'').toLowerCase();
  const feedback = $('#worksheetFeedback');
  if (answer === correct) {
    feedback.textContent = 'Correct. Clear and natural.';
    feedback.className = 'feedback good';
  } else {
    feedback.textContent = `Try again. Suggested answer: ${currentWorksheet.answer}`;
    feedback.className = 'feedback bad';
  }
});
$('#planGrid').addEventListener('click', (e) => {
  if (!e.target.matches('button[data-day]')) return;
  const key = `day-${e.target.dataset.day}`;
  localStorage.setItem(key, localStorage.getItem(key) === 'done' ? '' : 'done');
  renderPlan(); updateProgress();
});
$$('.mark-done').forEach(btn => btn.addEventListener('click', () => {
  const key = btn.closest('.check-card').dataset.progress;
  localStorage.setItem(key, localStorage.getItem(key) === 'done' ? '' : 'done');
  updateProgress();
}));
$('#resetProgress').addEventListener('click', () => {
  if (!confirm('Reset all saved progress on this browser?')) return;
  for (let i=1; i<=60; i++) localStorage.removeItem(`day-${i}`);
  ['foundation-1','foundation-2','foundation-3','speaking-skill','grammar-skill','writing-skill','work-skill'].forEach(k => localStorage.removeItem(k));
  renderPlan(); updateProgress();
});

renderVocabulary();
renderPronunciation();
renderGrammar();
renderDialogues();
renderProfessional();
renderPlan();
updateProgress();
$('#newWorksheet').click();

// -----------------------------
// Proficiency upgrade features
// -----------------------------
const proficiencyLevels = {
  A1: {
    title: 'A1 · Beginner',
    description: 'You can use simple phrases and answer basic personal questions. Your goal is survival English with clear sentence patterns.',
    targets: ['Introduce yourself clearly', 'Use basic present and past sentences', 'Ask simple questions', 'Write short messages with a clear purpose']
  },
  A2: {
    title: 'A2 · Elementary',
    description: 'You can handle simple daily and work tasks. Your goal is to connect ideas and reduce common grammar mistakes.',
    targets: ['Explain routine tasks', 'Use polite requests', 'Describe simple problems', 'Write short work updates']
  },
  B1: {
    title: 'B1 · Intermediate',
    description: 'You can handle common work and daily topics, but need more accuracy, speed, and confidence.',
    targets: ['Speak for 1–2 minutes on familiar topics', 'Use past, present, and future consistently', 'Write clear emails and updates', 'Clarify, agree, disagree, and ask follow-up questions']
  },
  B2: {
    title: 'B2 · Upper intermediate',
    description: 'You can communicate independently at work. Your goal is smoother fluency, stronger vocabulary, and more organized writing.',
    targets: ['Explain opinions with reasons', 'Handle client concerns confidently', 'Write structured paragraphs and professional emails', 'Self-correct grammar while speaking']
  },
  C1: {
    title: 'C1 · Advanced',
    description: 'You can communicate flexibly and professionally. Your goal is precision, nuance, and leadership-level communication.',
    targets: ['Speak naturally in complex discussions', 'Write persuasive and concise messages', 'Adapt tone to audience', 'Summarize, negotiate, and present ideas clearly']
  }
};

const skillCards = [
  {key:'speaking-skill', title:'Speaking fluency', text:'Speak in complete chunks, reduce pauses, and record one short answer daily.'},
  {key:'grammar-skill', title:'Grammar accuracy', text:'Fix high-impact errors: tense, subject-verb agreement, articles, pronouns, and word order.'},
  {key:'writing-skill', title:'Writing clarity', text:'Write short, organized messages with a clear subject, purpose, details, and next step.'},
  {key:'work-skill', title:'Professional communication', text:'Use polite scripts for updates, requests, calls, interviews, meetings, and client messages.'}
];

const selfCheckStatements = [
  {level:'A1', text:'I can introduce myself and say basic information about my day.'},
  {level:'A1', text:'I can ask and answer simple questions using short sentences.'},
  {level:'A2', text:'I can explain a simple work task or daily routine.'},
  {level:'A2', text:'I can write a short message asking for help or confirmation.'},
  {level:'B1', text:'I can give a 1-minute update about progress, problems, and next steps.'},
  {level:'B1', text:'I can write a clear email with greeting, purpose, details, and closing.'},
  {level:'B2', text:'I can explain an opinion, compare options, and support my answer with reasons.'},
  {level:'B2', text:'I can handle client clarification, deadlines, and revisions professionally.'},
  {level:'C1', text:'I can summarize complex information and adjust my tone for different audiences.'},
  {level:'C1', text:'I can speak or write with precision even when the topic is unfamiliar.'}
];

const speakingPrompts = [
  {title:'Work update drill', text:'Give a 60-second update about a task you finished, one problem you found, and your next step.'},
  {title:'Customer concern drill', text:'Explain how you would respond to a customer who is upset about a delay. Use empathy, action, and next step.'},
  {title:'Interview confidence drill', text:'Answer: Tell me about yourself. Include your background, strengths, and the kind of work you want to do.'},
  {title:'Client clarification drill', text:'Ask a client three polite questions to clarify deadline, scope, and preferred output.'},
  {title:'Problem-solving drill', text:'Describe a problem, explain the cause, and suggest two possible solutions.'},
  {title:'Small talk drill', text:'Start a friendly conversation with a coworker about the weekend, work, or a simple shared topic.'},
  {title:'Meeting contribution drill', text:'Agree with an idea, add one reason, then suggest a practical next step.'},
  {title:'Freelance boundary drill', text:'Tell a client politely that you can do the revision, but you need more time or more details.'}
];
let activeSpeakingPrompt = speakingPrompts[0];
let timerInterval = null;
let remainingSeconds = 60;

const grammarQuestions = [
  {q:'Choose the best correction: “Yesterday I send the report.”', options:['Yesterday I sent the report.','Yesterday I sending the report.','Yesterday I will send the report.'], answer:0, explain:'Use past tense after a finished past time like yesterday.'},
  {q:'Choose the best correction: “Can you give me many information?”', options:['Can you give me many informations?','Can you give me a lot of information?','Can you give me an information?'], answer:1, explain:'Information is uncountable, so use “a lot of information.”'},
  {q:'Choose the best correction: “She work from home.”', options:['She works from home.','She working from home.','She work at home yesterday.'], answer:0, explain:'Use verb + s with he, she, or it in the simple present.'},
  {q:'Choose the best correction: “I am agree with you.”', options:['I agree with you.','I am agreed with you.','I am agreeing you.'], answer:0, explain:'Agree is usually used as a verb: “I agree.”'},
  {q:'Choose the best correction: “Please explain me the issue.”', options:['Please explain me about the issue.','Please explain the issue to me.','Please explain to me the issue about.'], answer:1, explain:'Use “explain something to someone.”'},
  {q:'Choose the best correction: “I will tomorrow send the file.”', options:['I will send the file tomorrow.','Tomorrow I will the file send.','I tomorrow will sending the file.'], answer:0, explain:'A natural basic order is Subject + verb + object + time.'}
];
let currentGrammarQuestion = null;

const writingTemplates = {
  blank: '',
  emailRequest: 'Subject: Request for Confirmation\n\nHi [Name],\n\nCould you please confirm [specific detail]? I want to make sure I complete this correctly.\n\nThank you,\n[Your Name]',
  workUpdate: 'Hi team,\n\nQuick update: I have completed [task]. I am currently working on [next task]. One issue is [problem], and my next step is [solution].\n\nI will send another update by [time].',
  clientClarification: 'Hi [Client Name],\n\nThank you for the details. I want to make sure I understand the request correctly. Could you please confirm [question 1], [question 2], and [question 3]?\n\nOnce confirmed, I can proceed with the next step.\n\nBest,\n[Your Name]',
  starAnswer: 'Situation: [Describe the situation.]\nTask: [Explain your responsibility.]\nAction: [Explain what you did.]\nResult: [Share the result and what you learned.]'
};

function safeText(value) {
  return String(value || '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[ch]));
}
function getJson(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function setJson(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function todayStamp() { return new Date().toLocaleString([], {year:'numeric', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit'}); }

function renderLevel(level = $('#levelSelect')?.value || 'B1') {
  const data = proficiencyLevels[level] || proficiencyLevels.B1;
  $('#levelTitle').textContent = data.title;
  $('#levelDescription').textContent = data.description;
  $('#levelTargets').innerHTML = data.targets.map(target => `<li>${safeText(target)}</li>`).join('');
}

function renderSkillCards() {
  const host = $('#skillCards');
  if (!host) return;
  host.innerHTML = skillCards.map(skill => {
    const done = localStorage.getItem(skill.key) === 'done';
    return `<article class="card check-card" data-progress="${skill.key}">
      <h3>${safeText(skill.title)}</h3>
      <p>${safeText(skill.text)}</p>
      <button class="mark-done ${done ? 'done' : ''}" type="button">${done ? 'Done' : 'Mark focus'}</button>
    </article>`;
  }).join('');
  $$('#skillCards .mark-done').forEach(btn => btn.addEventListener('click', () => {
    const key = btn.closest('.check-card').dataset.progress;
    localStorage.setItem(key, localStorage.getItem(key) === 'done' ? '' : 'done');
    renderSkillCards();
    updateProgress();
    renderPortfolioStats();
  }));
}

function renderSelfCheck() {
  const host = $('#selfCheckList');
  if (!host) return;
  host.innerHTML = selfCheckStatements.map((item, index) => `<label><input type="checkbox" data-index="${index}"> <span>${safeText(item.text)}</span></label>`).join('');
  host.addEventListener('change', updateSelfCheckResult);
  updateSelfCheckResult();
}

function updateSelfCheckResult() {
  const checked = $$('#selfCheckList input:checked').map(input => selfCheckStatements[Number(input.dataset.index)]);
  const score = checked.length;
  let estimate = 'A1';
  if (score >= 8) estimate = 'C1';
  else if (score >= 6) estimate = 'B2';
  else if (score >= 4) estimate = 'B1';
  else if (score >= 2) estimate = 'A2';
  const result = $('#selfCheckResult');
  if (!result) return;
  result.textContent = score ? `Estimated practice level: ${estimate}. Use this as a guide, then train the next level skills.` : 'Tick the statements that feel true for you.';
}

function renderGrammarQuestion() {
  currentGrammarQuestion = randomFrom(grammarQuestions);
  $('#grammarQuestion').textContent = currentGrammarQuestion.q;
  $('#grammarHint').textContent = 'Choose the clearest and most natural correction.';
  $('#grammarFeedback').textContent = '';
  $('#grammarFeedback').className = 'feedback';
  $('#grammarOptions').innerHTML = currentGrammarQuestion.options.map((option, index) => `<button type="button" data-index="${index}">${safeText(option)}</button>`).join('');
}

function chooseGrammarOption(index) {
  if (!currentGrammarQuestion) return;
  $$('#grammarOptions button').forEach(button => {
    button.classList.toggle('correct', Number(button.dataset.index) === currentGrammarQuestion.answer);
    button.classList.toggle('wrong', Number(button.dataset.index) === index && index !== currentGrammarQuestion.answer);
  });
  const good = index === currentGrammarQuestion.answer;
  const feedback = $('#grammarFeedback');
  feedback.textContent = good ? `Correct. ${currentGrammarQuestion.explain}` : `Not yet. ${currentGrammarQuestion.explain}`;
  feedback.className = `feedback ${good ? 'good' : 'bad'}`;
}

function setSpeakingPrompt(prompt) {
  activeSpeakingPrompt = prompt;
  $('#speakingPromptTitle').textContent = prompt.title;
  $('#speakingPromptText').textContent = prompt.text;
}
function speakText(text) {
  if (!('speechSynthesis' in window)) {
    $('#speechFeedback').textContent = 'Text-to-speech is not supported in this browser.';
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.92;
  window.speechSynthesis.speak(utterance);
}
function updateTimerDisplay() {
  const min = String(Math.floor(remainingSeconds / 60)).padStart(2, '0');
  const sec = String(remainingSeconds % 60).padStart(2, '0');
  $('#timerDisplay').textContent = `${min}:${sec}`;
}
function startSpeakingTimer() {
  clearInterval(timerInterval);
  remainingSeconds = 60;
  updateTimerDisplay();
  $('#speechFeedback').textContent = 'Speak now. Focus on complete sentences and clear pauses.';
  timerInterval = setInterval(() => {
    remainingSeconds -= 1;
    updateTimerDisplay();
    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      $('#speechFeedback').textContent = 'Time is up. Now write one sentence you want to improve.';
    }
  }, 1000);
}
function startSpeechRecognition() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    $('#speechFeedback').textContent = 'Speech-to-text is not supported in this browser. You can still type your answer manually.';
    return;
  }
  const recognition = new Recognition();
  recognition.lang = 'en-US';
  recognition.interimResults = true;
  recognition.continuous = false;
  $('#speechFeedback').textContent = 'Listening... speak your answer clearly.';
  recognition.onresult = (event) => {
    const transcript = Array.from(event.results).map(result => result[0].transcript).join(' ');
    $('#spokenTranscript').value = transcript;
    analyzeWriting();
  };
  recognition.onerror = () => { $('#speechFeedback').textContent = 'Speech recognition stopped or was blocked. You can type your answer manually.'; };
  recognition.onend = () => { if ($('#spokenTranscript').value.trim()) $('#speechFeedback').textContent = 'Transcript captured. Review your sentence for grammar and clarity.'; };
  recognition.start();
}
function renderSpeakingHistory() {
  const entries = getJson('speakingLogs', []);
  const host = $('#speakingHistory');
  if (!host) return;
  host.innerHTML = entries.slice(-5).reverse().map(entry => `<div class="history-item">
    <strong>${safeText(entry.date)} · ${safeText(entry.prompt)}</strong>
    <p>Clarity ${entry.clarity}/5 · Grammar ${entry.grammar}/5 · Confidence ${entry.confidence}/5</p>
    <p>${safeText(entry.note || 'No note added.')}</p>
  </div>`).join('') || '<p class="mini-note">No speaking logs yet.</p>';
}
function saveSpeakingLog() {
  const entries = getJson('speakingLogs', []);
  entries.push({
    date: todayStamp(),
    prompt: activeSpeakingPrompt.title,
    clarity: $('#clarityScore').value,
    grammar: $('#grammarScore').value,
    confidence: $('#confidenceScore').value,
    transcript: $('#spokenTranscript').value.trim(),
    note: $('#speakingNote').value.trim()
  });
  setJson('speakingLogs', entries);
  $('#speakingNote').value = '';
  $('#speechFeedback').textContent = 'Speaking log saved.';
  renderSpeakingHistory();
  renderPortfolioStats();
}

function analyzeWriting() {
  const text = $('#writingInput')?.value || '';
  const words = (text.match(/\b[\w'-]+\b/g) || []).length;
  const sentences = (text.match(/[.!?]+/g) || []).length || (text.trim() ? 1 : 0);
  const avg = sentences ? Math.round(words / sentences) : 0;
  const hasGreeting = /\b(hi|hello|dear|good morning|good afternoon)\b/i.test(text);
  const hasPolite = /\b(please|could you|would you|thank you|thanks)\b/i.test(text);
  const hasNextStep = /\b(next step|will|by|deadline|confirm|send|update|proceed)\b/i.test(text);
  const issues = [
    {test:/\bmany information\b/i, msg:'Use “a lot of information,” not “many information.”'},
    {test:/\bi am agree\b/i, msg:'Use “I agree,” not “I am agree.”'},
    {test:/\bdiscuss about\b/i, msg:'Use “discuss the topic,” not “discuss about the topic.”'},
    {test:/\bcope up\b/i, msg:'Use “cope with,” not “cope up with.”'},
    {test:/\bexplain me\b/i, msg:'Use “explain it to me,” not “explain me.”'},
    {test:/\bcan able\b/i, msg:'Use either “can” or “am able to,” not both.'}
  ].filter(item => item.test.test(text));
  let score = 0;
  if (words >= 20) score += 25;
  if (avg > 0 && avg <= 24) score += 25;
  if (hasPolite) score += 20;
  if (hasNextStep) score += 20;
  if (issues.length === 0 && text.trim()) score += 10;
  $('#writingStats').innerHTML = [
    ['Words', words], ['Sentences', sentences], ['Avg words/sentence', avg], ['Clarity score', `${score}/100`]
  ].map(([label, value]) => `<div class="stat-pill"><strong>${value}</strong><span>${label}</span></div>`).join('');
  const feedbackItems = [
    {pass: words >= 20, msg: words >= 20 ? 'Enough detail for practice.' : 'Add more detail: purpose, context, and next step.'},
    {pass: avg <= 24 || !text.trim(), msg: avg <= 24 ? 'Sentence length is manageable.' : 'Some sentences may be long. Try splitting them.'},
    {pass: hasGreeting || !text.trim(), msg: hasGreeting ? 'Greeting detected.' : 'For emails or chats, add a greeting.'},
    {pass: hasPolite || !text.trim(), msg: hasPolite ? 'Polite tone detected.' : 'Add polite language like “please,” “could you,” or “thank you.”'},
    {pass: hasNextStep || !text.trim(), msg: hasNextStep ? 'Next step or action detected.' : 'Add a clear next step or deadline.'},
    ...issues.map(issue => ({pass:false, msg:issue.msg}))
  ];
  $('#writingFeedback').innerHTML = feedbackItems.map(item => `<div class="item ${item.pass ? 'pass' : 'warn'}">${safeText(item.msg)}</div>`).join('');
}
function renderWritingHistory() {
  const entries = getJson('writingLogs', []);
  const host = $('#writingHistory');
  if (!host) return;
  host.innerHTML = entries.slice(-4).reverse().map(entry => `<div class="history-item">
    <strong>${safeText(entry.date)}</strong>
    <p>${safeText(entry.preview)}</p>
  </div>`).join('') || '<p class="mini-note">No writing logs yet.</p>';
}
function saveWritingLog() {
  const text = $('#writingInput').value.trim();
  if (!text) return;
  const entries = getJson('writingLogs', []);
  entries.push({date: todayStamp(), text, preview: text.slice(0, 140) + (text.length > 140 ? '…' : '')});
  setJson('writingLogs', entries);
  renderWritingHistory();
  renderPortfolioStats();
}

function collectProgress() {
  const daysDone = Array.from({length: 60}, (_, i) => localStorage.getItem(`day-${i+1}`) === 'done').filter(Boolean).length;
  const foundationsDone = ['foundation-1','foundation-2','foundation-3'].filter(key => localStorage.getItem(key) === 'done').length;
  const skillsDone = skillCards.filter(skill => localStorage.getItem(skill.key) === 'done').length;
  const speakingLogs = getJson('speakingLogs', []);
  const writingLogs = getJson('writingLogs', []);
  return {
    savedLevel: localStorage.getItem('savedEnglishLevel') || $('#levelSelect')?.value || 'B1',
    daysDone,
    foundationsDone,
    skillsDone,
    speakingLogs,
    writingLogs,
    exportedAt: new Date().toISOString()
  };
}
function renderPortfolioStats() {
  const host = $('#portfolioStats');
  if (!host) return;
  const data = collectProgress();
  const stats = [
    ['Saved level', data.savedLevel],
    ['60-day plan', `${data.daysDone}/60`],
    ['Speaking logs', data.speakingLogs.length],
    ['Writing logs', data.writingLogs.length]
  ];
  host.innerHTML = stats.map(([label, value]) => `<article class="card"><p class="eyebrow">${safeText(label)}</p><h3>${safeText(value)}</h3></article>`).join('');
}
function exportProgress() {
  const data = collectProgress();
  const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'english-proficiency-progress.json';
  link.click();
  URL.revokeObjectURL(url);
}
function copyProgressSummary() {
  const data = collectProgress();
  const avgSpeaking = data.speakingLogs.length ? Math.round(data.speakingLogs.reduce((sum, item) => sum + Number(item.clarity || 0) + Number(item.grammar || 0) + Number(item.confidence || 0), 0) / (data.speakingLogs.length * 3) * 10) / 10 : 'No score yet';
  const summary = `English proficiency progress\nLevel: ${data.savedLevel}\n60-day plan: ${data.daysDone}/60 days completed\nFoundation lessons: ${data.foundationsDone}/3\nSkill focuses: ${data.skillsDone}/4\nSpeaking logs: ${data.speakingLogs.length}\nAverage speaking self-score: ${avgSpeaking}/5\nWriting logs: ${data.writingLogs.length}`;
  $('#summaryOutput').value = summary;
  navigator.clipboard?.writeText(summary).catch(() => {});
}

// Initialize proficiency upgrade safely.
if ($('#levelSelect')) {
  const savedLevel = localStorage.getItem('savedEnglishLevel');
  if (savedLevel && proficiencyLevels[savedLevel]) $('#levelSelect').value = savedLevel;
  renderLevel($('#levelSelect').value);
  $('#levelSelect').addEventListener('change', e => renderLevel(e.target.value));
  $('#saveLevel').addEventListener('click', () => {
    localStorage.setItem('savedEnglishLevel', $('#levelSelect').value);
    renderPortfolioStats();
  });
  renderSelfCheck();
  renderSkillCards();
}
if ($('#grammarTrainer')) {
  $('#newGrammarQuestion').addEventListener('click', renderGrammarQuestion);
  $('#grammarOptions').addEventListener('click', e => {
    if (e.target.matches('button[data-index]')) chooseGrammarOption(Number(e.target.dataset.index));
  });
  $('#showGrammarAnswer').addEventListener('click', () => {
    if (!currentGrammarQuestion) renderGrammarQuestion();
    chooseGrammarOption(currentGrammarQuestion.answer);
  });
  renderGrammarQuestion();
}
if ($('#speakingLab')) {
  $('#newSpeakingPrompt').addEventListener('click', () => setSpeakingPrompt(randomFrom(speakingPrompts)));
  $('#speakPrompt').addEventListener('click', () => speakText(`${activeSpeakingPrompt.title}. ${activeSpeakingPrompt.text}`));
  $('#startTimer').addEventListener('click', startSpeakingTimer);
  $('#startSpeechRecognition').addEventListener('click', startSpeechRecognition);
  $('#saveSpeakingLog').addEventListener('click', saveSpeakingLog);
  setSpeakingPrompt(activeSpeakingPrompt);
  updateTimerDisplay();
  renderSpeakingHistory();
}
if ($('#writingCoach')) {
  $('#useWritingTemplate').addEventListener('click', () => {
    $('#writingInput').value = writingTemplates[$('#writingTemplate').value] || '';
    analyzeWriting();
  });
  $('#clearWriting').addEventListener('click', () => { $('#writingInput').value = ''; analyzeWriting(); });
  $('#writingInput').addEventListener('input', analyzeWriting);
  $('#saveWriting').addEventListener('click', saveWritingLog);
  analyzeWriting();
  renderWritingHistory();
}
if ($('#portfolio')) {
  $('#exportProgress').addEventListener('click', exportProgress);
  $('#copySummary').addEventListener('click', copyProgressSummary);
  renderPortfolioStats();
}
