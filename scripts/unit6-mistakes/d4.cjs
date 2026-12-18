// Dərs 4 — “I hungry”, “I have hungry”, “I'm hunger”; “Yes, I do.” (Are you…? sualına); seçim sualına “Yes”; cavabın yarısı.
module.exports = (rejects) => {
  rejects('u6d4_c03', 'I hungry.', true);
  rejects('u6d4_c03', 'I have hungry.', true);
  rejects('u6d4_c03', "I'm hunger.", true);
  rejects('u6d4_c07', 'Yes, please.', true);
  rejects('u6d4_c07', 'Yes, please. I hungry.', true);
  rejects('u6d4_c07', "Yes, please. I'm thirsty.", true);
  rejects('u6d4_c09', 'Yes, I do.');
  rejects('u6d4_c09', "Yes, I'm.");
  rejects('u6d4_c09', 'Yes, I have hungry.');
  rejects('u6d4_c10', 'Water, please.', true);
  rejects('u6d4_c10', "Coffee, please. I'm thirsty.", true); // free choice (18 Dec 2026, MENTIQ_AUDITI R21): both offered things are right, one not offered is not
  rejects('u6d4_c10', "Yes, please. I'm thirsty.", true);
  rejects('u6d4_c10', 'Water, please. I thirsty.', true);
  rejects('u6d4_c10', "Water, please. I'm hungry.", true);
};
