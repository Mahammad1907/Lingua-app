// Dərs 4 — “Where is my keys?”, “Where are my key?”, “They is”, cəm üçün “It's…”, “Here it is!” (cəm üçün), “Here are they!”,
// “in my bag” (İloranın çantası).
module.exports = (rejects) => {
  rejects('u5d4_c04', 'Where is my keys?', true);
  rejects('u5d4_c04', "Where's my keys?", true);
  rejects('u5d4_c04', 'Where are my key?', true);
  rejects('u5d4_c04', 'Where my keys?', true);
  rejects('u5d4_c08', 'Where is my books?');
  rejects('u5d4_c08', 'Where are my book?');
  rejects('u5d4_c10', 'Where is my shoes?', true);
  rejects('u5d4_c22', 'They is in your bag.', true);
  rejects('u5d4_c22', "It's in your bag.", true);
  rejects('u5d4_c26', 'Here it is!', true);
  rejects('u5d4_c26', 'Here are they!', true);
  rejects('u5d4_c28', "It's on the table.");
  rejects('u5d4_c28', 'They is on the table.');
  rejects('u5d4_c28', 'There on the table.');
  rejects('u5d4_c29', "It's in your bag.", true);
  rejects('u5d4_c29', "They're in my bag.", true);
  rejects('u5d4_c29', 'They is in your bag.', true);
};
