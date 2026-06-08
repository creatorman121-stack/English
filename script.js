'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const STORE = {
  accounts: 'ept_v6_accounts',
  current: 'ept_v6_current_user',
  guest: 'guest'
};

const missionSteps = [
  { id: 'review', title: 'Review', time: '3 min', view: 'review', action: 'Study one due phrase before learning anything new.' },
  { id: 'lesson', title: 'Learn', time: '5 min', view: 'lessons', action: 'Read one short lesson with support language notes.' },
  { id: 'quiz', title: 'Quiz', time: '5 min', view: 'quiz', action: 'Answer at least three questions and save your set.' },
  { id: 'speaking', title: 'Speak', time: '5 min', view: 'speaking', action: 'Do one timed answer using the 3-round method.' },
  { id: 'writing', title: 'Write', time: '2 min', view: 'writing', action: 'Write one clear message and check it.' }
];

const startSteps = [
  { id: 'level', title: 'Level', text: 'Estimate your practical English level.' },
  { id: 'goal', title: 'Goal', text: 'Pick the skill you need most.' },
  { id: 'support', title: 'Support', text: 'Choose Tagalog, Bisaya, both, or English only.' },
  { id: 'routine', title: 'Routine', text: 'Follow a simple daily order.' },
  { id: 'save', title: 'Save', text: 'Keep progress in your account portfolio.' }
];

const levelStatements = [
  { level: 'A1', text: 'I can introduce myself and answer very simple questions.' },
  { level: 'A1', text: 'I can understand short basic phrases when people speak slowly.' },
  { level: 'A2', text: 'I can talk about routines, family, work, and simple needs.' },
  { level: 'A2', text: 'I can write short messages, but I make many grammar mistakes.' },
  { level: 'B1', text: 'I can explain problems, plans, and opinions in connected English.' },
  { level: 'B1', text: 'I can handle many work conversations but need more confidence.' },
  { level: 'B2', text: 'I can join meetings, explain ideas, and write professional messages.' },
  { level: 'B2', text: 'I can speak naturally but want better fluency, tone, and grammar.' },
  { level: 'C1', text: 'I can communicate professionally and want refined accuracy.' }
];

const goals = [
  { id: 'speaking', title: 'Speaking fluency', text: 'Speak naturally in calls, interviews, meetings, and daily life.' },
  { id: 'grammar', title: 'Grammar accuracy', text: 'Fix high-frequency mistakes with tense, articles, prepositions, and sentence structure.' },
  { id: 'writing', title: 'Writing clarity', text: 'Write clearer emails, updates, applications, and customer replies.' },
  { id: 'workplace', title: 'Work English', text: 'Use professional phrases for BPO, freelancing, customer service, and client work.' },
  { id: 'conversation', title: 'Casual conversation', text: 'Become comfortable with small talk, friendly replies, and natural questions.' }
];

const weekPlan = [
  ['Monday', 'Level check + complete sentence grammar'],
  ['Tuesday', 'Speaking: daily routine + work update'],
  ['Wednesday', 'Writing: email request + polite tone'],
  ['Thursday', 'Vocabulary + review deck'],
  ['Friday', 'Conversation: customer, interview, or casual small talk'],
  ['Saturday', 'Mixed quiz + portfolio summary'],
  ['Sunday', 'Light review + repeat weak skill']
];


const coachFocusNotes = {
  speaking: {
    title: 'Speaking fluency first',
    text: 'Today, use a short speaking prompt and repeat it three times. Your goal is clarity, not perfect accent.',
    note: 'Teacher note: Say one idea clearly. Then add because, time, or next step. Tagalog/Bisaya can help you understand, but your final output should be English.',
    actions: [['Open Speaking Lab','speaking'], ['Use Shadowing','shadowing'], ['Practice Fluency Loop','practice']]
  },
  grammar: {
    title: 'Grammar accuracy first',
    text: 'Today, fix one repeat mistake. Study one clinic topic, answer a micro-drill, then add the correction to your review deck.',
    note: 'Teacher note: Do not study all grammar at once. Master subject + verb, tense, articles, and prepositions before advanced rules.',
    actions: [['Open Grammar Clinic','clinic'], ['Take Grammar Quiz','quiz'], ['Open Mistake Notebook','mistakes']]
  },
  writing: {
    title: 'Writing clarity first',
    text: 'Today, write one short message using a template. Check if every sentence has a subject, verb, and clear purpose.',
    note: 'Teacher note: Professional writing should be clear before it is beautiful. Short complete sentences are stronger than long messy ones.',
    actions: [['Open Writing Coach','writing'], ['Study Email Lessons','lessons'], ['Review Phrases','review']]
  },
  workplace: {
    title: 'Workplace English first',
    text: 'Today, practice one update, one request, and one clarification. These are high-value phrases for BPO, freelancing, and office work.',
    note: 'Teacher note: Use formulas: Done + Issue + Next step + Time; Empathy + Action; Clarify + Confirm.',
    actions: [['Open Lessons','lessons'], ['Practice Hub','practice'], ['Conversation Simulator','conversation']]
  },
  conversation: {
    title: 'Casual conversation first',
    text: 'Today, practice answer + reason + return question. This keeps conversation alive anywhere.',
    note: 'Teacher note: Casual English does not need long answers. Be friendly, answer directly, then ask back.',
    actions: [['Conversation Simulator','conversation'], ['Speaking Lab','speaking'], ['Word Bank','wordbank']]
  }
};

const clinicTopics = [
  {
    id:'subjectVerb', level:'A1-A2', title:'Missing subject or verb',
    rule:'English usually needs a clear subject and verb. Filipino languages can drop them more easily, but English sounds incomplete without them.',
    tagalog:'Sa Tagalog pwede “Tapos na.” Sa English, kailangan: “It is done.”',
    bisaya:'Sa Bisaya pwede “Human na.” Sa English, kailangan: “It is done.”',
    weak:'Already done.', better:'It is already done.',
    drills:[
      { q:'Choose the complete sentence.', options:['Is already checked.','It is already checked.','Already checked it.'], answer:1, explain:'Use “It is” before the adjective/verb form.' },
      { q:'Fix: “Need update.”', options:['I need an update.','Need an update.','I needing update.'], answer:0, explain:'Add subject “I” and article “an.”' }
    ]
  },
  {
    id:'pastTense', level:'A2-B1', title:'Past tense with finished time',
    rule:'When the time is finished, use the past verb: sent, checked, called, received.',
    tagalog:'Kapag tapos na ang oras: kahapon, kanina, last week — past verb.',
    bisaya:'Kung nahuman na ang oras: gahapon, ganina, last week — past verb.',
    weak:'Yesterday I send the report.', better:'Yesterday I sent the report.',
    drills:[
      { q:'Choose the correct sentence.', options:['Earlier I check the file.','Earlier I checked the file.','Earlier I checking the file.'], answer:1, explain:'Earlier is finished time, so use checked.' },
      { q:'Fix: “Last week she call me.”', options:['Last week she called me.','Last week she calls me.','Last week she calling me.'], answer:0, explain:'Use called for finished past time.' }
    ]
  },
  {
    id:'articles', level:'A2-B1', title:'A / an / the with countable nouns',
    rule:'Use a/an for one countable noun when it is not specific yet: a meeting, an update, a question.',
    tagalog:'Isang bagay na nabibilang: a meeting, a file, a question.',
    bisaya:'Usa ka butang nga mabilang: a meeting, a file, a question.',
    weak:'I have question.', better:'I have a question.',
    drills:[
      { q:'Choose the correct sentence.', options:['I have a update.','I have an update.','I have update.'], answer:1, explain:'Use an before vowel sound: an update.' },
      { q:'Choose the correct sentence.', options:['She sent a file.','She sent file.','She sent an file.'], answer:0, explain:'Use a before file.' }
    ]
  },
  {
    id:'prepositions', level:'A2-B1', title:'At / on / in for time',
    rule:'Use at for exact time, on for days/dates, and in for months/years/long periods.',
    tagalog:'at 3 PM, on Monday, in June.',
    bisaya:'at 3 PM, on Monday, in June.',
    weak:'I will send it on 3 PM.', better:'I will send it at 3 PM.',
    drills:[
      { q:'Choose the correct sentence.', options:['The meeting is at Monday.','The meeting is on Monday.','The meeting is in Monday.'], answer:1, explain:'Use on for days.' },
      { q:'Choose the correct sentence.', options:['I started in 2025.','I started on 2025.','I started at 2025.'], answer:0, explain:'Use in for years.' }
    ]
  },
  {
    id:'politeTone', level:'B1-B2', title:'Polite professional requests',
    rule:'Use “Could you please…?” or “May I…?” for respectful workplace English.',
    tagalog:'Mas professional kaysa utos: “Could you please send…”',
    bisaya:'Mas professional kaysa sugo: “Could you please send…”',
    weak:'Send me the update now.', better:'Could you please send me the update when you have time?',
    drills:[
      { q:'Choose the most professional request.', options:['Give me that.','Could you please send the file?','You must send file.'], answer:1, explain:'Could you please sounds polite and clear.' },
      { q:'Choose the better clarification.', options:['I don’t understand this.','May I clarify this part?','What is this?'], answer:1, explain:'May I clarify is professional and respectful.' }
    ]
  }
];

const shadowingScripts = [
  { id:'dailyUpdate', category:'Work update', title:'Clear daily update', text:'I completed the report this morning. I found one issue with the data, so I am checking it now. I will send the final version by 5 PM.', tagalog:'Tapos + issue + next step + time.', bisaya:'Human + issue + sunod nga buhaton + oras.' },
  { id:'customerEmpathy', category:'Customer service', title:'Empathy and action', text:'I understand your concern, and I apologize for the wait. Let me check the details and see what I can do for you.', tagalog:'Empathy muna, tapos action.', bisaya:'Empathy una, dayon action.' },
  { id:'interviewIntro', category:'Interview', title:'Short self-introduction', text:'I am a motivated learner with experience in customer support. I am improving my English because I want to communicate clearly with clients and teammates.', tagalog:'Identity + experience + purpose.', bisaya:'Identity + experience + purpose.' },
  { id:'casualSmallTalk', category:'Casual', title:'Answer and ask back', text:'After work, I usually rest or watch videos. I like it because it helps me relax. How about you?', tagalog:'Answer + reason + balik tanong.', bisaya:'Tubag + rason + balik pangutana.' },
  { id:'clarifyTask', category:'Freelance', title:'Clarify before starting', text:'Before I proceed, may I clarify the exact format, deadline, and expected output? I want to make sure I understand the task correctly.', tagalog:'Clarify to avoid wrong output.', bisaya:'Klaroha para malikayan ang sayop nga output.' }
];

const quickGuides = [
  { title:'Teacher Coach', view:'coach', text:'Get one recommended next step instead of guessing.' },
  { title:'New learner', view:'start', text:'Save level, goal, and support language first.' },
  { title:'Need speaking', view:'speaking', text:'Use the 3-round method: slow, natural, confident.' },
  { title:'Need grammar', view:'quiz', text:'Take grammar correction, then add mistakes to review.' },
  { title:'Need writing', view:'writing', text:'Use one template, check clarity, save the log.' },
  { title:'Confused what next?', view:'practice', text:'Open Practice Hub and complete one guided drill.' },
  { title:'Repeating errors?', view:'mistakes', text:'Review the mistake notebook and convert corrections into cards.' }
];

const practiceDrills = {
  sentence: [
    { title:'Past tense builder', cue:'Words: yesterday / I / send / the report', answer:'Yesterday I sent the report.', tagalog:'Kahapon ipinadala ko ang report.', bisaya:'Gahapon gipadala nako ang report.', note:'Past time “yesterday” needs the past verb “sent.”' },
    { title:'Complete sentence builder', cue:'Idea: already finished', answer:'It is already finished.', tagalog:'Tapos na ito.', bisaya:'Human na kini.', note:'English usually needs a clear subject: it, I, we, they.' },
    { title:'Article builder', cue:'Idea: I have meeting later', answer:'I have a meeting later.', tagalog:'May meeting ako mamaya.', bisaya:'Naa koy meeting unya.', note:'One countable noun needs “a”: a meeting, a question, a file.' },
    { title:'Professional update', cue:'Done: report · Issue: data mismatch · Next: checking · Time: 5 PM', answer:'I completed the report. I found a data mismatch, so I am checking it now. I will send the final version by 5 PM.', tagalog:'Tapos na ang report pero may mali sa data; ise-send mamayang 5 PM.', bisaya:'Human na ang report pero naay sayop sa data; ipadala nako by 5 PM.', note:'Use Done + Issue + Next step + Time for work updates.' }
  ],
  bridge: [
    { title:'Tagalog/Bisaya to English', cue:'Tagalog: Pwede mo bang linawin ang deadline? / Bisaya: Pwede nimo klarohon ang deadline?', answer:'Could you please clarify the deadline?', tagalog:'Pwede mo bang linawin ang deadline?', bisaya:'Pwede nimo klarohon ang deadline?', note:'“Could you please…” is polite and professional.' },
    { title:'Tagalog/Bisaya to English', cue:'Tagalog: Pasensya na sa delay. / Bisaya: Pasayloa ko sa delay.', answer:'I apologize for the delay.', tagalog:'Pasensya na sa delay.', bisaya:'Pasayloa ko sa delay.', note:'Use “I apologize…” for professional writing or customer service.' },
    { title:'Tagalog/Bisaya to English', cue:'Tagalog: Iche-check ko muna. / Bisaya: Akong tan-awon usa.', answer:'Let me check this first.', tagalog:'Iche-check ko muna.', bisaya:'Akong tan-awon usa.', note:'“Let me…” sounds helpful and natural in service conversations.' },
    { title:'Tagalog/Bisaya to English', cue:'Tagalog: Hindi ko pa natatanggap. / Bisaya: Wala pa nako nadawat.', answer:'I have not received it yet.', tagalog:'Hindi ko pa natatanggap.', bisaya:'Wala pa nako nadawat.', note:'Use present perfect with “yet”: have not received it yet.' }
  ],
  pronunciation: [
    { title:'V vs B', cue:'Say aloud: very / berry · vote / boat · verify / berry-fy', answer:'It is very important to verify the details.', tagalog:'V = ngipin sa lower lip. B = dalawang labi.', bisaya:'V = ngipon sa lower lip. B = duha ka ngabil.', note:'For V, touch top teeth to lower lip and let air pass.' },
    { title:'F vs P', cue:'Say aloud: file / pile · fan / pan · coffee / copy', answer:'Please forward the final file before five.', tagalog:'F may hangin. P may lip pop.', bisaya:'F naay hangin. P naay lip pop.', note:'Hold F longer with air; P is a quick pop.' },
    { title:'TH sound', cue:'Say aloud: think / thank / this / three', answer:'Thank you for the three updates.', tagalog:'Dila sa pagitan ng ngipin.', bisaya:'Dila tali sa ngipon.', note:'Place the tongue lightly between the teeth, then push air.' },
    { title:'Word stress', cue:'Say aloud: im-POR-tant · a-VAIL-a-ble · con-FIRM', answer:'Could you confirm if you are available for this important meeting?', tagalog:'Lakasan ang stressed syllable.', bisaya:'Pakusgi ang stressed syllable.', note:'Stress makes English easier to understand even when the accent is Filipino.' }
  ],
  fluency: [
    { title:'One-minute work update', cue:'Speak for 60 seconds: one task, one issue, one next step.', answer:'Today I completed ___. I noticed ___. My next step is ___. I will update you by ___.', tagalog:'Gamitin: tapos + problema + susunod + oras.', bisaya:'Gamita: human + problema + sunod + oras.', note:'Repeat the same answer three times; each round should be smoother.' },
    { title:'Interview confidence', cue:'Answer: Tell me about yourself.', answer:'I am a motivated learner with experience in ___. I am improving my English because ___. I can contribute by ___.', tagalog:'Huwag masyadong mahaba. Clear structure muna.', bisaya:'Ayaw palabi ug taas. Clear structure usa.', note:'Use identity + experience + reason + contribution.' },
    { title:'Casual conversation', cue:'Answer: What do you usually do after work?', answer:'After work, I usually ___. I like it because ___. How about you?', tagalog:'Sagot + dahilan + balik tanong.', bisaya:'Tubag + rason + balik pangutana.', note:'Return questions keep casual conversation alive.' },
    { title:'Customer service calm reply', cue:'Customer says: I have been waiting too long.', answer:'I understand your concern, and I apologize for the wait. Let me check the details and see what I can do for you.', tagalog:'Empathy + apology + action.', bisaya:'Empathy + apology + action.', note:'Do not argue first. Calm the customer and move to action.' }
  ]
};


