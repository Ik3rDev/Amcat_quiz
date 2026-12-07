// Original practice content. The difficulty rises from B1 to B2+ across ten quizzes.
const item = (skill, prompt, options, answer, explanation, passage = '') =>
  ({ skill, prompt, options, answer, explanation, passage });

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
      item('Listening', 'What should Jordan bring?', ['A laptop', 'A printed ticket', 'A notebook', 'A passport'], 2, 'Nina asks Jordan to bring a notebook.')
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
      item('Listening', 'When will the train leave?', ['4:20', '4:40', '5:00', '5:20'], 1, 'The new departure time is four forty.')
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
      item('Listening', 'What time should attendees arrive?', ['9:30', '9:45', '10:00', '10:15'], 1, 'They should arrive fifteen minutes before the 10:00 start.')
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
      item('Listening', 'What should Emma add?', ['A chart', 'A new title', 'One more example', 'A longer introduction'], 2, 'The conclusion needs one more example.')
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
      item('Listening', 'When must the slides be uploaded?', ['Before 10:00', 'Before noon', 'By 3:00 p.m.', 'After the review'], 1, 'The instruction is to upload slides before noon.')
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
      item('Listening', 'What should the customer do if the item has not arrived by Friday?', ['Wait another week', 'Visit a store', 'Contact support with a reference number', 'Cancel the order online'], 2, 'The customer should contact support and quote the reference number.')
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
      item('Listening', 'What will be revised?', ['The survey', 'The return guide', 'The product price', 'The response policy'], 1, 'The speaker says the return guide will be revised next month.')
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
      item('Listening', 'What does the team recommend?', ['Canceling the program', 'Shortening the course', 'Running it again with more registration time', 'Changing the instructors'], 2, 'The team wants to run it again with a longer registration period.')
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
      item('Listening', 'Why should the team avoid broad conclusions?', ['The report is old', 'The increase varies by region', 'The survey was anonymous', 'The data is confidential'], 1, 'The increase is not consistent across regions.')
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
      item('Listening', 'What was true by the end of the month?', ['Requests were below the old level', 'Requests were at their highest', 'Customers had rejected the policy', 'No data was available'], 0, 'Requests had fallen below their previous level.')
    ]
  }
];
