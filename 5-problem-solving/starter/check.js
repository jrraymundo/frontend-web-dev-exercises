// This file checks the answers. No need to change it.
const problems = [
  ["Together", "isEven", [[[4], true], [[7], false], [[0], true]]],
  ["1", "add", [[[2, 3], 5], [[10, -4], 6]]],
  ["2", "isAdult", [[[20], true], [[15], false], [[18], true]]],
  ["3", "biggest", [[[3, 7], 7], [[9, 2], 9], [[5, 5], 5]]],
  ["4", "ticketPrice", [[[8], 100], [[30], 200], [[12], 200], [[60], 120]]],
  ["5", "total", [[[[1, 2, 3]], 6], [[[10, 20]], 30], [[[]], 0]]],
  ["6", "countEven", [[[[1, 2, 4]], 2], [[[1, 3]], 0]]],
  ["7", "longestWord", [[[["cat", "tiger", "dog"]], "tiger"], [[["banana", "fig"]], "banana"]]],
  ["8", "fizzBuzz", [[[9], "Fizz"], [[10], "Buzz"], [[15], "FizzBuzz"], [[7], 7]]],
];

const show = (value) => (value === undefined ? "nothing" : JSON.stringify(value));

function check(name, tests) {
  const answer = window[name];
  if (typeof answer !== "function") {
    return "Cannot find this function. Look in the Console for a red message.";
  }
  for (const [inputs, expected] of tests) {
    const call = name + "(" + inputs.map(show).join(", ") + ")";
    try {
      const result = answer(...structuredClone(inputs));
      if (result !== expected) {
        return call + " should give " + show(expected) + ", but gave " + show(result);
      }
    } catch (error) {
      return call + " stopped with an error: " + error.message;
    }
  }
  return "";
}

let solved = 0;
for (const [label, name, tests] of problems) {
  const problem = check(name, tests);
  if (problem === "") solved = solved + 1;

  const row = document.createElement("li");
  row.className = problem === "" ? "solved" : "open";
  const title = document.createElement("strong");
  title.textContent = (problem === "" ? "\u2713 " : "\u25CB ") + label + ": " + name;
  const detail = document.createElement("span");
  detail.textContent = problem === "" ? "Solved!" : problem;
  row.append(title, detail);
  document.querySelector("#results").append(row);
}
document.querySelector("#score").textContent = solved + " of " + problems.length + " solved";
