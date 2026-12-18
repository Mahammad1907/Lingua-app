// Dərs 5 — “Can I a sandwich”, “I have a sandwich, please”, “an salad”, “Give me…”; “It's all”, yalnız “Yes.” / “No.”.
module.exports = (rejects, find, rejectsField) => {
  rejects('u6d5_c02', 'Yes, I do.', true);
  rejects('u6d5_c02', "Yes, I am. I'm thirsty.", true);
  rejects('u6d5_c07', "It's all, thanks.", true);
  rejects('u6d5_c07', 'Yes.', true);
  rejects('u6d5_c07', 'No.', true);
  rejects('u6d5_c07', 'That all, thanks.', true);
  rejectsField('u6d5_c11', 'u6d5_c11a', 'Juice, please.'); // free choice (18 Dec 2026): tea or coffee are both right
  rejectsField('u6d5_c11', 'u6d5_c11a', 'Yes, please.');
  rejectsField('u6d5_c11', 'u6d5_c11a', 'Please, tea.');
  rejectsField('u6d5_c11', 'u6d5_c11b', 'Can I a sandwich, please?');
  rejectsField('u6d5_c11', 'u6d5_c11b', 'I have a sandwich, please.');
  rejectsField('u6d5_c11', 'u6d5_c11b', 'Can I have an sandwich, please?');
  rejectsField('u6d5_c11', 'u6d5_c11b', 'Give me a sandwich.');
  rejects('u6d5_c12', 'Yes.', true);
  rejects('u6d5_c12', "That's all, thanks.", true);
  rejects('u6d5_c12', 'Yes, an salad, please.', true);
  rejects('u6d5_c12', 'Give me a salad.', true);
};