const lessons = [
  { category:'grammar', title:'Complete sentence pattern', rule:'Most clear English sentences need Subject + Verb + Object/Detail.', explain:'In English, include the subject even when the idea is obvious.', tagalog:'Parang “Tapos na” sa Tagalog, pero sa English kailangan: “It is done.”', bisaya:'Sa Bisaya pwede “Human na,” pero sa English butangi ug subject: “It is done.”', before:'Is already done.', after:'It is already done.', practice:'I finished the report this morning.' },
  { category:'grammar', title:'Past time needs past verb', rule:'Use the past form when the time is finished: yesterday, last week, earlier.', explain:'Do not mix present verbs with finished past time.', tagalog:'Kapag tapos na ang oras, past verb: send → sent.', bisaya:'Kung nahuman na ang oras, past verb: send → sent.', before:'Yesterday I send the file.', after:'Yesterday I sent the file.', practice:'I sent the update earlier.' },
  { category:'grammar', title:'He / She / It + verb-s', rule:'In present simple, add -s or -es with he, she, and it.', explain:'Many Philippine languages do not change verbs this way, so train it as a habit.', tagalog:'Siya = he/she. Sa English present simple: she works, he checks.', bisaya:'Siya = he/she. Sa English present simple: she works, he checks.', before:'She work from home.', after:'She works from home.', practice:'He checks the account every day.' },
  { category:'grammar', title:'Countable nouns need a/an or plural', rule:'Use “a” for one countable noun and plural -s for more than one.', explain:'Meeting, file, question, and update are countable.', tagalog:'Isang meeting = a meeting. Marami = meetings.', bisaya:'Usa ka meeting = a meeting. Daghan = meetings.', before:'I have meeting later.', after:'I have a meeting later.', practice:'I have two questions about the task.' },
  { category:'grammar', title:'Uncountable nouns', rule:'Use “a lot of” or no article with advice, information, feedback, and equipment.', explain:'Do not say “many information” or “an advice.”', tagalog:'Hindi binibilang: information, advice, feedback. Use “a lot of.”', bisaya:'Dili binilang: information, advice, feedback. Use “a lot of.”', before:'I received many feedbacks.', after:'I received a lot of feedback.', practice:'Thank you for the information.' },
  { category:'grammar', title:'Prepositions for work time', rule:'Use “at” for exact time, “on” for days/dates, and “in” for months/years/longer periods.', explain:'Prepositions are small but important for professional clarity.', tagalog:'at 3 PM, on Monday, in June.', bisaya:'at 3 PM, on Monday, in June.', before:'I will send it on 3 PM.', after:'I will send it at 3 PM.', practice:'I will attend the meeting on Friday at 10 AM.' },
  { category:'speaking', title:'3-round speaking method', rule:'Answer the same prompt three times: slow, natural, confident.', explain:'Repeating the same answer builds fluency because your brain stops searching for every word.', tagalog:'Ulitin ang parehong sagot para mas maging automatic.', bisaya:'Balika ang parehas nga tubag aron mahimong automatic.', before:'One answer only.', after:'Slow answer → natural answer → confident answer.', practice:'Today I completed the report, found one issue, and will send the correction by 5 PM.' },
  { category:'speaking', title:'Add because', rule:'Use “because” to sound more complete and natural.', explain:'Short answers can sound weak. Add one clear reason.', tagalog:'Magdagdag ng dahilan: “because…”', bisaya:'Dugang ug rason: “because…”', before:'I prefer morning shifts.', after:'I prefer morning shifts because I can focus better.', practice:'I want to improve my English because I need it for client calls.' },
  { category:'speaking', title:'Clarification phrases', rule:'Ask clearly when you do not understand.', explain:'Good English is not pretending you understood. Good English is clarifying professionally.', tagalog:'Mas professional ang magtanong kaysa magkunwari na naintindihan.', bisaya:'Mas professional mangutana kaysa magpa-aron nga nakasabot.', before:'I don’t get it.', after:'May I clarify what you mean by the deadline?', practice:'Could you please repeat the last part?' },
  { category:'writing', title:'Work update formula', rule:'Use Done + Issue + Next step + Time.', explain:'This makes updates short and professional.', tagalog:'Tapos + problema + susunod na gagawin + oras.', bisaya:'Human + problema + sunod buhaton + oras.', before:'Done already but issue.', after:'I completed the report. I found one issue with the data, so I am checking it now. I will send the final version by 5 PM.', practice:'I completed ___. I found ___. I will ___ by ___.' },
  { category:'writing', title:'Professional email opening', rule:'Start with purpose, then request, then polite close.', explain:'Do not make the reader guess what you need.', tagalog:'Sabihin agad ang pakay: “I would like to clarify…”', bisaya:'Isulti dayon ang tuyo: “I would like to clarify…”', before:'Hello. I have concern.', after:'Hi Mark, I would like to clarify one detail about the schedule. Could you confirm the deadline?', practice:'Hi __, could you please confirm ___?' },
  { category:'writing', title:'STAR interview answer', rule:'Use Situation, Task, Action, Result.', explain:'This prevents long, messy stories in interviews.', tagalog:'Sitwasyon, Gawain, Aksyon, Resulta.', bisaya:'Sitwasyon, Buluhaton, Aksyon, Resulta.', before:'I solved many problems before.', after:'Situation: We had a deadline issue. Task: I had to organize the files. Action: I created a tracker. Result: We submitted on time.', practice:'Situation: __. Task: __. Action: __. Result: __.' },
  { category:'pronunciation', title:'V vs B', rule:'V uses top teeth on lower lip. B uses both lips.', explain:'Practice slowly first: very, berry, vote, boat.', tagalog:'V = ngipin + labi. B = dalawang labi.', bisaya:'V = ngipon + ngabil. B = duha ka ngabil.', before:'berry important', after:'very important', practice:'It is very important to verify the details.' },
  { category:'pronunciation', title:'F vs P', rule:'F uses air through teeth and lip. P is a lip pop.', explain:'Practice: fan/pan, file/pile, coffee/copy.', tagalog:'F may hangin. P may pop ng labi.', bisaya:'F naay hangin. P naay pop sa ngabil.', before:'Please check the pile.', after:'Please check the file.', practice:'I will forward the final file before five.' },
  { category:'pronunciation', title:'TH sound', rule:'Put the tongue lightly between the teeth for TH.', explain:'Practice think, this, thank, three.', tagalog:'Dila sa pagitan ng ngipin, hindi T o D lang.', bisaya:'Dila tali sa ngipon, dili T o D lang.', before:'Tank you for dis.', after:'Thank you for this.', practice:'Thank you for the three updates.' },
  { category:'workplace', title:'Customer empathy line', rule:'Use empathy + action.', explain:'This calms the customer and moves the conversation forward.', tagalog:'Ipakita na naiintindihan mo, tapos sabihin ang gagawin.', bisaya:'Ipakita nga nakasabot ka, dayon isulti unsay buhaton.', before:'Wait, I will check.', after:'I understand your concern. Let me check the details and see what I can do.', practice:'I understand your concern, and thank you for your patience.' },
  { category:'workplace', title:'Client clarification', rule:'Clarify before starting unclear work.', explain:'This prevents revisions and missed expectations.', tagalog:'Linawin muna bago gumawa.', bisaya:'Klaroha usa ayha buhat.', before:'I will just do it.', after:'Before I proceed, may I clarify the exact format and deadline?', practice:'May I confirm the scope before I start?' },
  { category:'workplace', title:'Delay update', rule:'Apologize + reason + new time.', explain:'A professional delay update needs ownership and a clear next step.', tagalog:'Sorry + dahilan + bagong oras.', bisaya:'Sorry + rason + bag-ong oras.', before:'Sorry late, later.', after:'I apologize for the delay. I am checking one issue and will send the update by 3 PM.', practice:'I apologize for the delay. I will send the update by 3 PM.' }
];

const quizQuestions = [
  { mode:'grammar', q:'Choose the correct sentence.', options:['Yesterday I send the file.','Yesterday I sent the file.','Yesterday I sending the file.'], answer:1, explain:'Finished past time needs past verb: sent.', hint:'Tagalog/Bisaya support: tapos na ang oras, kaya past verb.' },
  { mode:'grammar', q:'Fix this: “She work from home.”', options:['She works from home.','She working from home.','She is work from home.'], answer:0, explain:'He/she/it + present simple verb-s.', hint:'“She” needs works, checks, handles.' },
  { mode:'grammar', q:'Choose the correct professional request.', options:['Send me update.','Could you send me an update?','You send update now.'], answer:1, explain:'Could you…? sounds polite and professional.', hint:'Mas polite / mas professional: Could you…?' },
  { mode:'grammar', q:'Choose the correct countable noun sentence.', options:['I have meeting later.','I have a meeting later.','I have an meeting later.'], answer:1, explain:'Meeting is countable. One meeting = a meeting.', hint:'Isa ka meeting = a meeting.' },
  { mode:'grammar', q:'Choose the correct preposition.', options:['I will send it on 3 PM.','I will send it at 3 PM.','I will send it in 3 PM.'], answer:1, explain:'Use at for exact time.', hint:'at 3 PM, on Monday, in June.' },
  { mode:'vocab', q:'What is the best meaning of “deadline”?', options:['Start time','Due date or final time','Break time'], answer:1, explain:'A deadline is the final time/date something must be finished.', hint:'Tagalog: takdang oras/petsa. Bisaya: takdang oras/adlaw.' },
  { mode:'vocab', q:'Which phrase means “linawin / klarohon”?', options:['clarify','delay','forward'], answer:0, explain:'Clarify means to make something clear.', hint:'Use: May I clarify one detail?' },
  { mode:'vocab', q:'What does “concern” usually mean in customer service?', options:['A problem or issue','A celebration','A password'], answer:0, explain:'Concern often means the customer’s issue or worry.', hint:'Concern = problema/alalahanin; kabalaka/problema.' },
  { mode:'translation', q:'Tagalog: “Maaari ko bang linawin ang deadline?”', options:['May I clarify the deadline?','May I delete the deadline?','May I delay the deadline?'], answer:0, explain:'Linawin = clarify.', hint:'Clarify = make clear.' },
  { mode:'translation', q:'Bisaya: “Pwede nako maklaro ang format?”', options:['Could I clarify the format?','Could I close the format?','Could I forget the format?'], answer:0, explain:'Maklaro/klarohon = clarify.', hint:'Use “Could I…” or “May I…” for polite English.' },
  { mode:'translation', q:'Tagalog/Bisaya meaning of “I appreciate your patience.”', options:['Salamat sa iyong pasensya / Salamat sa imong pasensya','Galit ako sa iyo / Nasuko ko nimo','Hindi ko alam / Wala ko kahibalo'], answer:0, explain:'This is a polite customer service phrase.', hint:'Appreciate = nagpapasalamat / nagpasalamat.' },
  { mode:'situation', q:'A customer is angry. What should you say first?', options:['Calm down.','I understand your concern. Let me check this for you.','That is not my problem.'], answer:1, explain:'Start with empathy, then action.', hint:'Una: empathy. Sunod: action.' },
  { mode:'situation', q:'You did not understand the instruction. What is best?', options:['Okay.','May I clarify the instruction before I proceed?','I will not do it.'], answer:1, explain:'Clarify before proceeding.', hint:'Better to ask clearly than guess.' },
  { mode:'situation', q:'You will be late with an update. Choose the best message.', options:['Later, sorry.','I apologize for the delay. I will send the update by 3 PM.','Wait only.'], answer:1, explain:'Use apology + new time.', hint:'Professional delay = sorry + reason/new time.' },
  { mode:'sentence', q:'Arrange the sentence: “the / I / sent / yesterday / report”', options:['I sent the report yesterday.','Yesterday sent I the report.','The report I yesterday sent.'], answer:0, explain:'Subject + verb + object + time.', hint:'English order: I + sent + the report + yesterday.' },
  { mode:'sentence', q:'Arrange the sentence: “clarify / may / one detail / I”', options:['May I clarify one detail?','I may one detail clarify?','Clarify may I one detail?'], answer:0, explain:'Polite question: May I + base verb.', hint:'May I + clarify + object.' },
  { mode:'listening', q:'Type the sentence you hear.', phrase:'Could you please repeat the last part?', options:[], answer:0, explain:'Useful clarification phrase.', hint:'Listen for: could you please repeat...' },
  { mode:'listening', q:'Type the sentence you hear.', phrase:'I will send the update by three PM.', options:[], answer:0, explain:'Professional time promise.', hint:'Listen for: send the update by...' }
];

