function createTrafficSurveyForm() {
  var form = FormApp.create('Greater Male’ Traffic and Livability Survey');

  form.setDescription(
    'This survey supports an independent policy brief on traffic and livability in the Greater Male’ Region. ' +
    'It is not a government survey. Your answers are anonymous and will be reported only in aggregate. ' +
    'You may skip any question. By continuing, you agree to take part. This survey takes 3 to 5 minutes.'
  );

  try { form.setCollectEmail(false); } catch (e) {}
  try { form.setLimitOneResponsePerUser(false); } catch (e) {}
  form.setProgressBar(true);
  form.setShuffleQuestions(false);
  form.setConfirmationMessage(
    'Thank you. Your response will help identify the immediate actions needed to make Greater Male’ more livable. ' +
    'Please share the survey with others.'
  );

  form.addSectionHeaderItem()
    .setTitle('About this survey')
    .setHelpText(
      'This survey supports an independent policy brief on traffic and livability in the Greater Male’ Region. ' +
      'It is not a government survey. Your answers are anonymous and will be reported only in aggregate. ' +
      'You may skip any question.'
    );

  var q1 = form.addMultipleChoiceItem();
  q1.setTitle('1. Where do you live?')
    .setChoiceValues(['Male’', 'Hulhumale’', 'Villimale’', 'Another island', 'Prefer not to say'])
    .setRequired(false);

  var q2 = form.addMultipleChoiceItem();
  q2.setTitle('2. What is your main connection to the Greater Male’ Region?')
    .setChoiceValues(['Resident', 'Daily commuter', 'Student', 'Business owner or worker', 'Visitor'])
    .showOtherOption(true)
    .setRequired(false);

  var q3 = form.addMultipleChoiceItem();
  q3.setTitle('3. What is your main mode of transport on a typical weekday?')
    .setChoiceValues(['Walk', 'Bicycle', 'Motorcycle', 'Private car', 'Bus', 'Ferry', 'Taxi'])
    .showOtherOption(true)
    .setRequired(false);

  var q4 = form.addMultipleChoiceItem();
  q4.setTitle('4. How long is your one-way commute?')
    .setChoiceValues(['Under 15 minutes', '15–30 minutes', '30–45 minutes', '45–60 minutes', 'Over 60 minutes', 'Not applicable'])
    .setRequired(false);

  var q5 = form.addCheckboxItem();
  q5.setTitle('5. What are the biggest traffic problems you face?')
    .setHelpText('Select up to three.')
    .setChoiceValues([
      'Traffic congestion',
      'Illegal parking',
      'Lack of parking',
      'Unsafe driving',
      'Poor footpaths',
      'Motorcycle nuisance',
      'Heavy vehicles',
      'Unreliable public transport',
      'Taxi refusals or fare problems'
    ])
    .showOtherOption(true)
    .setRequired(false);

  var q6 = form.addMultipleChoiceItem();
  q6.setTitle('6. How often do you see illegal parking or vehicles blocking footpaths and roads?')
    .setChoiceValues(['Daily', 'Several times a week', 'Weekly', 'Rarely', 'Never'])
    .setRequired(false);

  var q7 = form.addScaleItem();
  q7.setTitle('7. How would you rate current enforcement of parking and traffic rules?')
    .setBounds(1, 5)
    .setLabels('Very poor', 'Very good')
    .setRequired(false);

  var q8 = form.addCheckboxItem();
  q8.setTitle('8. Which immediate measures should the city prioritise?')
    .setHelpText('Select up to three.')
    .setChoiceValues([
      'Night-time enforcement protocol',
      'Lower fines and community service',
      'Red tags for obvious violations',
      'Abandoned vehicle removal',
      'Resident parking permits',
      'Pedestrian-only streets',
      'App-based taxi metering and dispute resolution',
      'Motorcycle volume and parking',
      'Vertical motorcycle parking pilot',
      'Traffic warden corps',
      'Community service for road maintenance',
      'Heavy vehicle time windows',
      'Peak-hour loading rules',
      'State fleet consolidation'
    ])
    .showOtherOption(true)
    .setRequired(false);

  var q9 = form.addGridItem();
  q9.setTitle('9. How much do you support the following measures?')
    .setHelpText('1 = Strongly oppose, 2 = Oppose, 3 = Neutral, 4 = Support, 5 = Strongly support.')
    .setRows([
      'Relaxing minor parking enforcement at night (22:00–08:00)',
      'Lower fines plus community service for minor parking',
      'Red tags for obvious parking violations',
      'Paid resident parking permits',
      'Pedestrian-only streets',
      'App-based taxi metering with a maximum fare',
      'Vertical motorcycle parking at selected sites',
      'A civilian traffic warden corps funded from fines',
      'Community service for road maintenance',
      'Restricting heavy vehicles at peak times',
      'Pooling government vehicles',
      'Carpool and ride-sharing incentives'
    ])
    .setColumns(['1 = Strongly oppose', '2 = Oppose', '3 = Neutral', '4 = Support', '5 = Strongly support'])
    .setRequired(false);

  var q10 = form.addParagraphTextItem();
  q10.setTitle('10. What one action should the city take in the next 6 months?')
    .setHelpText('For example: clear a footpath, remove abandoned vehicles, fix taxi meters, or create a resident parking zone. Maximum 500 characters.')
    .setRequired(false);

  Logger.log('Edit URL: ' + form.getEditUrl());
  Logger.log('Published URL: ' + form.getPublishedUrl());
  return form;
}
