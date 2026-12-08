// Dərs 2 — “It's Lamir.” / “It's Lamir cup.” (’s atılır), “the cup of Lamir” (kalka), əşya üçün “he”, “Lamirs” (yazıda),
// “What's this?” uzaqdakı əşya üçün, “Is this you laptop?”, “This is your laptop?”.
module.exports = (rejects) => {
  rejects('u5d2_c04', "What's this?", true);
  rejects('u5d2_c04', 'What that?', true);
  rejects('u5d2_c04', "Who's that?", true);
  rejects('u5d2_c04', "What's it?", true);
  rejects('u5d2_c09', "No, it isn't. It's Lamir.", true);
  rejects('u5d2_c09', "It's Lamir cup.", true);
  rejects('u5d2_c09', "It's the cup of Lamir.", true);
  rejects('u5d2_c09', "No, he's Lamir's.", true);
  rejects('u5d2_c09', "No, it isn't. It's Tessa's.", true);
  rejects('u5d2_c10', "No, it's Lamir.");
  rejects('u5d2_c10', "No, is Lamir's.");
  rejects('u5d2_c10', "No, it's Lamirs.");
  rejects('u5d2_c12', 'Is this you laptop?');
  rejects('u5d2_c12', 'This is your laptop?');
};