const speakingPrompts = [
  { category:'Work update', title:'60-second update', prompt:'Give a clear update about one task, one issue, and your next step.', support:'Formula: I completed ___. I found ___. My next step is ___. I will update you by ___. Tagalog/Bisaya idea: tapos + problema + sunod buhaton + oras.' },
  { category:'Daily life', title:'Tell me about your day', prompt:'Describe your day using past tense. Mention three actions you finished.', support:'Use past verbs: woke up, prepared, worked, studied, practiced. Avoid: yesterday I go.' },
  { category:'Interview', title:'Why should we hire you?', prompt:'Answer using strength + example + result.', support:'Frame: I am strong in ___. For example, ___. As a result, ___. Keep it simple and confident.' },
  { category:'Customer service', title:'Handle a concern', prompt:'Respond to a customer who says: “I waited too long for the update.”', support:'Use empathy + action: I understand your concern. Let me check this for you. Thank you for your patience.' },
  { category:'Casual', title:'Small talk', prompt:'Answer: “What do you usually do after work?” Then ask one friendly question back.', support:'Natural answer: I usually __ because __. How about you?' },
  { category:'Client work', title:'Clarify a task', prompt:'Ask a client for the format, deadline, and example output before you start.', support:'Use: Before I proceed, may I clarify the format, deadline, and expected output?' }
];

const writingTemplates = {
  update: { title:'Work update', text:'Hi __,\n\nI completed ___. I found one issue with ___. I am currently ___. I will send the final update by ___.\n\nThank you.' },
  request: { title:'Polite request', text:'Hi __,\n\nCould you please help me with ___? I need it for ___. If possible, may I receive it by ___?\n\nThank you for your help.' },
  clarify: { title:'Clarification message', text:'Hi __,\n\nBefore I proceed, may I clarify ___? I want to make sure I understand the requirement correctly.\n\nThank you.' },
  apology: { title:'Delay apology', text:'Hi __,\n\nI apologize for the delay. I am still checking ___. I will send the update by ___.\n\nThank you for your patience.' },
  interview: { title:'STAR interview answer', text:'Situation: ___.\nTask: ___.\nAction: ___.\nResult: ___.\n\nThis experience taught me ___.' },
  casual: { title:'Casual reply', text:'That sounds interesting. For me, I usually ___. I like it because ___. How about you?' }
};

const conversationScenarios = {
  casual: { title:'Casual small talk', lines:['Hi! How was your day?','That sounds nice. What do you usually do after work?','Good answer. Can you ask me one question back?'], tip:'For casual English, answer + reason + return question.' },
  work: { title:'Work teammate', lines:['Hi, could you give me a quick update on the task?','Thanks. What is your next step?','When can you send the final version?'], tip:'Use Done + Issue + Next step + Time.' },
  customer: { title:'Customer service', lines:['I have been waiting for an update. What is happening?','Can you explain what you will do now?','How long will this take?'], tip:'Use empathy + action + clear time.' },
  interview: { title:'Job interview', lines:['Tell me about yourself.','Why do you want this role?','Tell me about a challenge you handled.'], tip:'Use simple structure. Avoid memorized long answers.' },
  travel: { title:'Travel conversation', lines:['Hi, is this your first time here?','What places do you want to visit?','What food do you want to try?'], tip:'Use friendly short answers and ask back.' },
  freelance: { title:'Freelance client', lines:['Can you finish this by Friday?','What details do you need from me?','Please send me your update later.'], tip:'Clarify scope, timeline, and expected output.' }
};

const vocabulary = [
  {
    "en": "important",
    "tl": "mahalaga",
    "bi": "importante / mahinungdanon",
    "cat": "work",
    "example": "This is an important update.",
    "note": "General adjective. “Importante” is also common in Filipino and Bisaya."
  },
  {
    "en": "urgent",
    "tl": "apurahan / madalian",
    "bi": "dinalian / apurado",
    "cat": "work",
    "example": "This is urgent, so I will check it now.",
    "note": "Use for time-sensitive tasks. “Dinalian” can mean rushed/urgent."
  },
  {
    "en": "deadline",
    "tl": "takdang petsa/oras / deadline",
    "bi": "deadline / takdang panahon",
    "cat": "work",
    "example": "The deadline is tomorrow.",
    "note": "Borrowed “deadline” is very common in work contexts."
  },
  {
    "en": "clarify",
    "tl": "linawin",
    "bi": "klarohon / pasabton og klaro",
    "cat": "work",
    "example": "May I clarify one detail?",
    "note": "Use for making instructions or meaning clear."
  },
  {
    "en": "confirm",
    "tl": "kumpirmahin / tiyakin",
    "bi": "kumpirmahon / siguruhon",
    "cat": "work",
    "example": "Could you confirm the schedule?",
    "note": "“Confirm” in work English often means verify or make sure."
  },
  {
    "en": "update",
    "tl": "update / balita",
    "bi": "update / balita",
    "cat": "work",
    "example": "I will send an update by 3 PM.",
    "note": "Borrowed “update” is natural in workplace Filipino/Bisaya."
  },
  {
    "en": "issue",
    "tl": "isyu / problema",
    "bi": "isyu / problema",
    "cat": "work",
    "example": "I found one issue with the file.",
    "note": "In customer service, “issue” usually means problem."
  },
  {
    "en": "solution",
    "tl": "solusyon",
    "bi": "solusyon",
    "cat": "work",
    "example": "Here is the best solution.",
    "note": "Common borrowed form in both languages."
  },
  {
    "en": "request",
    "tl": "kahilingan / pakiusap",
    "bi": "hangyo / request",
    "cat": "work",
    "example": "I have a small request.",
    "note": "“Pakiusap” is softer/polite; “kahilingan” is more formal."
  },
  {
    "en": "suggest",
    "tl": "magmungkahi / mag-suggest",
    "bi": "mosugyot / mo-suggest",
    "cat": "work",
    "example": "I suggest checking the data first.",
    "note": "Both native-style and borrowed forms are used."
  },
  {
    "en": "proceed",
    "tl": "magpatuloy / ituloy",
    "bi": "mopadayon / ipadayon",
    "cat": "work",
    "example": "May I proceed with the task?",
    "note": "Use “proceed” for formal next-step permission."
  },
  {
    "en": "review",
    "tl": "suriin / tingnan muli",
    "bi": "tan-awon pag-usab / ribyuha",
    "cat": "work",
    "example": "Please review the document.",
    "note": "For documents, “suriin” and “tan-awon pag-usab” are practical equivalents."
  },
  {
    "en": "revise",
    "tl": "baguhin / iwasto",
    "bi": "usbon / ayohon",
    "cat": "work",
    "example": "I will revise the draft.",
    "note": "Use when improving a draft, not only correcting mistakes."
  },
  {
    "en": "final",
    "tl": "pinal / huling bersyon",
    "bi": "final / katapusang bersyon",
    "cat": "work",
    "example": "I will send the final file.",
    "note": "“Final” is commonly borrowed; “huling/katapusang bersyon” explains meaning."
  },
  {
    "en": "available",
    "tl": "available / bakante",
    "bi": "available / bakante",
    "cat": "work",
    "example": "Are you available at 2 PM?",
    "note": "For schedules, “available” and “bakante” are both common."
  },
  {
    "en": "schedule",
    "tl": "iskedyul",
    "bi": "iskedyul",
    "cat": "work",
    "example": "Could you confirm the schedule?",
    "note": "Common borrowed/Filipinized form."
  },
  {
    "en": "meeting",
    "tl": "pagpupulong / meeting",
    "bi": "miting / meeting",
    "cat": "work",
    "example": "I have a meeting later.",
    "note": "“Meeting/miting” is natural in work speech."
  },
  {
    "en": "report",
    "tl": "ulat / report",
    "bi": "taho / report",
    "cat": "work",
    "example": "I finished the report.",
    "note": "“Ulat” and “taho” are native equivalents; “report” is common at work."
  },
  {
    "en": "task",
    "tl": "gawain",
    "bi": "buluhaton",
    "cat": "work",
    "example": "I completed the task.",
    "note": "Good core workplace word."
  },
  {
    "en": "details",
    "tl": "detalye",
    "bi": "detalye",
    "cat": "work",
    "example": "Let me check the details.",
    "note": "Common borrowed form."
  },
  {
    "en": "requirement",
    "tl": "kailangan / kinakailangan",
    "bi": "kinahanglanon",
    "cat": "work",
    "example": "Please confirm the requirement.",
    "note": "Often means what is needed or required."
  },
  {
    "en": "format",
    "tl": "pormat / format",
    "bi": "pormat / format",
    "cat": "work",
    "example": "What format should I use?",
    "note": "Borrowed term is normal for documents and files."
  },
  {
    "en": "file",
    "tl": "file / dokumento",
    "bi": "file / dokumento",
    "cat": "work",
    "example": "I attached the file.",
    "note": "Use “document/dokumento” when it is a document, not any file type."
  },
  {
    "en": "send",
    "tl": "magpadala / ipadala",
    "bi": "magpadala / ipadala",
    "cat": "work",
    "example": "I will send the file today.",
    "note": "Same root is used in Filipino and Cebuano/Bisaya."
  },
  {
    "en": "receive",
    "tl": "tumanggap / matanggap",
    "bi": "makadawat / madawat",
    "cat": "work",
    "example": "I have not received it yet.",
    "note": "Use present perfect in English with “yet.”"
  },
  {
    "en": "delay",
    "tl": "pagkaantala / delay",
    "bi": "pagkalangan / delay",
    "cat": "work",
    "example": "I apologize for the delay.",
    "note": "Borrowed “delay” is common; native equivalents explain meaning."
  },
  {
    "en": "follow up",
    "tl": "mag-follow up / kumustahin",
    "bi": "mo-follow up / pangutan-on pag-usab",
    "cat": "work",
    "example": "I will follow up tomorrow.",
    "note": "Common borrowed work phrase."
  },
  {
    "en": "concern",
    "tl": "alalahanin / problema",
    "bi": "kabalaka / problema",
    "cat": "service",
    "example": "I understand your concern.",
    "note": "Context word: in support calls it usually means issue, worry, or problem."
  },
  {
    "en": "patience",
    "tl": "pasensya / pagtitiyaga",
    "bi": "pasensya / pailob",
    "cat": "service",
    "example": "Thank you for your patience.",
    "note": "“Pasensya” can mean patience or apology depending on sentence."
  },
  {
    "en": "assist",
    "tl": "tumulong / mag-assist",
    "bi": "motabang / mo-assist",
    "cat": "service",
    "example": "I will assist you today.",
    "note": "“Help” is simpler; “assist” is more service-formal."
  },
  {
    "en": "refund",
    "tl": "refund / balik-bayad",
    "bi": "refund / balik bayad",
    "cat": "service",
    "example": "I will check the refund status.",
    "note": "Borrowed “refund” is common in customer service."
  },
  {
    "en": "account",
    "tl": "account",
    "bi": "account",
    "cat": "service",
    "example": "May I verify your account?",
    "note": "For online/service accounts, the borrowed word is the natural learner equivalent."
  },
  {
    "en": "verify",
    "tl": "beripikahin / tiyakin",
    "bi": "i-verify / susihon",
    "cat": "service",
    "example": "Let me verify the information.",
    "note": "“Verify” means check if information is true/correct."
  },
  {
    "en": "hold",
    "tl": "maghintay / i-hold",
    "bi": "maghulat / i-hold",
    "cat": "service",
    "example": "May I place you on hold?",
    "note": "Phone support uses borrowed “hold”; general meaning is wait."
  },
  {
    "en": "resolve",
    "tl": "lutasin / malutas",
    "bi": "sulbaron / masulbad",
    "cat": "service",
    "example": "I will help resolve this issue.",
    "note": "Use for fixing a problem."
  },
  {
    "en": "apologize",
    "tl": "humingi ng paumanhin",
    "bi": "mangayo ug pasaylo",
    "cat": "service",
    "example": "I apologize for the delay.",
    "note": "Formal English; “I’m sorry” is simpler and natural."
  },
  {
    "en": "experience",
    "tl": "karanasan",
    "bi": "kasinatian",
    "cat": "service",
    "example": "I am sorry for this experience.",
    "note": "In service English, “experience” means what happened to the customer."
  },
  {
    "en": "understand",
    "tl": "maintindihan / maunawaan",
    "bi": "makasabot",
    "cat": "service",
    "example": "I understand your concern.",
    "note": "Good empathy word in customer service."
  },
  {
    "en": "provide",
    "tl": "magbigay / ibigay",
    "bi": "mohatag / ihatag",
    "cat": "service",
    "example": "I will provide the information you need.",
    "note": "More formal than “give.”"
  },
  {
    "en": "status",
    "tl": "katayuan / status",
    "bi": "kahimtang / status",
    "cat": "service",
    "example": "Let me check the status of your request.",
    "note": "Borrowed “status” is natural in service/work speech."
  },
  {
    "en": "because",
    "tl": "dahil / kasi",
    "bi": "tungod kay / kay",
    "cat": "grammar",
    "example": "I prefer mornings because I focus better.",
    "note": "Use “because” to give a reason."
  },
  {
    "en": "although",
    "tl": "bagaman / kahit na",
    "bi": "bisan pa / bisan og",
    "cat": "grammar",
    "example": "Although it was difficult, I finished it.",
    "note": "Use for contrast; do not also use “but” in the same clause."
  },
  {
    "en": "however",
    "tl": "gayunpaman / pero",
    "bi": "bisan pa niana / pero",
    "cat": "grammar",
    "example": "However, we need more time.",
    "note": "Formal contrast connector."
  },
  {
    "en": "therefore",
    "tl": "samakatuwid / kaya",
    "bi": "busa",
    "cat": "grammar",
    "example": "Therefore, I suggest a new plan.",
    "note": "Formal result connector."
  },
  {
    "en": "before",
    "tl": "bago",
    "bi": "sa wala pa / una",
    "cat": "grammar",
    "example": "Before I proceed, may I clarify this?",
    "note": "Time connector."
  },
  {
    "en": "after",
    "tl": "pagkatapos",
    "bi": "human sa / pagkahuman",
    "cat": "grammar",
    "example": "After the meeting, I will send the file.",
    "note": "Time connector."
  },
  {
    "en": "during",
    "tl": "habang / sa panahon ng",
    "bi": "samtang / sa panahon sa",
    "cat": "grammar",
    "example": "During the call, I took notes.",
    "note": "Use “during” before a noun phrase, not before a full sentence."
  },
  {
    "en": "since",
    "tl": "mula noong / dahil",
    "bi": "sukad / tungod kay",
    "cat": "grammar",
    "example": "Since Monday, I have been checking the data.",
    "note": "Can mean time from the past or reason; context matters."
  },
  {
    "en": "already",
    "tl": "na",
    "bi": "na",
    "cat": "grammar",
    "example": "I already sent the file.",
    "note": "Use for something completed earlier than expected."
  },
  {
    "en": "yet",
    "tl": "pa",
    "bi": "pa",
    "cat": "grammar",
    "example": "I have not received it yet.",
    "note": "Common with negatives and questions."
  },
  {
    "en": "still",
    "tl": "pa rin / pa",
    "bi": "gihapon / pa",
    "cat": "grammar",
    "example": "I am still checking the file.",
    "note": "Use when an action or state continues."
  },
  {
    "en": "usually",
    "tl": "karaniwan / kadalasan",
    "bi": "kasagaran",
    "cat": "grammar",
    "example": "I usually start work at 8 AM.",
    "note": "Frequency adverb."
  },
  {
    "en": "sometimes",
    "tl": "minsan",
    "bi": "usahay",
    "cat": "grammar",
    "example": "Sometimes I practice after dinner.",
    "note": "Frequency adverb."
  },
  {
    "en": "practice",
    "tl": "pagsasanay / praktis",
    "bi": "praktis / pagpraktis",
    "cat": "daily",
    "example": "Practice every day.",
    "note": "Both native and borrowed forms are common."
  },
  {
    "en": "confident",
    "tl": "may kumpiyansa / kumpiyansa",
    "bi": "kompyansa",
    "cat": "daily",
    "example": "I want to sound confident.",
    "note": "Use “confident,” not “confidence” after sound/feel/be."
  },
  {
    "en": "clear",
    "tl": "malinaw",
    "bi": "klaro",
    "cat": "daily",
    "example": "Please make the message clear.",
    "note": "Very useful for speaking and writing goals."
  },
  {
    "en": "natural",
    "tl": "natural / likas",
    "bi": "natural",
    "cat": "daily",
    "example": "I want to speak naturally.",
    "note": "In language learning, “natural” means normal/native-like."
  },
  {
    "en": "improve",
    "tl": "pagbutihin / umunlad",
    "bi": "pauswagon / molambo",
    "cat": "daily",
    "example": "I want to improve my English.",
    "note": "Use “improve my English,” not “improve in English” for this meaning."
  },
  {
    "en": "learn",
    "tl": "matuto",
    "bi": "makat-on",
    "cat": "daily",
    "example": "I learn a little every day.",
    "note": "Core learning verb."
  },
  {
    "en": "remember",
    "tl": "tandaan / maalala",
    "bi": "hinumdoman / mahinumdoman",
    "cat": "daily",
    "example": "Try to remember the phrase.",
    "note": "“Remember” can mean keep in mind or recall."
  },
  {
    "en": "repeat",
    "tl": "ulitin",
    "bi": "balikon",
    "cat": "daily",
    "example": "Please repeat the last part.",
    "note": "Useful polite classroom/call phrase."
  },
  {
    "en": "listen",
    "tl": "makinig",
    "bi": "maminaw",
    "cat": "daily",
    "example": "Listen carefully first.",
    "note": "Core listening verb."
  },
  {
    "en": "speak",
    "tl": "magsalita",
    "bi": "mosulti",
    "cat": "daily",
    "example": "Speak slowly and clearly.",
    "note": "Core speaking verb."
  },
  {
    "en": "write",
    "tl": "sumulat / isulat",
    "bi": "mosulat / isulat",
    "cat": "daily",
    "example": "Write one clear sentence.",
    "note": "Core writing verb."
  },
  {
    "en": "read",
    "tl": "magbasa / basahin",
    "bi": "mobasa / basahon",
    "cat": "daily",
    "example": "Read the sentence aloud.",
    "note": "Core reading verb."
  },
  {
    "en": "explain",
    "tl": "ipaliwanag",
    "bi": "ipasabot",
    "cat": "daily",
    "example": "Could you explain that again?",
    "note": "Good for asking help politely."
  },
  {
    "en": "question",
    "tl": "tanong",
    "bi": "pangutana",
    "cat": "daily",
    "example": "I have a question.",
    "note": "Countable noun: say “a question.”"
  },
  {
    "en": "answer",
    "tl": "sagot",
    "bi": "tubag",
    "cat": "daily",
    "example": "Please answer in one complete sentence.",
    "note": "Can be noun or verb in English."
  },
  {
    "en": "sentence",
    "tl": "pangungusap",
    "bi": "sentence / hugpong sa mga pulong",
    "cat": "daily",
    "example": "Make one complete sentence.",
    "note": "“Sentence” is also commonly borrowed in classroom contexts."
  },
  {
    "en": "mistake",
    "tl": "pagkakamali",
    "bi": "sayop",
    "cat": "daily",
    "example": "This mistake is easy to fix.",
    "note": "Use mistakes as review material, not as shame."
  },
  {
    "en": "correction",
    "tl": "pagwawasto / koreksyon",
    "bi": "pagtul-id / koreksyon",
    "cat": "daily",
    "example": "Save this correction to your notebook.",
    "note": "Borrowed “koreksyon” is common."
  },
  {
    "en": "polite",
    "tl": "magalang",
    "bi": "matinahuron",
    "cat": "daily",
    "example": "Use a polite request.",
    "note": "Important for professional tone."
  },
  {
    "en": "professional",
    "tl": "propesyonal",
    "bi": "propesyonal",
    "cat": "daily",
    "example": "Write a professional message.",
    "note": "Borrowed but standard and understandable."
  }
];

