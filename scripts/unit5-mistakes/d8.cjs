// Dərs 8 — Bölmə söhbəti: “Yes, I am” / “Yes, it's.” (Is this your…?), “Can I take…”, “Give me…”, “I'm at cafe”, “I'm in home”,
// “Is this your bag?” — yes / “My bag black”, “I have you pen”, “I have my pen” (onunku).
module.exports = (rejects, find, rejectsField) => {
  rejects('u5d8_c04', 'Yes, I am.', true);
  rejects('u5d8_c04', "Yes, it's.", true);
  rejects('u5d8_c04', 'Yes, he is.', true);
  rejects('u5d8_c04', "No, it isn't.", true);
  rejects('u5d8_c07', "I'm at cafe.");
  rejects('u5d8_c07', "I'm at home.");
  rejects('u5d8_c07', "I'm at work.");
  rejects('u5d8_c08', 'Give me a pen.', true);
  rejects('u5d8_c08', 'Can I take a pen?', true);
  rejects('u5d8_c08', 'Can I a pen, please?', true);
  rejects('u5d8_c08', 'Can I have pen?', true);
  rejects('u5d8_c08', 'Can I have my pen, please?', true);
  rejects('u5d8_c10', 'Yes, it is.');
  rejects('u5d8_c10', "No, it isn't.");
  rejects('u5d8_c10', "No, it isn't. My bag black.");
  rejects('u5d8_c10', "No, it isn't. It's a black.");
  rejects('u5d8_c10', "No, it isn't. My bag is white.");
  rejectsField('u5d8_c13', 'u5d8_c13a', "I'm in home.");
  rejectsField('u5d8_c13', 'u5d8_c13a', "I'm at the cafe.");
  rejectsField('u5d8_c13', 'u5d8_c13b', 'I have you pen!');
  rejectsField('u5d8_c13', 'u5d8_c13b', 'I have my pen!');
};
