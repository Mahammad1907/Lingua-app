// Dərs 6 — “Here is go”, “Here it is!” (verəndə); əmr kimi “Give me a pen”, “Can I a pen?”, “Can I have pen?”, “Can I take a pen?” (götürə bilərəm kalkası).
module.exports = (rejects, find, rejectsField) => {
  rejects('u5d6_c04', 'Give me a pen.', true);
  rejects('u5d6_c04', 'Give me pen, please.', true);
  rejects('u5d6_c04', 'Can I a pen, please?', true);
  rejects('u5d6_c04', 'Can I have pen, please?', true);
  rejects('u5d6_c04', 'Can I take a pen, please?', true);
  rejects('u5d6_c04', 'Can I have a book, please?', true);
  rejects('u5d6_c04', 'Can I have my pen, please?', true);
  rejects('u5d6_c04', 'Can I have an pen?', true);
  rejects('u5d6_c13', 'Can I have my charger, please?');
  rejects('u5d6_c10', 'Sure. Here is go.', true);
  rejects('u5d6_c10', 'Here it is!', true);
  rejects('u5d6_c10', "Sorry, I don't have a pen.", true);
  rejects('u5d6_c10', 'Yes, it is.', true);
  rejects('u5d6_c10', 'Can I have a pen, please?', true);
  rejects('u5d6_c13', 'Can I take your charger, please?');
  rejects('u5d6_c13', 'Can I your charger, please?');
  rejectsField('u5d6_c12', 'u5d6_c12b', "It's on table.");
  rejectsField('u5d6_c12', 'u5d6_c12b', "It's under the table.");
  rejectsField('u5d6_c12', 'u5d6_c12a', 'No.');
};
