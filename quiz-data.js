// Original practice content. The difficulty rises from B1 to B2+ across ten quizzes.
const item = (skill, prompt, options, answer, explanation, passage = '', audio = 'main') =>
  ({ skill, prompt, options, answer, explanation, passage, audio });

window.QUIZZES = [
  {
    id: 1, level: 'B1', focus: 'Everyday communication',
    listening: 'Hi Jordan, this is Nina. The English workshop starts at nine fifteen tomorrow, not nine thirty. Please bring your notebook and meet us in Room Twelve.',
    repeat: 'The workshop starts at nine fifteen tomorrow morning.',
    questions: [
      item('Grammar', 'If it rains tomorrow, we ___ the meeting online.', ['have', 'will have', 'had', 'would have'], 1, 'The first conditional uses if + present simple and will + base verb.'),
      item('Grammar', 'I have lived in this city ___ three years.', ['since', 'during', 'for', 'from'], 2, 'Use for with a period of time, such as three years.'),
      item('Vocabulary', 'Please ___ the form before you leave.', ['submit', 'borrow', 'avoid', 'replace'], 0, 'Submit means to send or hand in a document.'),
      item('Reading', 'Why did the team move the meeting?', ['The room was unavailable', 'The manager was late', 'The project was canceled', 'The team needed more time'], 0, 'The notice says the original room was unavailable.', 'The team meeting will take place in Room 8 instead of Room 4 because Room 4 is unavailable. The time remains 2:00 p.m.'),
      item('Listening', 'What time does the workshop start?', ['9:00', '9:15', '9:30', '10:15'], 1, 'Nina corrects the time to nine fifteen.'),
      item('Listening', 'What should Jordan bring?', ['A laptop', 'A printed ticket', 'A notebook', 'A passport'], 2, 'Nina asks Jordan to bring a notebook.'),
      item('Vocabulary', 'The workshop time has changed, so please check the ___ schedule.', ['updated', 'borrowed', 'empty', 'usual'], 0, 'An updated schedule shows the most recent information.'),
      item('Reading', 'Why should students check the notice again before Tuesday?', ['The class might move rooms', 'The teacher is leaving', 'The course has ended', 'The homework is optional'], 0, 'The notice says the room may change and a final update will be posted on Monday.', 'The conversation class meets at 4:00 p.m. on Tuesday. It is currently booked in Room 6, but another group may need that room. The teacher will post the final room number on Monday afternoon. The time will stay the same.')
    ]
  },
  {
    id: 2, level: 'B1', focus: 'Plans and schedules',
    listening: 'Good afternoon. The train to Westfield is delayed by twenty minutes due to heavy rain. It will leave from Platform Five at four forty.',
    repeat: 'The train will leave from Platform Five at four forty.',
    questions: [
      item('Grammar', 'She ___ to the office when she saw the accident.', ['walks', 'was walking', 'has walked', 'will walk'], 1, 'Past continuous describes an action in progress when another event happened.'),
      item('Grammar', 'This is the colleague ___ helped me prepare the presentation.', ['which', 'where', 'who', 'whose'], 2, 'Who refers to a person in a relative clause.'),
      item('Vocabulary', 'A deadline is ___.', ['a final date for a task', 'a meeting room', 'a payment method', 'a type of document'], 0, 'A deadline is the latest date or time to finish something.'),
      item('Reading', 'When must applicants send the form?', ['By Monday', 'By Wednesday', 'By Friday', 'After Friday'], 2, 'The notice gives Friday as the deadline.', 'Applicants should email the completed form to the training office by Friday. Interviews will take place the following Wednesday.'),
      item('Listening', 'Why is the train delayed?', ['Heavy rain', 'Heavy traffic', 'A technical issue', 'A missing driver'], 0, 'The announcement says the delay is due to heavy rain.'),
      item('Listening', 'When will the train leave?', ['4:20', '4:40', '5:00', '5:20'], 1, 'The new departure time is four forty.'),
      item('Vocabulary', 'If you miss the train, you may need to ___ your journey.', ['reschedule', 'complete', 'describe', 'repeat'], 0, 'Reschedule means arrange a new time for something.'),
      item('Reading', 'Which applicant will receive an interview time?', ['One who sends the form by Friday', 'One who sends it on Saturday', 'One who arrives on Monday', 'One who calls after Wednesday'], 0, 'Only forms received by Friday are considered for Wednesday interviews.', 'The training office will interview applicants next Wednesday. To be considered, email your completed form by 5:00 p.m. on Friday. The office will send interview times on Monday. Forms that arrive after the deadline will be kept for the next round.')
    ]
  },
  {
    id: 3, level: 'B1+', focus: 'Workplace updates',
    listening: 'Hello team. Tomorrow’s customer service training has moved to the second floor. It begins at ten, and everyone should arrive fifteen minutes early to check in.',
    repeat: 'Everyone should arrive fifteen minutes early to check in.',
    questions: [
      item('Grammar', 'The report ___ yesterday afternoon.', ['finished', 'was finished', 'has finished', 'is finishing'], 1, 'Past passive uses was or were + past participle.'),
      item('Grammar', 'You ___ wear a badge in the building; it is a company rule.', ['might', 'must', 'could', 'would'], 1, 'Must expresses an obligation or rule.'),
      item('Vocabulary', 'Which word is closest to reliable?', ['temporary', 'dependable', 'expensive', 'unusual'], 1, 'Dependable means trustworthy or reliable.'),
      item('Reading', 'What changed about the event?', ['The date', 'The speaker', 'The room', 'The topic'], 2, 'The email changes the room from 101 to 204.', 'The guest lecture is still on Thursday at 3:00 p.m., but it will be held in Room 204 instead of Room 101. The speaker and topic are unchanged.'),
      item('Listening', 'Where will the training take place?', ['On the first floor', 'On the second floor', 'In the lobby', 'Online'], 1, 'The training has moved to the second floor.'),
      item('Listening', 'What time should attendees arrive?', ['9:30', '9:45', '10:00', '10:15'], 1, 'They should arrive fifteen minutes before the 10:00 start.'),
      item('Vocabulary', 'The new guide is more ___: each step is explained clearly.', ['detailed', 'temporary', 'urgent', 'private'], 0, 'Detailed means it includes enough information to explain each step.'),
      item('Reading', 'What should staff do before going to the new training room?', ['Check in at reception', 'Print the slides', 'Call the speaker', 'Wait on the first floor'], 0, 'The message directs staff to reception before they go upstairs.', 'Tomorrow’s training starts at 10:00 a.m. in Room 204 on the second floor. Staff should check in at reception by 9:45 a.m. Reception will give each person a visitor badge. After checking in, staff can go directly to the room; the trainer will have the materials ready.')
    ]
  },
  {
    id: 4, level: 'B1+', focus: 'Requests and explanations',
    listening: 'Hi Emma, I reviewed your draft. The introduction is clear, but the conclusion needs one more example. Please send me the revised version by Thursday evening.',
    repeat: 'The conclusion needs one more example before Thursday evening.',
    questions: [
      item('Grammar', 'Could you tell me where the interview ___?', ['is', 'does', 'it is', 'is it'], 0, 'Indirect questions use statement word order: where the interview is.'),
      item('Grammar', 'By the time I arrived, the meeting ___.', ['starts', 'had started', 'has started', 'will start'], 1, 'Past perfect marks an action completed before another past action.'),
      item('Vocabulary', 'To resolve a problem means to ___.', ['create it', 'ignore it', 'solve it', 'describe it'], 2, 'Resolve means to find a solution.'),
      item('Reading', 'Why can members borrow fewer books next week?', ['The library is closing', 'The policy is changing', 'There are no books left', 'Membership costs more'], 1, 'The message announces a temporary change to the borrowing limit.', 'Starting next Monday, library members may borrow three books at a time instead of five. The change is temporary while the collection is reorganized.'),
      item('Listening', 'Which part of the draft is already clear?', ['The introduction', 'The conclusion', 'The title', 'The references'], 0, 'The speaker says the introduction is clear.'),
      item('Listening', 'What should Emma add?', ['A chart', 'A new title', 'One more example', 'A longer introduction'], 2, 'The conclusion needs one more example.'),
      item('Vocabulary', 'The editor asked for a ___ version of the article, with fewer words.', ['shorter', 'later', 'formal', 'similar'], 0, 'A shorter version contains less text while keeping the main ideas.'),
      item('Reading', 'Why does the writer ask Emma to send only the final paragraph?', ['The rest of the draft is ready', 'The title is missing', 'The opening is too long', 'The whole draft was lost'], 0, 'The writer is satisfied with the other sections and needs to review only the revised ending.', 'Emma, the introduction and main section are ready for publication. The final paragraph still needs an example that connects it to the main idea. Please revise that paragraph and email it by Thursday evening. You do not need to send the full draft again.')
    ]
  },
  {
    id: 5, level: 'B2-', focus: 'Conditions and priorities',
    listening: 'Good morning. Because several team members are working remotely, the project review will be held online. The agenda has not changed, but please upload your slides before noon.',
    repeat: 'Please upload your slides before noon for the online review.',
    questions: [
      item('Grammar', 'If I ___ more time, I would review the data again.', ['have', 'had', 'will have', 'have had'], 1, 'The second conditional uses if + past simple and would + base verb.'),
      item('Grammar', 'Neither the supervisor nor the employees ___ available today.', ['is', 'was', 'are', 'be'], 2, 'With neither...nor, the verb agrees with the closest subject: employees.'),
      item('Vocabulary', 'If a task is urgent, it should be done ___.', ['eventually', 'immediately', 'rarely', 'quietly'], 1, 'Urgent means it requires prompt action.'),
      item('Reading', 'What is the main purpose of the email?', ['To cancel a course', 'To request feedback', 'To confirm a payment', 'To announce a holiday'], 1, 'The writer asks participants for comments before making a final decision.', 'We are deciding whether to extend the training program by one week. Before we make a final decision, please tell us which topics need more practice by Tuesday.'),
      item('Listening', 'Why will the review be online?', ['The office is closed', 'Some members are remote', 'The slides are incomplete', 'The agenda changed'], 1, 'Several team members are working remotely.'),
      item('Listening', 'When must the slides be uploaded?', ['Before 10:00', 'Before noon', 'By 3:00 p.m.', 'After the review'], 1, 'The instruction is to upload slides before noon.'),
      item('Vocabulary', 'We need to ___ the urgent requests before the routine ones.', ['prioritize', 'postpone', 'overlook', 'combine'], 0, 'Prioritize means give something attention before less important tasks.'),
      item('Reading', 'Why is the team collecting comments before extending the program?', ['To decide where extra time is needed', 'To replace every instructor', 'To reduce the number of sessions', 'To change the registration fee'], 0, 'The comments will show which topics need more practice before the team decides.', 'The training team could add one week to the program, but has not made a final decision. Participants have asked for more practice in some areas, while others say the current schedule is enough. The team wants written comments by Tuesday so any extra sessions can focus on the topics that need them most.')
    ]
  },
  {
    id: 6, level: 'B2-', focus: 'Accuracy and inference',
    listening: 'Thanks for calling. Your replacement item has been approved. It should arrive within three business days. If it has not arrived by Friday, contact us and quote reference number sixty eight forty two.',
    repeat: 'Your replacement should arrive within three business days.',
    questions: [
      item('Grammar', 'The proposal, along with the budget notes, ___ ready for review.', ['are', 'were', 'is', 'have'], 2, 'The main subject is proposal, so the singular verb is is.'),
      item('Grammar', 'I wish I ___ about the schedule change earlier.', ['know', 'knew', 'had known', 'will know'], 2, 'Wish + past perfect expresses regret about a past situation.'),
      item('Vocabulary', 'A concise explanation is ___.', ['short and clear', 'very emotional', 'hard to follow', 'full of examples'], 0, 'Concise means brief but clear.'),
      item('Reading', 'What can be inferred about the software update?', ['It is already installed', 'It will require a short interruption', 'It has been canceled', 'It affects only managers'], 1, 'The notice says the system will be unavailable during the update.', 'The new software update will be installed on Saturday between 8:00 and 9:00 a.m. During that hour, employees will not be able to access the booking system.'),
      item('Listening', 'What has been approved?', ['A refund', 'A replacement item', 'A new order', 'A delivery delay'], 1, 'The speaker says the replacement item has been approved.'),
      item('Listening', 'What should the customer do if the item has not arrived by Friday?', ['Wait another week', 'Visit a store', 'Contact support with a reference number', 'Cancel the order online'], 2, 'The customer should contact support and quote the reference number.'),
      item('Vocabulary', 'The delivery date is only an ___; it may change if the item is delayed.', ['estimate', 'instruction', 'invoice', 'approval'], 0, 'An estimate is an approximate amount or date, not a guarantee.'),
      item('Reading', 'What can the customer reasonably conclude about a Monday delivery?', ['It is possible but not guaranteed', 'It is guaranteed by the company', 'It has already been canceled', 'It requires another payment'], 0, 'The message gives an estimated window and says to contact support if the item is late.', 'Your replacement was approved on Wednesday. Deliveries usually take three business days, so it may arrive by Monday. This is an estimate rather than a guaranteed delivery date. If it has not arrived by the end of Monday, contact support with the reference number in your confirmation email.')
    ]
  },
  {
    id: 7, level: 'B2', focus: 'Professional communication',
    listening: 'After reviewing the survey, we found that most customers appreciated the faster response times. However, several asked for clearer instructions when returning a product. We will revise the return guide next month.',
    repeat: 'Several customers asked for clearer return instructions.',
    questions: [
      item('Grammar', 'Had we received the information sooner, we ___ the client earlier.', ['contact', 'will contact', 'would contact', 'would have contacted'], 3, 'This inverted third conditional describes an unreal past result.'),
      item('Grammar', 'The documents need ___ before they are sent to the client.', ['review', 'to review', 'reviewing', 'reviewed'], 2, 'Need + -ing can express a passive meaning: need reviewing.'),
      item('Vocabulary', 'A feasible plan is one that is ___.', ['possible to carry out', 'already finished', 'very expensive', 'easy to forget'], 0, 'Feasible means practical and possible.'),
      item('Reading', 'What is the writer concerned about?', ['The cost of new equipment', 'Unclear instructions for new staff', 'A late customer payment', 'The length of a meeting'], 1, 'The writer says the instructions may confuse people joining the team.', 'The current guide assumes that readers already know the internal system. New employees may struggle with the first three steps, so I suggest adding screenshots and a short example.'),
      item('Listening', 'What did most customers appreciate?', ['Lower prices', 'Faster response times', 'Longer opening hours', 'A new website'], 1, 'Most customers appreciated faster response times.'),
      item('Listening', 'What will be revised?', ['The survey', 'The return guide', 'The product price', 'The response policy'], 1, 'The speaker says the return guide will be revised next month.'),
      item('Vocabulary', 'A proposal is ___ when the team can carry it out with its current resources.', ['feasible', 'irrelevant', 'temporary', 'uncertain'], 0, 'Feasible means practical and possible with the resources available.'),
      item('Reading', 'Which change would best address the problem described?', ['Add examples to the first steps', 'Remove the return guide', 'Shorten the opening hours', 'Ask customers to call instead'], 0, 'Examples would clarify the steps that new staff currently find difficult.', 'The return guide works well for experienced staff, but new employees often call for help during the first few steps. Those steps refer to internal terms without explaining them. The team has little time to rewrite the whole guide, so it wants a small change that will help new staff quickly.')
    ]
  },
  {
    id: 8, level: 'B2', focus: 'Cause, effect, and tone',
    listening: 'Although the pilot program attracted fewer participants than expected, those who completed it reported strong improvements. The team recommends running it again with a longer registration period.',
    repeat: 'The team recommends a longer registration period next time.',
    questions: [
      item('Grammar', 'Not only ___ the issue, but she also suggested a solution.', ['she identified', 'did she identify', 'she did identify', 'identified she'], 1, 'After not only at the start of a sentence, use auxiliary-subject inversion.'),
      item('Grammar', 'The manager insisted that every form ___ before Friday.', ['is submitted', 'was submitted', 'be submitted', 'has submitted'], 2, 'Insist that can take the base verb in a formal recommendation or requirement.'),
      item('Vocabulary', 'To mitigate a risk means to ___.', ['make it worse', 'ignore it', 'reduce its impact', 'describe it in detail'], 2, 'Mitigate means to make something less severe.'),
      item('Reading', 'What is the writer’s tone?', ['Angry and demanding', 'Cautiously positive', 'Completely uninterested', 'Confused and uncertain'], 1, 'The writer notes a limitation but sees a reason to continue.', 'The trial did not meet its attendance target, but the participants gave encouraging feedback. We should examine the reasons for low attendance before deciding whether to expand it.'),
      item('Listening', 'What was below expectations?', ['Participant numbers', 'Final results', 'The budget', 'The course length'], 0, 'The pilot attracted fewer participants than expected.'),
      item('Listening', 'What does the team recommend?', ['Canceling the program', 'Shortening the course', 'Running it again with more registration time', 'Changing the instructors'], 2, 'The team wants to run it again with a longer registration period.'),
      item('Vocabulary', 'The results are promising, but the small group means we should be ___ about our claims.', ['cautious', 'certain', 'silent', 'unaware'], 0, 'Cautious means careful about conclusions when evidence is limited.'),
      item('Reading', 'Which statement best reflects the writer’s position?', ['Try the program again, then assess broader results', 'Expand it immediately to every department', 'Cancel it because attendance was low', 'Ignore feedback from participants'], 0, 'The writer sees value in another trial but wants stronger evidence before expansion.', 'Participants in the pilot reported useful gains, but only a small number completed it. A longer registration period may attract a more representative group next time. I recommend another trial before we make a decision about offering the program across the company.')
    ]
  },
  {
    id: 9, level: 'B2+', focus: 'Nuance and evidence',
    listening: 'The latest report suggests that satisfaction has improved overall, though the increase is not consistent across regions. We should avoid drawing broad conclusions until we have compared the regional data in more detail.',
    repeat: 'We should compare the regional data before drawing broad conclusions.',
    questions: [
      item('Grammar', 'No sooner had the update been released ___ users reported an error.', ['when', 'than', 'then', 'that'], 1, 'The fixed expression is no sooner...than.'),
      item('Grammar', 'If the figures had been verified, we ___ the report now.', ['publish', 'would publish', 'would have published', 'had published'], 1, 'This mixed conditional links an unreal past condition to a present result.'),
      item('Vocabulary', 'An inconclusive result is one that ___.', ['proves the theory', 'does not lead to a clear conclusion', 'is easy to understand', 'was expected'], 1, 'Inconclusive means the evidence is insufficient for a definite answer.'),
      item('Reading', 'Why does the writer advise caution?', ['The sample was too small', 'The results vary by department', 'The survey was canceled', 'The questions were translated'], 1, 'The overall pattern hides different outcomes across departments.', 'Overall productivity increased this quarter. However, the gains were concentrated in two departments, while three others remained unchanged. A single company-wide figure may therefore be misleading.'),
      item('Listening', 'What does the report suggest overall?', ['Satisfaction has improved', 'Satisfaction has fallen', 'Every region improved equally', 'Regional data is missing'], 0, 'The report suggests an overall improvement.'),
      item('Listening', 'Why should the team avoid broad conclusions?', ['The report is old', 'The increase varies by region', 'The survey was anonymous', 'The data is confidential'], 1, 'The increase is not consistent across regions.'),
      item('Vocabulary', 'The claim needs to be ___ because the data comes from only two regions.', ['qualified', 'repeated', 'hidden', 'approved'], 0, 'To qualify a claim is to limit it so that it accurately reflects the evidence.'),
      item('Reading', 'Which conclusion is most defensible from the evidence?', ['The change helped in some regions, but its overall effect remains uncertain', 'The change helped every region equally', 'The change failed in every region', 'Regional differences can be ignored'], 0, 'The data supports a limited finding, while missing and varied regional results prevent a broad conclusion.', 'After the new service process began, satisfaction rose in two regions and stayed almost unchanged in a third. The remaining regions have not yet reported complete data. The early figures are encouraging in some places, but the team has not checked whether other changes, such as staffing levels, also affected the results.')
    ]
  },
  {
    id: 10, level: 'B2+', focus: 'Final challenge',
    listening: 'We expected the revised policy to reduce support requests immediately. Instead, requests rose during the first week, probably because customers needed time to understand the changes. By the end of the month, requests had fallen below their previous level.',
    repeat: 'By the end of the month, requests had fallen below their previous level.',
    questions: [
      item('Grammar', 'Were the company to change its policy, customers ___ advance notice.', ['receive', 'received', 'would receive', 'had received'], 2, 'Were + subject + to is a formal second conditional inversion.'),
      item('Grammar', 'The findings are worth ___ even though the sample is limited.', ['consider', 'to consider', 'considering', 'considered'], 2, 'Worth is followed by the -ing form.'),
      item('Vocabulary', 'A discrepancy between two reports is ___.', ['a difference that needs explanation', 'a shared conclusion', 'a useful summary', 'a final decision'], 0, 'A discrepancy is an inconsistency or unexplained difference.'),
      item('Reading', 'Which conclusion is best supported by the passage?', ['The new process failed permanently', 'Early disruption does not necessarily predict the final outcome', 'All staff preferred the old process', 'The company removed the new process'], 1, 'The initial problem improved after staff became familiar with the process.', 'During the first two weeks of the new booking process, errors increased. After additional training, error rates fell below the level recorded under the old process. The team will continue monitoring the results.'),
      item('Listening', 'What happened during the first week?', ['Requests fell sharply', 'Requests stayed the same', 'Requests increased', 'The policy was withdrawn'], 2, 'Support requests rose during the first week.'),
      item('Listening', 'What was true by the end of the month?', ['Requests were below the old level', 'Requests were at their highest', 'Customers had rejected the policy', 'No data was available'], 0, 'Requests had fallen below their previous level.'),
      item('Vocabulary', 'The initial rise in requests was a ___ effect of the policy change, not the final trend.', ['temporary', 'unrelated', 'permanent', 'deliberate'], 0, 'Temporary describes an effect that lasts for a limited period.'),
      item('Reading', 'Which interpretation is best supported by the passage?', ['The later improvement followed training, but other causes remain possible', 'Training alone definitely caused the improvement', 'The first two weeks prove the new process failed', 'The old process was restored before errors fell'], 0, 'The passage links improvement with training but does not prove that training was the only cause.', 'Errors rose during the first two weeks of the new booking process. The team then offered extra training and simplified one screen in the software. Error rates fell below the old level by the end of the month. Because both changes happened close together, the team cannot yet say how much each one contributed.')
    ]
  }
];

