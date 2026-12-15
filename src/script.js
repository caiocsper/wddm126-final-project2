let message = "";

function dumbIntegerSum(numA, numB) {
  if (numA < 0 || numB < 0) return "Only positive integers allowed";

  let acc = 0;

  while (acc - numA !== numB) acc++;

  return acc;
}

message = dumbIntegerSum(6, 9);
console.log(message);