const reviewSeed = [
  { id:'r1', front:'Polite request', back:'Could you please send me an update?' },
  { id:'r2', front:'Clarify before starting', back:'Before I proceed, may I clarify the exact format and deadline?' },
  { id:'r3', front:'Customer empathy', back:'I understand your concern. Let me check this for you.' },
  { id:'r4', front:'Delay update', back:'I apologize for the delay. I will send the update by 3 PM.' },
  { id:'r5', front:'Work update formula', back:'I completed ___. I found ___. My next step is ___. I will update you by ___.' },
  { id:'r6', front:'Use “a” with one countable noun', back:'I have a meeting later. I have a question.' },
  { id:'r7', front:'Past of send', back:'sent — I sent the report yesterday.' },
  { id:'r8', front:'Ask for repetition politely', back:'Could you please repeat the last part?' }
];

let currentUser = localStorage.getItem(STORE.current) || STORE.guest;
let progress = loadProgress();
let lessonFilter = 'all';
let wordFilter = 'all';
let currentQuizMode = 'mixed';
let currentQuiz = null;
let currentPracticeMode = 'sentence';
let currentPracticeItem = null;
let quizScore = { correct: 0, total: 0 };
let currentSpeakingPrompt = speakingPrompts[0];
let timer = null;
let timerRemaining = 60;
let mediaRecorder = null;
let audioChunks = [];
let conversationLog = [];
let conversationIndex = 0;
let currentReviewCard = null;

function todayISO(){ return new Date().toISOString().slice(0,10); }
function yesterdayISO(){ const d = new Date(); d.setDate(d.getDate()-1); return d.toISOString().slice(0,10); }
function escapeHTML(str=''){ return String(str).replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch])); }
function normalizeText(str=''){ return String(str).toLowerCase().replace(/[?.,!]/g,'').replace(/\s+/g,' ').trim(); }
function supportLabel(value=progress.supportLanguage){ return { both:'Both Tagalog and Bisaya', tagalog:'Tagalog', bisaya:'Bisaya', english:'English only' }[value] || 'Both Tagalog and Bisaya'; }

function defaultProgress(){
  return {
    name: currentUser === STORE.guest ? 'Guest' : currentUser,
    email: currentUser,
    level: 'Not set',
    goal: 'speaking',
    reason: '',
    supportLanguage: 'both',
    xp: 0,
    streak: 0,
    lastActiveDate: '',
    completedTodayDate: todayISO(),
    completedToday: {},
    startCompleted: {},
    logs: [],
    quizHistory: [],
    speakingHistory: [],
    writingHistory: [],
    conversationHistory: [],
    practiceHistory: [],
    clinicHistory: [],
    shadowHistory: [],
    mistakes: [],
    wordFlags: [],
    review: {},
    customCards: []
  };
}
function progressKey(user=currentUser){ return `ept_v6_progress_${user}`; }
function loadProgress(){
  try { return { ...defaultProgress(), ...(JSON.parse(localStorage.getItem(progressKey()) || '{}')) }; }
  catch { return defaultProgress(); }
}
function saveProgress(render=true){
  progress.email = currentUser;
  if(progress.completedTodayDate !== todayISO()){
    progress.completedTodayDate = todayISO();
    progress.completedToday = {};
  }
  localStorage.setItem(progressKey(), JSON.stringify(progress));
  if(render) renderAllDynamic();
}
function getAccounts(){ try { return JSON.parse(localStorage.getItem(STORE.accounts) || '{}'); } catch { return {}; } }
function saveAccounts(accounts){ localStorage.setItem(STORE.accounts, JSON.stringify(accounts)); }
async function hashPassword(password){
  if(!window.crypto || !window.crypto.subtle) return btoa(`ept-v6-${password}`);
  const data = new TextEncoder().encode(`ept-v6-${password}`);
  const hash = await window.crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2,'0')).join('');
}
function toast(message){
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 2600);
}
function recordActivity(points,type,note){
  const today = todayISO();
  if(progress.lastActiveDate !== today){
    progress.streak = progress.lastActiveDate === yesterdayISO() ? progress.streak + 1 : 1;
    progress.lastActiveDate = today;
  }
  progress.xp += points;
  progress.logs.unshift({ date:new Date().toISOString(), type, note, points });
  progress.logs = progress.logs.slice(0,80);
}
function completeMission(id){
  if(progress.completedTodayDate !== todayISO()){
    progress.completedTodayDate = todayISO();
    progress.completedToday = {};
  }
  progress.completedToday[id] = true;
}
function getNextMission(){
  if(progress.level === 'Not set') return { title:'Start Here', text:'Finish the level check and save your plan.', view:'start' };
  const next = missionSteps.find(step => !progress.completedToday[step.id]);
  return next ? { title:next.title, text:next.action, view:next.view, missionId:next.id } : { title:'Mission complete', text:'Great work. Review or repeat your weakest skill.', view:'review' };
}
function go(view){
  $$('.view').forEach(section => section.classList.toggle('active', section.id === `view-${view}`));
  $$('.nav-link,.bottom-link').forEach(btn => btn.classList.toggle('active', btn.dataset.go === view));
  closeMenu();
  window.scrollTo({ top:0, behavior:'smooth' });
}
function closeMenu(){
  $('#sideNav').classList.remove('open');
  $('#menuButton').setAttribute('aria-expanded','false');
  $('#navOverlay').hidden = true;
}
function bindNavigation(){
  $$('[data-go]').forEach(btn => btn.addEventListener('click', event => { event.preventDefault(); go(btn.dataset.go); }));
  $('#menuButton').addEventListener('click', () => {
    const open = $('#sideNav').classList.toggle('open');
    $('#menuButton').setAttribute('aria-expanded', String(open));
    $('#navOverlay').hidden = !open;
  });
  $('#navOverlay').addEventListener('click', closeMenu);
  $('#continueButton').addEventListener('click', startNextActivity);
  $('#startNextButton').addEventListener('click', startNextActivity);
}
function startNextActivity(){
  const next = getNextMission();
  if(next.missionId) completeMission(next.missionId);
  saveProgress();
  go(next.view);
}

function renderDashboard(){
  const next = getNextMission();
  $('#accountPill').textContent = currentUser === STORE.guest ? 'Guest' : (progress.name || currentUser);
  $('#dashLevel').textContent = progress.level || 'Not set';
  $('#dashSupport').textContent = `Support language: ${supportLabel()}`;
  $('#nextTitle').textContent = next.title;
  $('#nextText').textContent = next.text;
  $('#levelMeter').style.width = `${Math.min(100, Math.round(progress.xp / 8))}%`;
  $('#missionTrack').innerHTML = missionSteps.map((step,index) => {
    const done = Boolean(progress.completedToday[step.id]);
    return `<article class="mission-card ${done ? 'done' : ''}">
      <div><span class="step-number">${index+1}</span> <span class="tag">${step.time}</span><h3>${step.title}</h3><p>${step.action}</p></div>
      <button class="${done ? 'secondary' : 'primary'}" type="button" data-mission="${step.id}" data-view="${step.view}">${done ? 'Review' : 'Start'}</button>
    </article>`;
  }).join('');
  $$('[data-mission]').forEach(button => button.addEventListener('click', () => {
    completeMission(button.dataset.mission);
    saveProgress();
    go(button.dataset.view);
  }));
  const due = getDueCards().length;
  const todayDone = missionSteps.filter(s => progress.completedToday[s.id]).length;
  $('#dashboardStats').innerHTML = [
    ['XP', progress.xp, 'Practice points'],
    ['Streak', `${progress.streak} day${progress.streak === 1 ? '' : 's'}`, 'Daily practice streak'],
    ['Mission', `${todayDone}/5`, 'Tasks completed today'],
    ['Due', due, 'Review cards due']
  ].map(([title,value,label]) => `<article class="stat-card"><p class="eyebrow">${title}</p><strong>${value}</strong><p>${label}</p></article>`).join('');
  $('#weekPlan').innerHTML = weekPlan.map(([day,task]) => `<div class="week-day"><strong>${day}</strong><span>${task}</span></div>`).join('');
  const quick = $('#quickGuideGrid');
  if(quick){
    quick.innerHTML = quickGuides.map(item => `<button class="quick-guide-card" type="button" data-quick-go="${item.view}"><strong>${escapeHTML(item.title)}</strong><span>${escapeHTML(item.text)}</span></button>`).join('');
    $$('[data-quick-go]', quick).forEach(btn => btn.addEventListener('click', () => go(btn.dataset.quickGo)));
  }
}

