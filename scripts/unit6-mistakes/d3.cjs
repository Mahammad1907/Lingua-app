// Dərs 3 — “I like apple”, “I like the apples”, “Yes, I like.”, “I am like”; seçim sualına “Yes”; limon sevmirsən — “Yes”.
module.exports = (rejects) => {
  rejects('u6d3_c06', 'Yes, I do. I like apple.', true);
  rejects('u6d3_c06', 'I like the apples.', true);
  rejects('u6d3_c06', 'Yes, I like.', true);
  rejects('u6d3_c06', 'Yes, I am.', true);
  rejects('u6d3_c06', 'I am like apples.', true);
  rejects('u6d3_c10', 'Yes, I do.');
  rejects('u6d3_c10', 'No, I not.');
  rejects('u6d3_c10', "No, I don't like lemon.");
  rejects('u6d3_c10', "No, I'm not.");
  rejects('u6d3_c11', 'Yes, please.', true);
  rejects('u6d3_c11', 'Oranges, please.', true); // free choice (18 Dec 2026): apples or bananas are both right, a fruit not offered is not
  rejects('u6d3_c11', 'An apple, please.', true);
};
