// Bölmə 6 imtahanı — “Yes, please.” to a choice, “I not like milk”, “I hungry”, “It's all”, “Can I a salad”, “I full”, “My favorite food pizza”.
module.exports = (rejects) => {
  rejects('u6x_c02', 'Yes, please.', true);
  rejects('u6x_c02', 'Juice, please.', true); // free choice (18 Dec 2026, MENTIQ_AUDITI R21): both offered things are right, one not offered is not
  rejects('u6x_c04', 'I not like milk.', true);
  rejects('u6x_c04', 'I am not like milk.', true);
  rejects('u6x_c04', 'No, thanks.', true);
  rejects('u6x_c07', 'Yes, I do.', true);
  rejects('u6x_c07', 'I hungry.', true);
  rejects('u6x_c07', "Yes, I'm thirsty.", true);
  rejects('u6x_c09', "It's all, thanks.", true);
  rejects('u6x_c09', 'Yes.', true);
  rejects('u6x_c09', 'No.', true);
  rejects('u6x_c11', 'Can I a salad, please?');
  rejects('u6x_c11', 'Can I have an salad, please?');
  rejects('u6x_c13', 'I full.', true);
  rejects('u6x_c13', 'Yes, please.', true);
  rejects('u6x_c13', 'No, thanks.', true);
  rejects('u6x_c13', "No, thanks. I'm hungry.", true);
  rejects('u6x_c14', 'My favorite food pizza.');
  rejects('u6x_c14', 'Favorite food is pizza.');
  rejects('u6x_c14', 'My favorite drink is tea.');
};
