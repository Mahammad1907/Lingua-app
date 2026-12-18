// Dərs 8 (bölmə söhbəti) — seçim sualına “Yes”, “Can I a…”, “It delicious”, “Yes, I am.” (Do you…?), “I full”,
// “My favorite drink tea”, “What your…”.
module.exports = (rejects, find, rejectsField) => {
  rejects('u6d8_c04', 'Yes, please.', true);
  rejects('u6d8_c04', 'Juice, please.', true); // free choice (18 Dec 2026, MENTIQ_AUDITI R21): both offered things are right, one not offered is not
  rejects('u6d8_c06', 'Can I a sandwich, please?', true);
  rejects('u6d8_c06', "That's all, thanks.", true);
  rejects('u6d8_c06', 'Yes.', true);
  rejects('u6d8_c08', 'Yes, I am. It delicious!', true);
  rejects('u6d8_c08', 'Yes, I do.', true);
  rejects('u6d8_c11', 'My favorite drink tea.', true);
  rejects('u6d8_c11', 'My favorite food is pizza.', true);
  rejects('u6d8_c12', 'No.');
  rejects('u6d8_c12', 'No, thanks. I full.');
  rejects('u6d8_c12', "Yes, I'm hungry.");
  rejectsField('u6d8_c13', 'u6d8_c13a', 'Yes, I am.');
  rejectsField('u6d8_c13', 'u6d8_c13b', 'What your favorite drink?');
  rejectsField('u6d8_c13', 'u6d8_c13b', "What's your favorite food?");
};
