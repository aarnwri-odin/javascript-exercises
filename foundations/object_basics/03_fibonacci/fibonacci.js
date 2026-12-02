// const fibonacci = function(n) {
//   if (!Number.isInteger(n) || n <= 0) { return "OOPS" }
//   if (n === 1 || n === 2) { return 1 }

//   return fibonacci(n - 1) + fibonacci(n - 2);
// };

// Let's try an iterative approach instead of recursive
const fibonacci = function(n) {
  if (!Number.isInteger(n) || n <= 0) { return "OOPS" }

  const fibNums = [1, 1];
  for (let i = 2; i < n; i++) {
    fibNums.push(fibNums[i - 1] + fibNums[i - 2]);
  }
  return fibNums[n - 1];
};

// Do not edit below this line
module.exports = fibonacci;
