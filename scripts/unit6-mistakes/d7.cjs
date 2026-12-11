// Dərs 7 — “My favorite food pizza” (is yoxdur), “… are …”, “My the favorite”, “Favorite food is…” (my yoxdur),
// “What your…”, “What's you…”, sual əvəzinə cavab; yemək/içki qarışığı.
module.exports = (rejects, find, rejectsField) => {
  rejects('u6d7_c02', 'Yes, I am.');
  rejects('u6d7_c02', 'Yes, I like.');
  rejects('u6d7_c02', "No, I don't.");
  rejects('u6d7_c07', 'My favorite drink coffee.');
  rejects('u6d7_c07', 'My favorite drink are coffee.');
  rejects('u6d7_c07', 'My favorite food is coffee.');
  rejects('u6d7_c11', 'My favorite food pizza.');
  rejects('u6d7_c11', 'My the favorite food is pizza.');
  rejects('u6d7_c11', 'Favorite food is pizza.');
  rejects('u6d7_c11', 'My favorite drink is tea.');
  rejectsField('u6d7_c08', 'u6d7_c08a', 'Yes, I am.');
  rejectsField('u6d7_c08', 'u6d7_c08b', 'What your favorite drink?');
  rejectsField('u6d7_c08', 'u6d7_c08b', "What's you favorite drink?");
  rejectsField('u6d7_c08', 'u6d7_c08b', 'My favorite drink is tea.');
  rejectsField('u6d7_c08', 'u6d7_c08b', "What's your favorite food?");
};
