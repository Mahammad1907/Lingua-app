// Bölmə 5 imtahanı — “It's book”, “It's Ilora”, “under chair”, “Here it is!” (cəm), “It's a blue”, “Give me…”, “I'm in home”, “I have you wallet”.
module.exports = (rejects) => {
  rejects('u5x_c02', "It's book.", true);
  rejects('u5x_c02', "It's an book.", true);
  rejects('u5x_c03', "No, it isn't. It's Ilora.");
  rejects('u5x_c03', "Yes, it is.");
  rejects('u5x_c05', "It's under chair.", true);
  rejects('u5x_c05', "It's on the chair.", true);
  rejects('u5x_c07', 'Here it is!', true);
  rejects('u5x_c09', "It's a blue.");
  rejects('u5x_c09', 'My phone blue.');
  rejects('u5x_c10', 'Give me a notebook.', true);
  rejects('u5x_c10', 'Can I have my notebook?', true);
  rejects('u5x_c12', "I'm in home.");
  rejects('u5x_c12', "I'm at work.");
  rejects('u5x_c12', "Yes, I'm at home.");
  rejects('u5x_c13', 'I have you wallet!', true);
  rejects('u5x_c13', 'Here it is!', true);
};
