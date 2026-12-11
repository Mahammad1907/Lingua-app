// Dərs 6 — “It delicious”, “I full”, “I have full”, quru “No.”, imtina əvəzinə “Yes”, “I'm hungry” (doyanda).
module.exports = (rejects) => {
  rejects('u6d6_c02', 'Yes, please.', true);
  rejects('u6d6_c02', 'Yes, please. I hungry.', true);
  rejects('u6d6_c04', 'It delicious!', true);
  rejects('u6d6_c04', 'Delicious!', true);
  rejects('u6d6_c08', 'No.');
  rejects('u6d6_c08', 'No, thanks. I have full.');
  rejects('u6d6_c08', 'Yes, I hungry.');
  rejects('u6d6_c11', 'No.', true);
  rejects('u6d6_c11', 'No, thanks.', true);
  rejects('u6d6_c11', 'No, thanks. I full.', true);
  rejects('u6d6_c11', "Yes, please. I'm full.", true);
  rejects('u6d6_c11', "No, thanks. I'm hungry.", true);
};
