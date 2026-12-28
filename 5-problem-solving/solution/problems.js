// Write your code inside each function, then save.
// Look at the page to see if it works.

// TOGETHER: isEven(n)
// Return true if n is even, and false if it is odd.
// isEven(4) gives true, isEven(7) gives false
// Hint: n % 2 is what is left over after dividing by 2.
function isEven(n) {
  if (n % 2 === 0) {
    return true;
  } else {
    return false;
  }

  // Shorter way: return n % 2 === 0;
}

// 1. add(a, b)
// Return the two numbers added together.
// add(2, 3) gives 5
function add(a, b) {
  return a + b;
}

// 2. isAdult(age)
// Return true if age is 18 or more, otherwise false.
// isAdult(20) gives true, isAdult(15) gives false
function isAdult(age) {
  return age >= 18;
}

// 3. biggest(a, b)
// Return the bigger number.
// biggest(3, 7) gives 7
function biggest(a, b) {
  if (a > b) {
    return a;
  } else {
    return b;
  }
}

// 4. ticketPrice(age)
// Under 12 pays 100. Age 60 and up pays 120. Everyone else pays 200.
// ticketPrice(8) gives 100, ticketPrice(30) gives 200
function ticketPrice(age) {
  if (age < 12) {
    return 100;
  } else if (age >= 60) {
    return 120;
  } else {
    return 200;
  }
}

// 5. total(numbers)
// Add up every number in the array.
// total([1, 2, 3]) gives 6
// Hint: start with let sum = 0; then use a loop.
function total(numbers) {
  let sum = 0;

  for (const number of numbers) {
    sum = sum + number;
  }

  return sum;
}

// 6. countEven(numbers)
// Count how many numbers in the array are even.
// countEven([1, 2, 4]) gives 2
// Hint: you already wrote isEven. Use it here.
function countEven(numbers) {
  let count = 0;

  for (const number of numbers) {
    if (isEven(number)) {
      count = count + 1;
    }
  }

  return count;
}

// 7. longestWord(words)
// Return the longest word in the array.
// longestWord(["cat", "tiger", "dog"]) gives "tiger"
// Hint: word.length tells you how many letters a word has.
function longestWord(words) {
  let longest = "";

  for (const word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }

  return longest;
}

// 8. fizzBuzz(n)
// If n divides evenly by 3, return "Fizz". By 5, return "Buzz".
// By both, return "FizzBuzz". Otherwise return n.
// fizzBuzz(9) gives "Fizz", fizzBuzz(15) gives "FizzBuzz", fizzBuzz(7) gives 7
// Hint: which case do you need to check first?
function fizzBuzz(n) {
  if (n % 3 === 0 && n % 5 === 0) {
    return "FizzBuzz";
  } else if (n % 3 === 0) {
    return "Fizz";
  } else if (n % 5 === 0) {
    return "Buzz";
  } else {
    return n;
  }
}
