"use strict";

function pow(x, y) {
  let result = 1;
  if (y > 0) {
    for (let i = 0; i < y; i++) result *= x;
  } else if (y < 0) {
    for (let i = 0; i < -y; i++) result *= x;
    result = 1 / result;
  }
  return result;
}

console.log(pow(2, 3));  // 8
console.log(pow(5, 2));  // 25
console.log(pow(7, 0));  // 1
console.log(pow(2, -2)); // 0.25