function renderStart(){
  $('#startSteps').innerHTML = startSteps.map((step,index) => `<article class="step-card ${progress.startCompleted[step.id] ? 'done' : ''}"><span class="step-number">${index+1}</span><h3>${step.title}</h3><p>${step.text}</p></article>`).join('');
  $('#levelChecklist').innerHTML = levelStatements.map((item,index) => `<label class="check-option"><input type="checkbox" value="${item.level}" data-level-index="${index}"><span><strong>${item.level}</strong> · ${item.text}</span></label>`).join('');
  $$('[data-level-index]').forEach(box => box.addEventListener('change', updateLevelResult));
  $('#goalGrid').innerHTML = goals.map(goal => `<article class="goal-card ${progress.goal === goal.id ? 'active' : ''}" role="button" tabindex="0" data-goal="${goal.id}"><h3>${goal.title}</h3><p>${goal.text}</p></article>`).join('');
  $$('.goal-card').forEach(card => {
    const select = () => { progress.goal = card.dataset.goal; progress.startCompleted.goal = true; saveProgress(); renderStart(); };
    card.addEventListener('click', select);
    card.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' ') select(); });
  });
  $('#supportLanguageSelect').value = progress.supportLanguage || 'both';
  $('#goalReason').value = progress.reason || '';
}
function updateLevelResult(){
  const checked = $$('[data-level-index]:checked').map(box => box.value);
  if(!checked.length){
    $('#levelResult').textContent = 'Select statements to estimate your level.';
    delete $('#levelResult').dataset.suggested;
    return;
  }
  const weights = { A1:1, A2:2, B1:3, B2:4, C1:5 };
  const avg = checked.reduce((sum,level) => sum + weights[level],0) / checked.length;
  const suggested = avg < 1.7 ? 'A1' : avg < 2.7 ? 'A2' : avg < 3.7 ? 'B1' : avg < 4.6 ? 'B2' : 'C1';
  $('#levelResult').dataset.suggested = suggested;
  $('#levelResult').innerHTML = `<strong>Suggested level: ${suggested}</strong><br>Study one level above your comfort zone, but keep speaking tasks simple and repeatable.`;
}
function bindStartEvents(){
  $('#saveLevelButton').addEventListener('click', () => {
    const suggested = $('#levelResult').dataset.suggested || 'A2';
    progress.level = suggested;
    progress.startCompleted.level = true;
    recordActivity(5,'level',`Saved level ${suggested}`);
    completeMission('lesson');
    saveProgress();
    toast(`Level saved: ${suggested}`);
  });
  $('#savePlanButton').addEventListener('click', () => {
    progress.reason = $('#goalReason').value.trim();
    progress.supportLanguage = $('#supportLanguageSelect').value;
    progress.startCompleted.support = true;
    progress.startCompleted.routine = true;
    progress.startCompleted.save = true;
    recordActivity(5,'plan',`Saved goal: ${progress.goal}`);
    saveProgress();
    toast('Learning plan saved.');
    go('dashboard');
  });
  $('#supportLanguageSelect').addEventListener('change', event => { progress.supportLanguage = event.target.value; saveProgress(); renderLessons(); renderSpeakingPrompt(); });
  $('#goalReason').addEventListener('input', event => { progress.reason = event.target.value; saveProgress(false); });
}

function supportHTML(item){
  const mode = progress.supportLanguage || 'both';
  if(mode === 'english') return '';
  const tagalog = `<p><strong>Tagalog:</strong> ${escapeHTML(item.tagalog || 'Same idea, but English needs a clear subject and verb.')}</p>`;
  const bisaya = `<p><strong>Bisaya:</strong> ${escapeHTML(item.bisaya || 'Parehas nga idea, pero English kinahanglan klaro ang subject ug verb.')}</p>`;
  if(mode === 'tagalog') return `<div class="language-notes">${tagalog}</div>`;
  if(mode === 'bisaya') return `<div class="language-notes">${bisaya}</div>`;
  return `<div class="language-notes">${tagalog}${bisaya}</div>`;
}
function renderLessons(){
  const query = ($('#lessonSearch')?.value || '').trim().toLowerCase();
  const filtered = lessons.filter(item => (lessonFilter === 'all' || item.category === lessonFilter) && JSON.stringify(item).toLowerCase().includes(query));
  $('#lessonGrid').innerHTML = filtered.map(item => `<article class="card lesson-card">
    <p class="eyebrow">${escapeHTML(item.category)}</p><h2>${escapeHTML(item.title)}</h2>
    <p class="rule">${escapeHTML(item.rule)}</p><p>${escapeHTML(item.explain)}</p>
    <div class="before-after"><div class="before"><strong>Before:</strong> ${escapeHTML(item.before)}</div><div class="after"><strong>Better:</strong> ${escapeHTML(item.after)}</div></div>
    <div class="result-box"><strong>Practice:</strong> ${escapeHTML(item.practice)}</div>${supportHTML(item)}
    <div class="button-row wrap" style="margin-top:12px"><button class="secondary" type="button" data-say="${escapeHTML(item.practice)}">Hear example</button><button class="primary" type="button" data-add-lesson-card="${escapeHTML(item.title)}">Add to review</button></div>
  </article>`).join('') || '<article class="card"><h2>No lessons found</h2><p>Try another search term.</p></article>';
  $$('[data-say]').forEach(btn => btn.addEventListener('click', () => speakText(btn.dataset.say)));
  $$('[data-add-lesson-card]').forEach(btn => btn.addEventListener('click', () => {
    const lesson = lessons.find(l => l.title === btn.dataset.addLessonCard);
    if(lesson){ addCustomReview(`Lesson: ${lesson.title}`, lesson.practice); }
  }));
}
function bindLessons(){
  $$('.tab').forEach(tab => tab.addEventListener('click', () => {
    $$('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    lessonFilter = tab.dataset.lessonFilter;
    renderLessons();
  }));
  $('#lessonSearch').addEventListener('input', renderLessons);
}

function setQuizMode(mode){
  currentQuizMode = mode;
  quizScore = { correct:0, total:0 };
  currentQuiz = null;
  $$('.quiz-type').forEach(btn => btn.classList.toggle('active', btn.dataset.quizMode === mode));
  $('#quizModeLabel').textContent = $('.quiz-type.active')?.textContent || 'Quiz';
  $('#quizScorePill').textContent = 'Score: 0/0';
  $('#quizQuestion').textContent = 'Click New question to begin.';
  $('#quizOptions').innerHTML = '';
  $('#quizFeedback').textContent = 'Feedback will appear here.';
  $('#quizHint').textContent = 'Teacher hint will appear here.';
  $('#dictationBox').hidden = true;
}
function newQuizQuestion(){
  const pool = currentQuizMode === 'mixed' ? quizQuestions : quizQuestions.filter(q => q.mode === currentQuizMode);
  currentQuiz = pool[Math.floor(Math.random() * pool.length)];
  $('#quizQuestion').textContent = currentQuiz.q;
  $('#quizHint').textContent = currentQuiz.hint || '';
  $('#quizFeedback').textContent = 'Choose the best answer.';
  $('#dictationBox').hidden = currentQuiz.mode !== 'listening';
  $('#dictationInput').value = '';
  if(currentQuiz.mode === 'listening'){
    $('#quizOptions').innerHTML = '';
    $('#quizFeedback').textContent = 'Play the sentence, type what you hear, then check.';
    return;
  }
  $('#quizOptions').innerHTML = currentQuiz.options.map((option,index) => `<button type="button" data-option="${index}">${escapeHTML(option)}</button>`).join('');
  $$('#quizOptions button').forEach(btn => btn.addEventListener('click', () => chooseQuizOption(Number(btn.dataset.option))));
}
function chooseQuizOption(index){
  if(!currentQuiz) return;
  const correct = index === currentQuiz.answer;
  quizScore.total += 1;
  if(correct) quizScore.correct += 1;
  $$('#quizOptions button').forEach((button,idx) => {
    button.disabled = true;
    button.classList.toggle('correct', idx === currentQuiz.answer);
    button.classList.toggle('wrong', idx === index && !correct);
  });
  $('#quizFeedback').innerHTML = `<strong>${correct ? 'Correct.' : 'Not yet.'}</strong> ${escapeHTML(currentQuiz.explain)}`;
  if(!correct){
    const selected = currentQuiz.options[index];
    const fixed = currentQuiz.options[currentQuiz.answer];
    addMistake(`Quiz: ${currentQuiz.q} / Your answer: ${selected}`, fixed, currentQuiz.explain, 'quiz', true);
  }
  $('#quizScorePill').textContent = `Score: ${quizScore.correct}/${quizScore.total}`;
}
function checkDictation(){
  if(!currentQuiz || currentQuiz.mode !== 'listening') return;
  const expected = normalizeText(currentQuiz.phrase);
  const typed = normalizeText($('#dictationInput').value);
  const correct = expected === typed;
  quizScore.total += 1;
  if(correct) quizScore.correct += 1;
  $('#quizFeedback').innerHTML = `<strong>${correct ? 'Correct.' : 'Close practice.'}</strong> Expected: “${escapeHTML(currentQuiz.phrase)}”`;
  if(!correct){ addMistake(`Dictation typed: ${$('#dictationInput').value || '(blank)'}`, currentQuiz.phrase, 'Listening practice: compare every word, then read the model aloud.', 'dictation', true); }
  $('#quizScorePill').textContent = `Score: ${quizScore.correct}/${quizScore.total}`;
}
function saveQuizSet(){
  if(!quizScore.total){ toast('Answer at least one question first.'); return; }
  const pct = Math.round((quizScore.correct / quizScore.total) * 100);
  progress.quizHistory.unshift({ date:new Date().toISOString(), mode:currentQuizMode, correct:quizScore.correct, total:quizScore.total, pct });
  progress.quizHistory = progress.quizHistory.slice(0,30);
  recordActivity(Math.max(5, quizScore.correct * 3), 'quiz', `${currentQuizMode} quiz: ${quizScore.correct}/${quizScore.total}`);
  completeMission('quiz');
  saveProgress();
  toast('Quiz set saved.');
}
function bindQuiz(){
  $$('.quiz-type').forEach(btn => btn.addEventListener('click', () => setQuizMode(btn.dataset.quizMode)));
  $('#newQuizButton').addEventListener('click', newQuizQuestion);
  $('#saveQuizButton').addEventListener('click', saveQuizSet);
  $('#playDictationButton').addEventListener('click', () => currentQuiz?.phrase && speakText(currentQuiz.phrase));
  $('#checkDictationButton').addEventListener('click', checkDictation);
}

function speakText(text){
  if(!('speechSynthesis' in window)){ toast('Text-to-speech is not supported in this browser.'); return; }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.88;
  window.speechSynthesis.speak(utterance);
}
function renderSpeakingPrompt(){
  $('#speakingCategory').textContent = currentSpeakingPrompt.category;
  $('#speakingPromptTitle').textContent = currentSpeakingPrompt.title;
  $('#speakingPromptText').textContent = currentSpeakingPrompt.prompt;
  $('#speakingSupport').textContent = currentSpeakingPrompt.support;
  updateSpeakingFeedback();
}
function newSpeakingPrompt(){
  currentSpeakingPrompt = speakingPrompts[Math.floor(Math.random() * speakingPrompts.length)];
  $('#speakingTranscript').value = '';
  renderSpeakingPrompt();
}
function updateTimerDisplay(){
  const m = String(Math.floor(timerRemaining / 60)).padStart(2,'0');
  const s = String(timerRemaining % 60).padStart(2,'0');
  $('#timerDisplay').textContent = `${m}:${s}`;
}
function startTimer(){
  clearInterval(timer);
  timerRemaining = 60;
  updateTimerDisplay();
  timer = setInterval(() => {
    timerRemaining -= 1;
    updateTimerDisplay();
    if(timerRemaining <= 0){ clearInterval(timer); toast('Time is up. Try round 2 faster and clearer.'); }
  },1000);
}
function startDictation(){
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!Recognition){ toast('Speech-to-text is not supported in this browser.'); return; }
  const recognition = new Recognition();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.onresult = event => {
    const text = event.results[0][0].transcript;
    $('#speakingTranscript').value = `${$('#speakingTranscript').value}\n${text}`.trim();
    updateSpeakingFeedback();
  };
  recognition.onerror = () => toast('Speech recognition failed. You can type your answer instead.');
  recognition.start();
}
async function toggleRecording(){
  if(mediaRecorder && mediaRecorder.state === 'recording'){
    mediaRecorder.stop();
    $('#recordAudioButton').textContent = 'Record';
    return;
  }
  if(!navigator.mediaDevices?.getUserMedia){ toast('Audio recording is not supported in this browser.'); return; }
  try{
    const stream = await navigator.mediaDevices.getUserMedia({ audio:true });
    audioChunks = [];
    mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.ondataavailable = e => audioChunks.push(e.data);
    mediaRecorder.onstop = () => {
      const blob = new Blob(audioChunks, { type:'audio/webm' });
      const player = $('#audioPlayback');
      player.src = URL.createObjectURL(blob);
      player.hidden = false;
      stream.getTracks().forEach(track => track.stop());
    };
    mediaRecorder.start();
    $('#recordAudioButton').textContent = 'Stop recording';
  }catch{
    toast('Microphone permission was blocked.');
  }
}
function updateSpeakingFeedback(){
  const text = $('#speakingTranscript')?.value || '';
  const words = text.trim().split(/\s+/).filter(Boolean);
  const tips = [];
  if(words.length < 20) tips.push({ type:'warn', text:'Add more detail. Try 3 sentences: main answer, reason, next step.' });
  else tips.push({ type:'good', text:`Good length for practice: ${words.length} words.` });
  if(!/\bbecause\b|\bso\b|\btherefore\b/i.test(text)) tips.push({ type:'warn', text:'Add one reason using “because” or “so.”' });
  else tips.push({ type:'good', text:'You included a reason/connection word.' });
  if(/\b(yesterday|earlier|last week)\b/i.test(text) && /\b(send|go|finish|make)\b/i.test(text)) tips.push({ type:'warn', text:'Check past tense after past time words: sent, went, finished, made.' });
  tips.push({ type:'good', text:'Pronunciation focus: speak slowly first; clarity before speed.' });
  $('#speakingFeedback').innerHTML = tips.map(t => `<div class="feedback-item ${t.type}">${escapeHTML(t.text)}</div>`).join('');
}
function saveSpeaking(){
  const text = $('#speakingTranscript').value.trim();
  if(!text){ toast('Write or dictate your speaking answer first.'); return; }
  const log = { date:new Date().toISOString(), prompt:currentSpeakingPrompt.title, text, scores:{ clarity:$('#scoreClarity').value, grammar:$('#scoreGrammar').value, confidence:$('#scoreConfidence').value } };
  progress.speakingHistory.unshift(log);
  progress.speakingHistory = progress.speakingHistory.slice(0,25);
  recordActivity(12,'speaking',currentSpeakingPrompt.title);
  completeMission('speaking');
  saveProgress();
  toast('Speaking log saved.');
}
function bindSpeaking(){
  $('#newSpeakingPromptButton').addEventListener('click', newSpeakingPrompt);
  $('#readSpeakingPromptButton').addEventListener('click', () => speakText(currentSpeakingPrompt.prompt));
  $('#startTimerButton').addEventListener('click', startTimer);
  $('#dictateButton').addEventListener('click', startDictation);
  $('#recordAudioButton').addEventListener('click', toggleRecording);
  $('#speakingTranscript').addEventListener('input', updateSpeakingFeedback);
  $('#saveSpeakingButton').addEventListener('click', saveSpeaking);
}

