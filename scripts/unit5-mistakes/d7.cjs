// Dərs 7 — “I'm in home”, “I'm at the home”, “I at home”, “Where you are?”, “Where is you?”, “I have you umbrella”, “I have my umbrella” (onunku).
module.exports = (rejects, find, rejectsField) => {
  rejects('u5d7_c05', "I'm in home.");
  rejects('u5d7_c05', "I'm at the home.");
  rejects('u5d7_c05', 'I at home.');
  rejects('u5d7_c05', "I'm at work.");
  rejects('u5d7_c07', "I'm at the work.");
  rejects('u5d7_c07', "I'm in work.");
  rejects('u5d7_c07', "I'm at home.");
  rejects('u5d7_c07', "I'm at the cafe.");
  rejects('u5d7_c09', 'I have you umbrella!', true);
  rejects('u5d7_c09', 'I have my umbrella!', true);
  rejects('u5d7_c09', 'Here it is!', true);
  rejects('u5d7_c09', 'I have your key!', true);
  rejectsField('u5d7_c12', 'u5d7_c12a', "I'm in home.");
  rejectsField('u5d7_c12', 'u5d7_c12a', "I'm at the cafe.");
  rejectsField('u5d7_c12', 'u5d7_c12b', 'Where you are?');
  rejectsField('u5d7_c12', 'u5d7_c12b', 'Where is you?');
  rejectsField('u5d7_c12', 'u5d7_c12b', 'How are you?');
};
