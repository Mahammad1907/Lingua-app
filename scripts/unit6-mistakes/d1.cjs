// Dərs 1 — seçim sualına “Yes, please.”, “Please, coffee.”, quru “No.”, “No, thank.”, B4 sualına “Yes, I have.”.
module.exports = (rejects) => {
  rejects('u6d1_c02', 'Yes, I have.', true);
  rejects('u6d1_c02', 'Yes, it is.', true);
  rejects('u6d1_c02', "No, I don't.", true);
  rejects('u6d1_c02', 'Here it is!', true);
  rejects('u6d1_c06', 'Yes, please.', true);
  rejects('u6d1_c06', 'Please, coffee.', true);
  rejects('u6d1_c06', 'Coffee or tea.', true);
  rejects('u6d1_c10', 'Yes, juice, please.');
  rejects('u6d1_c10', 'Tea, please.'); // free choice (18 Dec 2026): juice or coffee are both right, a drink not offered is not
  rejects('u6d1_c11', 'No.', true);
  rejects('u6d1_c11', 'No, thank.', true);
  rejects('u6d1_c11', "No, I don't.", true);
  rejects('u6d1_c11', 'Yes, please.', true);
};
