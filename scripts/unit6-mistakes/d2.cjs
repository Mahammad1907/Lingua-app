// Dərs 2 — “I am like”, “I not like”, “I likes”, “Yes, I like.”, “Yes, I am.”; imtinada səbəbi deməmək; səhv vəziyyət.
module.exports = (rejects) => {
  rejects('u6d2_c05', "No, thanks. I am not like milk.", true);
  rejects('u6d2_c05', 'No, thanks. I not like milk.', true);
  rejects('u6d2_c05', 'I no like milk.', true);
  rejects('u6d2_c05', 'No, thanks.', true);
  rejects('u6d2_c05', 'Yes, please.', true);
  rejects('u6d2_c09', 'I am like sugar.', true);
  rejects('u6d2_c09', 'I likes sugar.', true);
  rejects('u6d2_c09', 'Yes, please.', true);
  rejects('u6d2_c09', "No, thanks. I don't like sugar.", true);
  rejects('u6d2_c10', 'Yes, I like.');
  rejects('u6d2_c10', 'Yes, I am.');
  rejects('u6d2_c10', 'Yes, I am like juice.');
  rejects('u6d2_c10', "Yes, I don't."); // free yes/no (18 Dec 2026): “No, I don't.” is right now, a mixed answer is not
  rejects('u6d2_c10', "Yes, I do. I don't like juice.");
};