function writingStats(text){
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(Boolean).length;
  const polite = /\b(thank you|thanks|please|could you|may i|would you|i appreciate)\b/i.test(text);
  return { words, sentences, polite };
}
function checkWriting(text){
  const feedback = [];
  const lower = text.toLowerCase();
  const stats = writingStats(text);
  if(stats.words < 12) feedback.push({ type:'warn', text:'This is too short. Add purpose + detail + next step.' }); else feedback.push({ type:'good', text:`Good practice length: ${stats.words} words.` });
  if(!stats.polite) feedback.push({ type:'warn', text:'For work messages, add polite words like “could you,” “please,” or “thank you.”' }); else feedback.push({ type:'good', text:'Your tone has polite language.' });
  if(/\bi have concern\b/.test(lower)) feedback.push({ type:'warn', text:'Better: “I have a concern” or “I would like to clarify one concern.”' });
  if(/\bmany informations\b|\bmany information\b/.test(lower)) feedback.push({ type:'warn', text:'Use “a lot of information,” not “many information.”' });
  if(/\byesterday i send\b/.test(lower)) feedback.push({ type:'warn', text:'Use “Yesterday I sent…” because the time is finished.' });
  if(/\bshe work\b|\bhe work\b/.test(lower)) feedback.push({ type:'warn', text:'Use “she works” or “he works” in present simple.' });
  if(!/[.!?]$/.test(text.trim())) feedback.push({ type:'warn', text:'End your final sentence with punctuation.' }); else feedback.push({ type:'good', text:'Your final sentence has punctuation.' });
  return feedback;
}
function renderWritingStats(){
  const text = $('#writingInput').value;
  const stats = writingStats(text);
  $('#writingStats').textContent = `Words: ${stats.words} · Sentences: ${stats.sentences} · Tone: ${stats.polite ? 'polite' : 'needs checking'}`;
}
function renderWritingFeedback(){
  const text = $('#writingInput').value.trim();
  const feedback = text ? checkWriting(text) : [{ type:'warn', text:'Write a message first, then check it.' }];
  $('#writingFeedback').innerHTML = feedback.map(item => `<div class="feedback-item ${item.type}">${escapeHTML(item.text)}</div>`).join('');
  renderWritingStats();
}
function saveWriting(){
  const text = $('#writingInput').value.trim();
  if(!text){ toast('Write something first.'); return; }
  const stats = writingStats(text);
  progress.writingHistory.unshift({ date:new Date().toISOString(), words:stats.words, text });
  progress.writingHistory = progress.writingHistory.slice(0,25);
  recordActivity(12,'writing',`${stats.words} words written`);
  completeMission('writing');
  saveProgress();
  toast('Writing log saved.');
}
function bindWriting(){
  $('#writingTemplateSelect').innerHTML = Object.entries(writingTemplates).map(([key,value]) => `<option value="${key}">${escapeHTML(value.title)}</option>`).join('');
  $('#insertTemplateButton').addEventListener('click', () => { $('#writingInput').value = writingTemplates[$('#writingTemplateSelect').value].text; renderWritingFeedback(); });
  $('#checkWritingButton').addEventListener('click', renderWritingFeedback);
  $('#clearWritingButton').addEventListener('click', () => { $('#writingInput').value = ''; renderWritingFeedback(); });
  $('#writingInput').addEventListener('input', renderWritingStats);
  $('#saveWritingButton').addEventListener('click', saveWriting);
}

function getConversationLines(){ return conversationScenarios[$('#conversationScenario').value]?.lines || conversationScenarios.casual.lines; }
function addMessage(speaker,text){
  conversationLog.push({ speaker, text });
  $('#chatWindow').insertAdjacentHTML('beforeend', `<div class="msg ${speaker}"><small>${speaker === 'coach' ? 'Coach' : 'You'}</small>${escapeHTML(text)}</div>`);
  $('#chatWindow').scrollTop = $('#chatWindow').scrollHeight;
}
function startConversation(){
  conversationLog = [];
  conversationIndex = 0;
  $('#chatWindow').innerHTML = '';
  const scenario = conversationScenarios[$('#conversationScenario').value];
  addMessage('coach', scenario.lines[0]);
  addMessage('coach', `Teacher tip: ${scenario.tip}`);
}
function conversationTip(text){
  const tips = [];
  if(text.split(/\s+/).filter(Boolean).length < 5) tips.push('Add a little more detail.');
  if(!/\?/.test(text) && conversationIndex > 1) tips.push('Try asking one question back to keep the conversation going.');
  if(!/\bbecause\b|\bso\b|\band\b/i.test(text)) tips.push('Use one connector like because, so, or and.');
  return tips.length ? tips.join(' ') : 'Good. Your answer is clear enough for conversation practice.';
}
function sendChat(){
  const input = $('#chatInput');
  const text = input.value.trim();
  if(!text) return;
  addMessage('user', text);
  input.value = '';
  conversationIndex += 1;
  const lines = getConversationLines();
  const next = lines[conversationIndex] || 'Good practice. You can start a new conversation or save this one to your portfolio.';
  addMessage('coach', `Feedback: ${conversationTip(text)}`);
  addMessage('coach', `Better version idea: ${makeBetterConversationLine(text)}`);
  addMessage('coach', next);
}
function makeBetterConversationLine(text){
  if(text.split(/\s+/).length < 5) return `${text} because ___. How about you?`;
  if(!/\b(thank you|thanks|please|could|may i)\b/i.test(text) && $('#conversationScenario').value !== 'casual') return 'I understand. Let me check the details and update you as soon as possible.';
  return 'Keep your answer short, complete, and polite.';
}
function saveConversation(){
  if(conversationLog.length < 3){ toast('Practice a little more before saving.'); return; }
  progress.conversationHistory.unshift({ date:new Date().toISOString(), scenario:$('#conversationScenario').value, log:conversationLog });
  progress.conversationHistory = progress.conversationHistory.slice(0,20);
  recordActivity(10,'conversation',$('#conversationScenario').value);
  saveProgress();
  toast('Conversation saved.');
}
function bindConversation(){
  $('#conversationScenario').innerHTML = Object.entries(conversationScenarios).map(([key,value]) => `<option value="${key}">${escapeHTML(value.title)}</option>`).join('');
  $('#conversationScenario').addEventListener('change', startConversation);
  $('#newConversationButton').addEventListener('click', startConversation);
  $('#sendChatButton').addEventListener('click', sendChat);
  $('#chatInput').addEventListener('keydown', e => { if(e.key === 'Enter') sendChat(); });
  $('#speakLastCoachButton').addEventListener('click', () => {
    const last = [...conversationLog].reverse().find(m => m.speaker === 'coach');
    if(last) speakText(last.text.replace(/^Feedback:|^Better version idea:/,''));
  });
  $('#saveConversationButton').addEventListener('click', saveConversation);
}

function renderWordBank(){
  const query = ($('#wordSearch')?.value || '').trim().toLowerCase();
  const haystack = item => [item.en, item.tl, item.bi, item.cat, item.example, item.note].join(' ').toLowerCase();
  const rows = vocabulary.filter(item => (wordFilter === 'all' || item.cat === wordFilter) && haystack(item).includes(query));
  $('#wordTableBody').innerHTML = rows.map((item,index) => `<tr>
    <td><strong>${escapeHTML(item.en)}</strong><br><span class="tag">${escapeHTML(item.cat)}</span><br><span class="verified-badge">reviewed</span></td>
    <td>${escapeHTML(item.tl)}</td>
    <td>${escapeHTML(item.bi)}</td>
    <td><strong>Context checked</strong><br><span class="small-note">${escapeHTML(item.note || 'Use the example sentence to understand the meaning.')}</span></td>
    <td>${escapeHTML(item.example)}</td>
    <td><button class="secondary" type="button" data-word-index="${vocabulary.indexOf(rows[index])}">Add</button> <button class="ghost" type="button" data-speak-word="${escapeHTML(item.example)}">Hear</button> <button class="ghost" type="button" data-flag-word="${vocabulary.indexOf(rows[index])}">Flag</button></td>
  </tr>`).join('') || '<tr><td colspan="6">No words found.</td></tr>';
  $$('[data-word-index]').forEach(btn => btn.addEventListener('click', () => {
    const row = vocabulary[Number(btn.dataset.wordIndex)];
    addCustomReview(`Word: ${row.en} = ${row.tl} / ${row.bi}`, row.example);
  }));
  $$('[data-speak-word]').forEach(btn => btn.addEventListener('click', () => speakText(btn.dataset.speakWord)));
  $$('[data-flag-word]').forEach(btn => btn.addEventListener('click', () => {
    const row = vocabulary[Number(btn.dataset.flagWord)];
    progress.wordFlags = progress.wordFlags || [];
    progress.wordFlags.unshift({ date:new Date().toISOString(), word:row.en, tl:row.tl, bi:row.bi, note:row.note });
    progress.wordFlags = progress.wordFlags.slice(0,30);
    saveProgress();
    toast('Word flagged for checking in your account notes.');
  }));
}
function bindWordBank(){
  $('#wordSearch').addEventListener('input', renderWordBank);
  $$('[data-word-filter]').forEach(btn => btn.addEventListener('click', () => { wordFilter = btn.dataset.wordFilter; renderWordBank(); }));
}

function getAllCards(){ return [...reviewSeed, ...(progress.customCards || [])]; }
function ensureReviewState(id){
  if(!progress.review[id]) progress.review[id] = { box:0, due:todayISO() };
  return progress.review[id];
}
function getDueCards(){
  const today = todayISO();
  return getAllCards().filter(card => ensureReviewState(card.id).due <= today);
}
function renderReview(){
  $('#reviewMeta').textContent = `Due cards: ${getDueCards().length} · Total cards: ${getAllCards().length}`;
  const customCount = progress.customCards?.length || 0;
  $('#reviewHistory').innerHTML = `<div class="history-item">Personal cards: ${customCount}</div>` + getAllCards().slice(-4).map(card => `<div class="history-item">${escapeHTML(card.front)}</div>`).join('');
}
function studyReviewCard(){
  const due = getDueCards();
  const pool = due.length ? due : getAllCards();
  currentReviewCard = pool[Math.floor(Math.random() * pool.length)];
  $('#reviewFront').textContent = currentReviewCard.front;
  $('#reviewBack').textContent = currentReviewCard.back;
  $('#reviewBack').hidden = true;
  renderReview();
}
function showReviewAnswer(){ if(currentReviewCard) $('#reviewBack').hidden = false; }
function gradeReview(grade){
  if(!currentReviewCard){ toast('Study a card first.'); return; }
  const state = ensureReviewState(currentReviewCard.id);
  const days = { again:0, hard:1, good:Math.max(2,state.box+2), easy:Math.max(4,state.box+5) }[grade];
  const next = new Date();
  next.setDate(next.getDate()+days);
  state.box = grade === 'again' ? 0 : state.box + 1;
  state.due = next.toISOString().slice(0,10);
  recordActivity(4,'review',`${grade}: ${currentReviewCard.front}`);
  completeMission('review');
  saveProgress();
  studyReviewCard();
}
function addCustomReview(front,back){
  if(!front || !back){ toast('Add front and back first.'); return; }
  const card = { id:`c${Date.now()}${Math.random().toString(16).slice(2)}`, front, back };
  progress.customCards.push(card);
  ensureReviewState(card.id);
  recordActivity(3,'review-card',front);
  saveProgress();
  toast('Added to review deck.');
}
function bindReview(){
  $('#studyReviewButton').addEventListener('click', studyReviewCard);
  $('#showAnswerButton').addEventListener('click', showReviewAnswer);
  $$('[data-grade]').forEach(btn => btn.addEventListener('click', () => gradeReview(btn.dataset.grade)));
  $('#addCustomCardButton').addEventListener('click', () => {
    addCustomReview($('#customCardFront').value.trim(), $('#customCardBack').value.trim());
    $('#customCardFront').value = '';
    $('#customCardBack').value = '';
  });
  $('#resetReviewButton').addEventListener('click', () => {
    progress.review = {};
    getAllCards().forEach(card => ensureReviewState(card.id));
    saveProgress();
    toast('Review deck reset.');
  });
}

