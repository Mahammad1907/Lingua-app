// Dərs 1 (1a, 1b) — “It's umbrella”, “It's a umbrella”, “What this?”, “This is pen”, “Who's this?” for a thing, “an pen”.
module.exports = (rejects) => {
  rejects('u5d1_c06', "It's pen.", true);
  rejects('u5d1_c06', "It's an pen.", true);
  rejects('u5d1_c09', 'This is phone.', true);
  rejects('u5d1_c09', "It's an phone.", true);
  rejects('u5d1_c09', 'Phone.', true);
  rejects('u5d1_c08', 'What this?');
  rejects('u5d1_c08', "Who's this?");
  rejects('u5d1_c21', 'What this?', true);
  rejects('u5d1_c21', "Who's this?", true);
  rejects('u5d1_c25', "It's umbrella.", true);
  rejects('u5d1_c25', "It's a umbrella.", true);
  rejects('u5d1_c26', 'umbrela');
  rejects('u5d1_c26', 'ambrella');
  rejects('u5d1_c27', "It's an cup.");
  rejects('u5d1_c27', "It's cup.");
  rejects('u5d1_c28', "It's bag.", true);
  rejects('u5d1_c28', "It's an bag.", true);
};
