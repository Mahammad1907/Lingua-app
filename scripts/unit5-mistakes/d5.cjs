// Dərs 5 — “What color it is?”, “It's black color”, “My bag black”, “It's a black”, “Yes, it's blue.” (rəng səhv olanda).
module.exports = (rejects) => {
  rejects('u5d5_c08', 'What color it is?', true);
  rejects('u5d5_c08', "What's this?", true);
  rejects('u5d5_c10', "It's a white.");
  rejects('u5d5_c10', "It's white color.");
  rejects('u5d5_c10', "It's red.");
  rejects('u5d5_c21', "It's black color.", true);
  rejects('u5d5_c21', 'My bag black.', true);
  rejects('u5d5_c21', "It's a red.", true);
  rejects('u5d5_c24', 'It blue.', true);
  rejects('u5d5_c24', "It's green.", true);
  rejects('u5d5_c26', "Yes, it's red.");
  rejects('u5d5_c26', "No, it's a red.");
  rejects('u5d5_c28', "Yes, it's white.", true);
  rejects('u5d5_c28', "No, it's black.", true);
  rejects('u5d5_c28', "No, it isn't white.", true);
  rejects('u5d5_c28', "No, it's not white.", true);
  rejects('u5d5_c24', "Yes, it's blue.", true);
};
