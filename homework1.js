// 1. 'number' + 3 + 3
let result1 = 'number' + 3 + 3; 
// Крок 1: 'number' — це рядок, тому 3 конкатенується як рядок → 'number3'
// Крок 2: 'number3' + 3 → 'number33'
console.log(result1); // 'number33'

// 2. null + 3
let result2 = null + 3;
// null перетворюється на 0 → 0 + 3 = 3
console.log(result2); // 3

// 3. 5 && "qwerty"
let result3 = 5 && "qwerty";
// 5 — truthy, тому повертається останнє значення "qwerty"
console.log(result3); // "qwerty"

// 4. +'40' + +'2' + "hillel"
let result4 = +'40' + +'2' + "hillel";
// +'40' → 40, +'2' → 2, 40 + 2 = 42, потім 42 + "hillel" → "42hillel"
console.log(result4); // "42hillel"

// 5. '10' - 5 === 6
let result5 = '10' - 5 === 6;
// '10' → 10, 10 - 5 = 5, 5 === 6 → false
console.log(result5); // false

// 6. true + false
let result6 = true + false;
// true → 1, false → 0, 1 + 0 = 1
console.log(result6); // 1

// 7. '4px' - 3
let result7 = '4px' - 3;
// '4px' не можна перетворити у число → NaN, NaN - 3 = NaN
console.log(result7); // NaN

// 8. '4' - 3
let result8 = '4' - 3;
// '4' → 4, 4 - 3 = 1
console.log(result8); // 1

// 9. '6' + 3 ** 0
let result9 = '6' + 3 ** 0;
// 3 ** 0 = 1, '6' + 1 → '61'
console.log(result9); // '61'

// 10. 12 / '6'
let result10 = 12 / '6';
// '6' → 6, 12 / 6 = 2
console.log(result10); // 2

// 11. '10' + (5 === 6)
let result11 = '10' + (5 === 6);
// (5 === 6) → false, '10' + false → '10false'
console.log(result11); // '10false'

// 12. null == ''
let result12 = null == '';
// null дорівнює лише undefined, тому false
console.log(result12); // false

// 13. 3 ** (9 / 3)
let result13 = 3 ** (9 / 3);
// 9 / 3 = 3, 3 ** 3 = 27
console.log(result13); // 27

// 14. !!'false' == !!'true'
let result14 = !!'false' == !!'true';
// Обидва рядки непорожні → true == true → true
console.log(result14); // true

// 15. 0 || '0' && 1
let result15 = 0 || '0' && 1;
// '0' && 1 → 1, 0 || 1 → 1
console.log(result15); // 1

// 16. (+null == false) < 1
let result16 = (+null == false) < 1;
// +null → 0, 0 == false → true → true < 1 → 1 < 1 → false
console.log(result16); // false

// 17. false && true || true
let result17 = false && true || true;
// false && true → false, false || true → true
console.log(result17); // true

// 18. false && (false || true)
let result18 = false && (false || true);
// (false || true) → true, false && true → false
console.log(result18); // false

// 19. (+null == false) < 1 ** 5
let result19 = (+null == false) < 1 ** 5;
// +null → 0, 0 == false → true (1), 1 ** 5 = 1, 1 < 1 → false
console.log(result19); // false