function supportLine(item){
  const mode = progress.supportLanguage || 'both';
  if(mode === 'english') return 'Use English first. Then say the model aloud three times.';
  if(mode === 'tagalog') return `Tagalog support: ${item.tagalog}`;
  if(mode === 'bisaya') return `Bisaya support: ${item.bisaya}`;
  return `Tagalog: ${item.tagalog} · Bisaya: ${item.bisaya}`;
}
function currentPracticePool(){ return practiceDrills[currentPracticeMode] || practiceDrills.sentence; }
function setPracticeMode(mode){
  currentPracticeMode = mode;
  $$('.practice-tabs .tab').forEach(btn => btn.classList.toggle('active', btn.dataset.practiceMode === mode));
  newPracticeItem(false);
}
function newPracticeItem(save=true){
  const pool = currentPracticePool();
  currentPracticeItem = pool[Math.floor(Math.random() * pool.length)];
  const labels = { sentence:'Sentence Builder', bridge:'Tagalog/Bisaya Bridge', pronunciation:'Pronunciation Clinic', fluency:'Fluency Loop' };
  $('#practiceModeLabel').textContent = labels[currentPracticeMode] || 'Practice';
  $('#practicePromptTitle').textContent = currentPracticeItem.title;
  $('#practicePromptBox').innerHTML = `<strong>Prompt:</strong><br>${escapeHTML(currentPracticeItem.cue)}`;
  $('#practiceSupportBox').textContent = supportLine(currentPracticeItem);
  $('#practiceAnswer').value = '';
  $('#practiceFeedback').textContent = 'Try first. Then check your answer against the model.';
  if(save) toast('New drill loaded.');
}
function checkPracticeAnswer(){
  if(!currentPracticeItem) newPracticeItem(false);
  const answer = $('#practiceAnswer').value.trim();
  const model = currentPracticeItem.answer;
  const similarity = answer ? Math.round(answerSimilarity(answer, model) * 100) : 0;
  const missing = importantWords(model).filter(word => !normalizeText(answer).includes(word));
  const tips = [];
  if(!answer) tips.push('Write or speak-type your answer first.');
  else if(similarity >= 75) tips.push('Good. Your answer is close to the model. Now read it aloud three times.');
  else tips.push('Compare your sentence with the model. Focus on verb tense, missing subject, and word order.');
  if(missing.length) tips.push(`Useful words to check: ${missing.slice(0,5).join(', ')}.`);
  tips.push(`Model: ${model}`);
  tips.push(`Teacher note: ${currentPracticeItem.note}`);
  $('#practiceFeedback').innerHTML = tips.map((tip,i) => `<div class="feedback-item ${i===0 && similarity>=75 ? 'good':'warn'}">${escapeHTML(tip)}</div>`).join('');
  if(answer && similarity < 70){ addMistake(answer, model, currentPracticeItem.note, 'practice', true); }
}
function importantWords(text){
  const stop = new Set(['i','you','he','she','it','we','they','a','an','the','to','for','and','or','by','is','am','are','was','were','be','this','that']);
  return normalizeText(text).split(' ').filter(w => w.length > 2 && !stop.has(w));
}
function answerSimilarity(a,b){
  const aw = new Set(importantWords(a));
  const bw = importantWords(b);
  if(!bw.length) return 0;
  return bw.filter(w => aw.has(w)).length / bw.length;
}
function savePractice(){
  if(!currentPracticeItem) newPracticeItem(false);
  const answer = $('#practiceAnswer').value.trim();
  progress.practiceHistory.unshift({ date:new Date().toISOString(), mode:currentPracticeMode, title:currentPracticeItem.title, answer, model:currentPracticeItem.answer });
  progress.practiceHistory = progress.practiceHistory.slice(0,30);
  addCustomReview(`Practice: ${currentPracticeItem.title}`, currentPracticeItem.answer);
  recordActivity(8,'practice',currentPracticeItem.title);
  saveProgress();
  toast('Practice saved and model added to review.');
}
function renderPractice(){
  if(!$('#practiceHistory')) return;
  $('#practiceHistory').innerHTML = (progress.practiceHistory || []).slice(0,5).map(item => `<div class="history-item">${new Date(item.date).toLocaleDateString()} · ${escapeHTML(item.mode)} · ${escapeHTML(item.title)}</div>`).join('') || '<div class="history-item">No practice saved yet.</div>';
}
function bindPractice(){
  $$('.practice-tabs .tab').forEach(btn => btn.addEventListener('click', () => setPracticeMode(btn.dataset.practiceMode)));
  $('#newPracticeButton').addEventListener('click', () => newPracticeItem(true));
  $('#checkPracticeButton').addEventListener('click', checkPracticeAnswer);
  $('#hearPracticeButton').addEventListener('click', () => currentPracticeItem && speakText(currentPracticeItem.answer));
  $('#savePracticeButton').addEventListener('click', savePractice);
}
function addMistake(mistake, correction, note='', source='manual', silent=false){
  if(!mistake || !correction) return;
  progress.mistakes = progress.mistakes || [];
  const key = `${normalizeText(mistake)}|${normalizeText(correction)}`;
  const exists = progress.mistakes.some(item => `${normalizeText(item.mistake)}|${normalizeText(item.correction)}` === key);
  if(exists) return;
  progress.mistakes.unshift({ id:`m${Date.now()}${Math.random().toString(16).slice(2)}`, date:new Date().toISOString(), mistake, correction, note, source, reviewed:false });
  progress.mistakes = progress.mistakes.slice(0,80);
  if(!silent){ recordActivity(4,'mistake',`Added correction: ${correction}`); saveProgress(); toast('Mistake added.'); }
  else { saveProgress(false); }
}
function renderMistakes(){
  if(!$('#mistakeList')) return;
  const items = progress.mistakes || [];
  $('#mistakeList').innerHTML = items.map(item => `<article class="mistake-item ${item.reviewed ? 'reviewed' : ''}">
    <small>${escapeHTML(item.source)} · ${new Date(item.date).toLocaleDateString()}</small>
    <p><strong>Mistake:</strong> ${escapeHTML(item.mistake)}</p>
    <p><strong>Better:</strong> ${escapeHTML(item.correction)}</p>
    <p class="muted"><strong>Note:</strong> ${escapeHTML(item.note || 'No note added.')}</p>
    <div class="button-row wrap"><button class="secondary" type="button" data-mistake-card="${item.id}">Add to review</button><button class="ghost" type="button" data-mistake-done="${item.id}">${item.reviewed ? 'Reviewed' : 'Mark reviewed'}</button></div>
  </article>`).join('') || '<p class="muted">No mistakes yet. Wrong quiz answers and practice corrections will appear here.</p>';
  $$('[data-mistake-card]').forEach(btn => btn.addEventListener('click', () => {
    const item = (progress.mistakes || []).find(m => m.id === btn.dataset.mistakeCard);
    if(item){ addCustomReview(`Fix: ${item.mistake}`, `${item.correction}\nNote: ${item.note || ''}`); item.reviewed = true; saveProgress(); }
  }));
  $$('[data-mistake-done]').forEach(btn => btn.addEventListener('click', () => {
    const item = (progress.mistakes || []).find(m => m.id === btn.dataset.mistakeDone);
    if(item){ item.reviewed = !item.reviewed; recordActivity(2,'mistake-review',item.correction); saveProgress(); }
  }));
}
function bindMistakes(){
  $('#addMistakeButton').addEventListener('click', () => {
    addMistake($('#mistakeInput').value.trim(), $('#correctionInput').value.trim(), $('#mistakeNoteInput').value.trim(), 'manual');
    $('#mistakeInput').value = ''; $('#correctionInput').value = ''; $('#mistakeNoteInput').value = '';
  });
  $('#clearMistakesButton').addEventListener('click', () => {
    progress.mistakes = [];
    saveProgress();
    toast('Mistake notebook cleared.');
  });
}

