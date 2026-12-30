const excuses = [
   " My cat ate my internet.",
  "My computer needed a restart.",
  "I forgot to set an alarm.",
  "There was unexpected traffic.",
  "My internet stopped working.",
  "I got distracted by an important call.",
];

function getExcuses(index) {
    return excuses[index]|| "No excuses found";
}

function generateExcuse() {
  const index = Math.floor(Math.random() * excuses.length);
  document.getElementById('excuse').innerText = getExcuses[index];
}

// console.log(generateExcuse());

module.exports = generateExcuse;
