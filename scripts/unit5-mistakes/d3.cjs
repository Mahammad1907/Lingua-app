// Dərs 3 — “It's in the table.” (-da = on/in), “It's on table.” (the atılır), “Where my phone?”, “Where is my phone is?”,
// yer əvəzinə “What's…?”, “Here is it!”.
module.exports = (rejects) => {
  rejects('u5d3_c09', "It's in the table.", true);
  rejects('u5d3_c09', "It's on table.", true);
  rejects('u5d3_c09', "It's under the chair.", true);
  rejects('u5d3_c09', "It's at the table.", true);
  rejects('u5d3_c10', 'Where my umbrella?');
  rejects('u5d3_c10', 'What is my umbrella?');
  rejects('u5d3_c11', 'Where my phone?', true);
  rejects('u5d3_c11', 'Where is my phone is?', true);
  rejects('u5d3_c11', "What's my phone?", true);
  rejects('u5d3_c21', "It's under the chair.", true);
  rejects('u5d3_c21', "It's on chair.", true);
  rejects('u5d3_c24', 'Here is it!', true);
  rejects('u5d3_c27', "It's on Ilora's bag.");
  rejects('u5d3_c27', "It's in Ilora bag.");
  rejects('u5d3_c28', 'Here is it!', true);
  rejects('u5d3_c28', "It's under the chair.", true);
};