function renderProgress(){
  const totalQuiz = progress.quizHistory.reduce((sum,q) => sum + q.total, 0);
  const totalCorrect = progress.quizHistory.reduce((sum,q) => sum + q.correct, 0);
  const accuracy = totalQuiz ? Math.round((totalCorrect/totalQuiz)*100) : 0;
  $('#progressStats').innerHTML = [
    ['XP', progress.xp, 'Practice points'],
    ['Level', progress.level, 'Self-check level'],
    ['Quiz', `${accuracy}%`, `${totalCorrect}/${totalQuiz} correct`],
    ['Logs', progress.logs.length, 'Saved activities']
  ].map(([title,value,label]) => `<article class="stat-card"><p class="eyebrow">${title}</p><strong>${value}</strong><p>${label}</p></article>`).join('');
  const summary = [
    `English Proficiency Portfolio`,
    `Name: ${progress.name || currentUser}`,
    `Level: ${progress.level}`,
    `Goal: ${progress.goal}`,
    `Support language: ${supportLabel()}`,
    `XP: ${progress.xp}`,
    `Streak: ${progress.streak} day(s)`,
    `Quiz accuracy: ${accuracy}% (${totalCorrect}/${totalQuiz})`,
    `Speaking logs: ${progress.speakingHistory.length}`,
    `Writing logs: ${progress.writingHistory.length}`,
    `Conversation logs: ${progress.conversationHistory.length}`,
    `Practice drills: ${(progress.practiceHistory || []).length}`,
    `Grammar clinic logs: ${(progress.clinicHistory || []).length}`,
    `Shadowing logs: ${(progress.shadowHistory || []).length}`,
    `Mistake notebook: ${(progress.mistakes || []).length}`,

    `Review cards: ${getAllCards().length}`,
    `Goal note: ${progress.reason || 'Not written yet.'}`
  ].join('\n');
  $('#portfolioSummary').value = summary;
  $('#activityList').innerHTML = progress.logs.slice(0,18).map(log => `<div class="activity-item"><strong>${escapeHTML(log.type)}</strong> · ${escapeHTML(log.note)}<br><small>${new Date(log.date).toLocaleString()} · +${log.points} XP</small></div>`).join('') || '<p class="muted">No activity yet.</p>';
  $('#speakingHistory').innerHTML = progress.speakingHistory.slice(0,4).map(item => `<div class="history-item">${new Date(item.date).toLocaleDateString()} · ${escapeHTML(item.prompt)}</div>`).join('');
  $('#writingHistory').innerHTML = progress.writingHistory.slice(0,4).map(item => `<div class="history-item">${new Date(item.date).toLocaleDateString()} · ${item.words} words</div>`).join('');
}
function exportProgress(){
  const blob = new Blob([JSON.stringify({ user:currentUser, progress }, null, 2)], { type:'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `english-progress-${currentUser}-${todayISO()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
function importProgressFile(file){
  const reader = new FileReader();
  reader.onload = () => {
    try{
      const imported = JSON.parse(reader.result);
      progress = { ...defaultProgress(), ...(imported.progress || imported) };
      saveProgress();
      toast('Progress imported.');
    }catch{ toast('Could not import that JSON file.'); }
  };
  reader.readAsText(file);
}
function bindProgress(){
  $('#exportProgressButton').addEventListener('click', exportProgress);
  $('#importProgressButton').addEventListener('click', () => $('#importFile').click());
  $('#importFile').addEventListener('change', e => e.target.files[0] && importProgressFile(e.target.files[0]));
  $('#copySummaryButton').addEventListener('click', async () => {
    try{ await navigator.clipboard.writeText($('#portfolioSummary').value); toast('Portfolio summary copied.'); }
    catch{ $('#portfolioSummary').select(); document.execCommand('copy'); toast('Portfolio summary copied.'); }
  });
}

async function signup(){
  const name = $('#accountName').value.trim();
  const email = $('#accountEmail').value.trim().toLowerCase();
  const password = $('#accountPassword').value;
  if(!email || !password){ toast('Enter email/username and password.'); return; }
  const accounts = getAccounts();
  if(accounts[email]){ toast('Account already exists. Log in instead.'); return; }
  accounts[email] = { name: name || email, hash: await hashPassword(password), created:new Date().toISOString() };
  saveAccounts(accounts);
  currentUser = email;
  localStorage.setItem(STORE.current, currentUser);
  progress = { ...defaultProgress(), name:name || email, email };
  saveProgress();
  $('#accountFeedback').textContent = `Signed up as ${name || email}. Progress now saves to this local account.`;
  toast('Account created.');
}
async function login(){
  const email = $('#accountEmail').value.trim().toLowerCase();
  const password = $('#accountPassword').value;
  const accounts = getAccounts();
  if(!accounts[email]){ toast('Account not found. Sign up first.'); return; }
  if(accounts[email].hash !== await hashPassword(password)){ toast('Wrong password.'); return; }
  currentUser = email;
  localStorage.setItem(STORE.current, currentUser);
  progress = loadProgress();
  progress.name = progress.name === 'Guest' ? accounts[email].name : progress.name;
  saveProgress();
  $('#accountFeedback').textContent = `Logged in as ${progress.name || email}.`;
  toast('Logged in.');
}
function logout(){
  currentUser = STORE.guest;
  localStorage.setItem(STORE.current, currentUser);
  progress = loadProgress();
  saveProgress();
  $('#accountFeedback').textContent = 'Logged out. Guest progress is saved in this browser only.';
  toast('Logged out.');
}
function bindAccount(){
  $('#signupButton').addEventListener('click', signup);
  $('#loginButton').addEventListener('click', login);
  $('#logoutButton').addEventListener('click', logout);
  $('#toggleFirebaseNotesButton').addEventListener('click', () => {
    $('#firebaseNotes').hidden = !$('#firebaseNotes').hidden;
    $('#toggleFirebaseNotesButton').textContent = $('#firebaseNotes').hidden ? 'Show setup notes' : 'Hide setup notes';
  });
}



function skillCounts(){
  const logs = progress.logs || [];
  return {
    review: logs.filter(l => String(l.type).includes('review')).length,
    lessons: logs.filter(l => String(l.type).includes('lesson')).length,
    quiz: (progress.quizHistory || []).length,
    speaking: (progress.speakingHistory || []).length,
    writing: (progress.writingHistory || []).length,
    conversation: (progress.conversationHistory || []).length,
    practice: (progress.practiceHistory || []).length,
    clinic: (progress.clinicHistory || []).length,
    shadowing: (progress.shadowHistory || []).length,
    mistakes: (progress.mistakes || []).length
  };
}
function coachRecommendation(){
  if(progress.level === 'Not set'){
    return {
      focus:'Start Here', title:'Set your level and goal first', text:'Your first step is to save your level, goal, and support language so the site can guide you better.',
      note:'Teacher note: A clear starting point prevents random study. Use Tagalog/Bisaya only to understand; produce your final answer in English.',
      actions:[['Open Start Here','start'], ['Take Mixed Quiz','quiz']]
    };
  }
  const due = getDueCards().length;
  if(due >= 3){
    return { focus:'Review due', title:'Review before learning new content', text:`You have ${due} review cards due. Study them first so useful phrases become automatic.`, note:'Teacher note: Short daily recall is better than long occasional reading.', actions:[['Study Review Cards','review'], ['Open Mistake Notebook','mistakes']] };
  }
  const counts = skillCounts();
  if(counts.mistakes >= 5 && counts.clinic < counts.mistakes / 2){
    return { focus:'Mistake repair', title:'Fix repeat grammar mistakes', text:'Your notebook has several corrections. Use the Grammar Clinic to repair one pattern today.', note:'Teacher note: Every repeated mistake needs a simple rule, a better example, and review.', actions:[['Open Grammar Clinic','clinic'], ['Open Mistake Notebook','mistakes'], ['Take Grammar Quiz','quiz']] };
  }
  const base = coachFocusNotes[progress.goal] || coachFocusNotes.speaking;
  return { focus:supportLabel(progress.supportLanguage), ...base };
}
function renderCoach(){
  if(!$('#view-coach')) return;
  const rec = coachRecommendation();
  $('#coachFocusLabel').textContent = rec.focus || 'Recommended focus';
  $('#coachMainTitle').textContent = rec.title;
  $('#coachMainText').textContent = rec.text;
  $('#coachTeacherNote').textContent = rec.note;
  $('#coachActionButtons').innerHTML = rec.actions.map(([label,view],i) => `<button class="${i===0?'primary':'secondary'}" type="button" data-coach-go="${view}">${escapeHTML(label)}</button>`).join('');
  $$('[data-coach-go]').forEach(btn => btn.addEventListener('click', () => go(btn.dataset.coachGo)));
  const counts = skillCounts();
  const max = Math.max(1, ...Object.values(counts).filter(v => typeof v === 'number'));
  const rows = [
    ['Speaking', counts.speaking + counts.shadowing], ['Writing', counts.writing], ['Grammar', counts.clinic + counts.mistakes], ['Quiz', counts.quiz], ['Conversation', counts.conversation], ['Review', counts.review]
  ];
  $('#skillBars').innerHTML = rows.map(([name,val]) => `<div class="skill-bar-row"><span>${name}</span><div><i style="width:${Math.min(100, Math.round((val/max)*100))}%"></i></div><strong>${val}</strong></div>`).join('');
  const plan = buildSevenDayPlan();
  $('#coachPlanGrid').innerHTML = plan.map(item => `<article class="plan-card"><span>${item.day}</span><h3>${item.title}</h3><p>${item.task}</p><button class="ghost" type="button" data-coach-go="${item.view}">Open</button></article>`).join('');
  $('#coachPlanText').value = plan.map(item => `${item.day}: ${item.title} — ${item.task}`).join('\n');
  $$('[data-coach-go]', $('#coachPlanGrid')).forEach(btn => btn.addEventListener('click', () => go(btn.dataset.coachGo)));
}
function buildSevenDayPlan(){
  const goal = progress.goal || 'speaking';
  const support = supportLabel(progress.supportLanguage);
  const goalTask = {
    speaking:'repeat one answer three times in the Speaking Lab', grammar:'finish one Grammar Clinic topic and quiz', writing:'write one message using Writing Coach', workplace:'practice one update/request/clarification', conversation:'complete one conversation simulator scenario'
  }[goal] || 'complete one speaking prompt';
  return [
    { day:'Day 1', title:'Reset your path', task:`Set level and support language (${support}), then ${goalTask}.`, view:'start' },
    { day:'Day 2', title:'Grammar repair', task:'Study one common Filipino English mistake and save one correction.', view:'clinic' },
    { day:'Day 3', title:'Fluency rhythm', task:'Do one shadowing script: listen, copy, repeat, reflect.', view:'shadowing' },
    { day:'Day 4', title:'Recall practice', task:'Take one mixed quiz and add wrong answers to the mistake notebook.', view:'quiz' },
    { day:'Day 5', title:'Real communication', task:'Practice a casual, work, customer, or interview conversation.', view:'conversation' },
    { day:'Day 6', title:'Writing clarity', task:'Write one short update or request and check it for structure.', view:'writing' },
    { day:'Day 7', title:'Review and portfolio', task:'Study due cards and copy your portfolio summary.', view:'progress' }
  ];
}
function bindCoach(){
  if(!$('#view-coach')) return;
  $('#refreshCoachButton').addEventListener('click', () => { renderCoach(); toast('Teacher recommendation refreshed.'); });
  $('#copyPlanButton').addEventListener('click', async () => {
    const text = $('#coachPlanText').value;
    try{ await navigator.clipboard.writeText(text); toast('7-day plan copied.'); }
    catch{ $('#coachPlanText').hidden = false; $('#coachPlanText').select(); document.execCommand('copy'); $('#coachPlanText').hidden = true; toast('7-day plan copied.'); }
  });
}

let currentClinicTopic = clinicTopics[0];
let currentClinicDrill = clinicTopics[0].drills[0];
function clinicSupport(topic){
  const mode = progress.supportLanguage || 'both';
  if(mode === 'english') return 'English support: Read the better sentence aloud three times and notice the pattern.';
  if(mode === 'tagalog') return `Tagalog support: ${topic.tagalog}`;
  if(mode === 'bisaya') return `Bisaya support: ${topic.bisaya}`;
  return `Tagalog: ${topic.tagalog} · Bisaya: ${topic.bisaya}`;
}
function setClinicTopic(id){
  currentClinicTopic = clinicTopics.find(t => t.id === id) || clinicTopics[0];
  $('#clinicTopicSelect').value = currentClinicTopic.id;
  $('#clinicLevelLabel').textContent = currentClinicTopic.level;
  $('#clinicTopicTitle').textContent = currentClinicTopic.title;
  $('#clinicRuleText').textContent = currentClinicTopic.rule;
  $('#clinicSupportText').textContent = clinicSupport(currentClinicTopic);
  $('#clinicWeakText').textContent = currentClinicTopic.weak;
  $('#clinicBetterText').textContent = currentClinicTopic.better;
  newClinicDrill(false);
}
function newClinicDrill(showToast=true){
  currentClinicDrill = currentClinicTopic.drills[Math.floor(Math.random()*currentClinicTopic.drills.length)];
  $('#clinicQuestionText').textContent = currentClinicDrill.q;
  $('#clinicOptions').innerHTML = currentClinicDrill.options.map((opt,i) => `<button class="option-button" type="button" data-clinic-answer="${i}">${escapeHTML(opt)}</button>`).join('');
  $('#clinicFeedback').textContent = 'Choose the best answer.';
  $$('[data-clinic-answer]').forEach(btn => btn.addEventListener('click', () => checkClinicAnswer(Number(btn.dataset.clinicAnswer))));
  if(showToast) toast('New grammar drill loaded.');
}
function checkClinicAnswer(index){
  const correct = index === currentClinicDrill.answer;
  $$('[data-clinic-answer]').forEach((btn,i) => {
    btn.classList.toggle('correct', i === currentClinicDrill.answer);
    btn.classList.toggle('wrong', i === index && !correct);
  });
  $('#clinicFeedback').innerHTML = `<strong>${correct ? 'Correct.' : 'Not yet.'}</strong> ${escapeHTML(currentClinicDrill.explain)}<br><span class="muted">Model: ${escapeHTML(currentClinicTopic.better)}</span>`;
  if(!correct){ addMistake(currentClinicDrill.options[index], currentClinicTopic.better, currentClinicDrill.explain, 'grammar clinic', true); }
}
function renderClinic(){
  if(!$('#view-clinic')) return;
  $('#clinicTopicSelect').innerHTML = clinicTopics.map(t => `<option value="${t.id}">${escapeHTML(t.title)}</option>`).join('');
  setClinicTopic((currentClinicTopic && currentClinicTopic.id) || clinicTopics[0].id);
}
function saveClinic(){
  progress.clinicHistory = progress.clinicHistory || [];
  progress.clinicHistory.unshift({ date:new Date().toISOString(), topic:currentClinicTopic.title, model:currentClinicTopic.better });
  progress.clinicHistory = progress.clinicHistory.slice(0,30);
  addCustomReview(`Grammar: ${currentClinicTopic.weak}`, currentClinicTopic.better);
  recordActivity(7,'grammar clinic',currentClinicTopic.title);
  saveProgress();
  toast('Grammar clinic saved.');
}
function bindClinic(){
  if(!$('#view-clinic')) return;
  $('#clinicTopicSelect').addEventListener('change', e => setClinicTopic(e.target.value));
  $('#newClinicDrillButton').addEventListener('click', () => newClinicDrill(true));
  $('#saveClinicButton').addEventListener('click', saveClinic);
}

let currentShadowScript = shadowingScripts[0];
function shadowSupport(script){
  const mode = progress.supportLanguage || 'both';
  if(mode === 'english') return 'English practice: Listen first, then copy rhythm and stress. Do not translate while speaking.';
  if(mode === 'tagalog') return `Tagalog support: ${script.tagalog}`;
  if(mode === 'bisaya') return `Bisaya support: ${script.bisaya}`;
  return `Tagalog: ${script.tagalog} · Bisaya: ${script.bisaya}`;
}
function renderShadowing(){
  if(!$('#view-shadowing')) return;
  $('#shadowScriptSelect').innerHTML = shadowingScripts.map(s => `<option value="${s.id}">${escapeHTML(s.title)}</option>`).join('');
  setShadowScript((currentShadowScript && currentShadowScript.id) || shadowingScripts[0].id);
  $('#shadowHistory').innerHTML = (progress.shadowHistory || []).slice(0,5).map(item => `<div class="history-item">${new Date(item.date).toLocaleDateString()} · ${escapeHTML(item.title)} · ${item.rounds}/3 rounds</div>`).join('') || '<div class="history-item">No shadowing logs yet.</div>';
}
function setShadowScript(id){
  currentShadowScript = shadowingScripts.find(s => s.id === id) || shadowingScripts[0];
  $('#shadowScriptSelect').value = currentShadowScript.id;
  $('#shadowCategory').textContent = currentShadowScript.category;
  $('#shadowTitle').textContent = currentShadowScript.title;
  $('#shadowScriptText').textContent = currentShadowScript.text;
  $('#shadowSupportText').textContent = shadowSupport(currentShadowScript);
  $$('[data-shadow-round]').forEach(box => box.checked = false);
  $('#shadowReflection').value = '';
}
function speakTextSlow(text){
  if(!('speechSynthesis' in window)){ toast('Text-to-speech is not supported in this browser.'); return; }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.72;
  window.speechSynthesis.speak(utterance);
}
function saveShadowing(){
  const rounds = $$('[data-shadow-round]:checked').length;
  const reflection = $('#shadowReflection').value.trim();
  progress.shadowHistory = progress.shadowHistory || [];
  progress.shadowHistory.unshift({ date:new Date().toISOString(), title:currentShadowScript.title, rounds, reflection });
  progress.shadowHistory = progress.shadowHistory.slice(0,30);
  addCustomReview(`Shadow: ${currentShadowScript.title}`, currentShadowScript.text);
  recordActivity(6 + rounds,'shadowing',currentShadowScript.title);
  completeMission('speaking');
  saveProgress();
  toast('Shadowing log saved.');
}
function bindShadowing(){
  if(!$('#view-shadowing')) return;
  $('#shadowScriptSelect').addEventListener('change', e => setShadowScript(e.target.value));
  $('#playShadowButton').addEventListener('click', () => speakText(currentShadowScript.text));
  $('#slowShadowButton').addEventListener('click', () => speakTextSlow(currentShadowScript.text));
  $('#copyShadowButton').addEventListener('click', async () => {
    try{ await navigator.clipboard.writeText(currentShadowScript.text); toast('Script copied.'); }
    catch{ toast('Copy not supported.'); }
  });
  $('#saveShadowButton').addEventListener('click', saveShadowing);
}

function renderAllDynamic(){
  renderDashboard();
  renderCoach();
  renderStart();
  renderLessons();
  renderClinic();
  renderWordBank();
  renderPractice();
  renderMistakes();
  renderReview();
  renderShadowing();
  renderProgress();
}
function bindGlobal(){
  $('#resetTodayButton').addEventListener('click', () => { progress.completedToday = {}; saveProgress(); toast('Today reset.'); });
}
function initReviewState(){ getAllCards().forEach(card => ensureReviewState(card.id)); saveProgress(false); }
function init(){
  initReviewState();
  bindNavigation();
  bindCoach();
  bindStartEvents();
  bindLessons();
  bindClinic();
  bindQuiz();
  bindSpeaking();
  bindShadowing();
  bindWriting();
  bindConversation();
  bindPractice();
  bindMistakes();
  bindWordBank();
  bindReview();
  bindProgress();
  bindAccount();
  bindGlobal();
  renderAllDynamic();
  renderSpeakingPrompt();
  renderWritingFeedback();
  startConversation();
  setPracticeMode('sentence');
  setQuizMode('mixed');
}

document.addEventListener('DOMContentLoaded', init);
