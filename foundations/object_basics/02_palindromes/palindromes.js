const palindromes = function (str) {
  const cleanStr = str.replace(/\p{P}/gu, "").toLowerCase();
  const contCleanStr = cleanStr.split(" ").join("");
  const reversedContCleanStr = contCleanStr.split("").reverse().join("");

  return reversedContCleanStr === contCleanStr;
};

// Do not edit below this line
module.exports = palindromes;