// A second spoken passage adds listening variety. The four speaking prompts
// mirror common SVAR practice formats without claiming to reproduce the test.
const simulationExtras = [
  {
    audio: 'Hello, this is the training desk. Your speaking practice is on Wednesday at ten. Please arrive fifteen minutes early and bring your student card. The session will be in Room Six, not Room Nine.',
    questions: [
      ['When is the practice?', ['Tuesday at ten', 'Wednesday at ten', 'Wednesday at nine', 'Thursday at ten'], 1, 'The desk says Wednesday at ten.'],
      ['How early should students arrive?', ['Five minutes', 'Ten minutes', 'Fifteen minutes', 'Thirty minutes'], 2, 'Students should arrive fifteen minutes early.'],
      ['What should students bring?', ['A notebook', 'A passport', 'A student card', 'A printed form'], 2, 'The required item is a student card.'],
      ['Which room is correct?', ['Room Six', 'Room Nine', 'Room Ten', 'Room Fifteen'], 0, 'The speaker corrects the room to Room Six.']
    ],
    read: 'Please arrive fifteen minutes before the speaking session begins.',
    answer: 'What should a student do if the room number changes?',
    free: 'Describe a useful class you attended and explain what you learned.'
  },
  {
    audio: 'The morning train to the city is delayed by twenty minutes because of heavy rain. It will now leave from Platform Three at eight forty. Passengers with a connecting bus should speak to the station assistant.',
    questions: [
      ['What caused the delay?', ['A power failure', 'Heavy rain', 'A late driver', 'Track maintenance'], 1, 'Heavy rain caused the delay.'],
      ['How long is the delay?', ['Ten minutes', 'Fifteen minutes', 'Twenty minutes', 'Forty minutes'], 2, 'The train is delayed by twenty minutes.'],
      ['Where will the train leave?', ['Platform One', 'Platform Two', 'Platform Three', 'Platform Four'], 2, 'The revised platform is Three.'],
      ['Who should speak to the assistant?', ['All arriving passengers', 'People with a connecting bus', 'People buying tickets', 'People traveling tomorrow'], 1, 'The instruction concerns passengers with a connecting bus.']
    ],
    read: 'The revised departure time is eight forty on Platform Three.',
    answer: 'What should a passenger with a connecting bus do?',
    free: 'Describe a time when your travel plans changed and how you responded.'
  },
  {
    audio: 'Good afternoon. Tomorrow’s training starts at eleven instead of ten. Please check in at reception before going to the second floor. The trainer will provide the materials, so you do not need to print anything.',
    questions: [
      ['What is the new start time?', ['Nine', 'Ten', 'Eleven', 'Noon'], 2, 'The start moved from ten to eleven.'],
      ['Where should participants go first?', ['The second floor', 'Reception', 'The printer room', 'The lobby cafe'], 1, 'Participants should check in at reception.'],
      ['Who will provide the materials?', ['The trainer', 'Reception', 'Each participant', 'The manager'], 0, 'The trainer will provide the materials.'],
      ['What do participants need to print?', ['A badge', 'The agenda', 'The slides', 'Nothing'], 3, 'The message says nothing needs to be printed.']
    ],
    read: 'Participants should check in at reception before going upstairs.',
    answer: 'What should you do before going to the training room?',
    free: 'Explain how you would prepare for a training session at work.'
  },
  {
    audio: 'Emma, your revised introduction is ready, but the conclusion still needs an example. Please send only the final paragraph by Thursday at six. I will review it on Friday morning and then return the full draft.',
    questions: [
      ['Which section is ready?', ['The conclusion', 'The introduction', 'The references', 'The title'], 1, 'The introduction is ready.'],
      ['What does the conclusion need?', ['A chart', 'A title', 'An example', 'A quotation'], 2, 'The speaker asks for an example.'],
      ['What should Emma send?', ['The full draft', 'Only the final paragraph', 'The introduction', 'A list of sources'], 1, 'Only the final paragraph is requested.'],
      ['When will the speaker review it?', ['Thursday morning', 'Thursday evening', 'Friday morning', 'Friday evening'], 2, 'The review is planned for Friday morning.']
    ],
    read: 'The final paragraph needs an example before the draft is complete.',
    answer: 'Which part of the draft should Emma send, and when?',
    free: 'Describe how you would give constructive feedback on a colleague’s writing.'
  },
  {
    audio: 'The online project review will begin at two thirty. Please upload your slides by noon so the moderator can check them. If your connection fails, call the number in the meeting invitation. The agenda has not changed.',
    questions: [
      ['When does the review begin?', ['Noon', 'Two', 'Two thirty', 'Three'], 2, 'The meeting begins at two thirty.'],
      ['When should slides be uploaded?', ['Before ten', 'By noon', 'At two', 'After the review'], 1, 'Slides are due by noon.'],
      ['Who will check the slides?', ['The client', 'The moderator', 'The speaker', 'The manager'], 1, 'The moderator will check them.'],
      ['What should participants do if the connection fails?', ['Wait for an email', 'Upload the slides again', 'Call the invitation number', 'Cancel the review'], 2, 'They should call the number in the invitation.']
    ],
    read: 'Please upload the slides before noon for the online review.',
    answer: 'What should you do if your connection fails during the review?',
    free: 'Explain how you would prioritize two urgent tasks with the same deadline.'
  },
  {
    audio: 'Your replacement item was approved on Tuesday. Delivery normally takes three business days, but the date is an estimate. Keep your reference number ready. If the package has not arrived by Friday evening, contact support.',
    questions: [
      ['When was the replacement approved?', ['Monday', 'Tuesday', 'Thursday', 'Friday'], 1, 'It was approved on Tuesday.'],
      ['How long does delivery normally take?', ['One day', 'Two days', 'Three business days', 'One week'], 2, 'The normal period is three business days.'],
      ['Is the delivery date guaranteed?', ['Yes', 'Only for local orders', 'Only on Fridays', 'No, it is an estimate'], 3, 'The date is described as an estimate.'],
      ['When should the customer contact support?', ['Immediately', 'On Wednesday', 'If it is absent by Friday evening', 'After another week'], 2, 'The instruction is to contact support if it has not arrived by Friday evening.']
    ],
    read: 'The delivery date is an estimate rather than a guarantee.',
    answer: 'What should the customer have ready when contacting support?',
    free: 'Explain how you would handle a customer whose delivery is late.'
  },
  {
    audio: 'The customer survey shows faster responses were appreciated. However, many customers found the returns guide unclear. The service team will rewrite the first two steps this month and test the new wording with recent customers.',
    questions: [
      ['What did customers appreciate?', ['Lower prices', 'Faster responses', 'Longer hours', 'More products'], 1, 'Faster responses were appreciated.'],
      ['What was unclear?', ['The invoice', 'The returns guide', 'The store address', 'The survey'], 1, 'The returns guide was unclear.'],
      ['Which part will be rewritten?', ['The first two steps', 'The final page', 'The product list', 'The whole website'], 0, 'The team will rewrite the first two steps.'],
      ['Who will test the new wording?', ['New employees', 'Recent customers', 'The finance team', 'Delivery drivers'], 1, 'Recent customers will test the wording.']
    ],
    read: 'Clear return instructions can reduce unnecessary support calls.',
    answer: 'What change will the service team make to the returns guide?',
    free: 'Suggest two ways to make customer instructions clearer.'
  },
  {
    audio: 'Although the pilot group was smaller than expected, most participants reported progress. The team wants to run the course again with a longer registration period. It will compare the second group’s results before deciding whether to expand the program.',
    questions: [
      ['What was smaller than expected?', ['The budget', 'The pilot group', 'The classroom', 'The survey'], 1, 'The pilot group was smaller than expected.'],
      ['What did most participants report?', ['No change', 'Progress', 'Confusion', 'A delay'], 1, 'Most participants reported progress.'],
      ['What will change in the next trial?', ['The instructors', 'The registration period', 'The topic', 'The price'], 1, 'Registration will be open for longer.'],
      ['What happens before expansion is decided?', ['The course is canceled', 'The second group is compared', 'Every department joins', 'A new policy is published'], 1, 'The team will compare the second group’s results first.']
    ],
    read: 'A longer registration period may attract a more representative group.',
    answer: 'Why does the team want to repeat the pilot?',
    free: 'Discuss one advantage and one limitation of a small pilot program.'
  },
  {
    audio: 'The report shows satisfaction rose in two regions and stayed stable in a third. Figures from the remaining regions are incomplete. Because staffing also changed during the same period, the team cannot yet attribute the improvement to the new service process alone.',
    questions: [
      ['Where did satisfaction rise?', ['In one region', 'In two regions', 'In three regions', 'In every region'], 1, 'Satisfaction rose in two regions.'],
      ['What is incomplete?', ['The customer list', 'The staffing plan', 'Figures from other regions', 'The service process'], 2, 'Other regional figures are incomplete.'],
      ['What else changed?', ['Prices', 'Staffing', 'Opening hours', 'The survey questions'], 1, 'Staffing changed during the same period.'],
      ['What conclusion does the speaker reject?', ['Some areas improved', 'Data is incomplete', 'The process alone caused improvement', 'Further analysis is needed'], 2, 'The speaker says the process alone cannot yet be credited.']
    ],
    read: 'Incomplete regional data makes a broad conclusion premature.',
    answer: 'Why should the team avoid attributing the improvement to one cause?',
    free: 'Explain how you would present encouraging but incomplete results to a manager.'
  },
  {
    audio: 'The new booking process caused more errors in its first two weeks. After training and a simpler screen were introduced, errors dropped below the old level. The team will continue monitoring because it cannot tell which change had the greater effect.',
    questions: [
      ['What happened at first?', ['Errors fell', 'Errors rose', 'The process was canceled', 'Training ended'], 1, 'Errors rose during the first two weeks.'],
      ['What two changes followed?', ['Training and a simpler screen', 'More staff and longer hours', 'A refund and a survey', 'A new manager and a new price'], 0, 'The team added training and simplified a screen.'],
      ['What happened to errors afterward?', ['They stayed high', 'They fell below the old level', 'They disappeared completely', 'They were not measured'], 1, 'Errors fell below the previous level.'],
      ['What remains uncertain?', ['The dates', 'Which change had more effect', 'Whether errors occurred', 'Whether training was offered'], 1, 'The team cannot isolate the larger effect.']
    ],
    read: 'The team will monitor errors before drawing a final conclusion.',
    answer: 'Why can the team not identify the main cause of the improvement?',
    free: 'Summarize the results and explain what you would investigate next.'
  }
];

window.QUIZZES.forEach((quiz, index) => {
  const extra = simulationExtras[index];
  quiz.listeningExtra = extra.audio;
  quiz.questions.push(...extra.questions.map(([prompt, options, answer, explanation]) => item('Listening', prompt, options, answer, explanation, '', 'extra')));
  quiz.speaking = [
    { type: 'Repeat', prompt: 'Listen and repeat the sentence you hear.', phrase: quiz.repeat, maxSeconds: 25 },
    { type: 'Read aloud', prompt: 'Read the sentence on screen aloud.', phrase: extra.read, maxSeconds: 25 },
    { type: 'Short answer', prompt: extra.answer, phrase: '', maxSeconds: 30 },
    { type: 'Free speech', prompt: extra.free, phrase: '', maxSeconds: 60 }
  ];
});
