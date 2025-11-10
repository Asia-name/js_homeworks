function checkProbabilityTheory(count) {
  let evenCount = 0;
  let oddCount = 0;

  for (let i = 0; i < count; i++) {
    let randomNum = Math.floor(Math.random() * (1000 - 100 + 1)) + 100;

    if (randomNum % 2 === 0) {
      evenCount++;
    } else {
      oddCount++;
    }
  }

  let evenPercent = ((evenCount / count) * 100).toFixed(2);
  let oddPercent = ((oddCount / count) * 100).toFixed(2);

  console.log("Кількість згенерованих чисел: " + count);
  console.log("Парних чисел: " + evenCount);
  console.log("Непарних чисел: " + oddCount);
  console.log("Відсоток парних: " + evenPercent + "%");
  console.log("Відсоток непарних: " + oddPercent + "%");

  if (Math.abs(evenPercent - oddPercent) <= 5) {
    console.log("Співвідношення близьке до 50/50");
  } else {
    console.log("Співвідношення не зовсім 50/50");
  }
}

checkProbabilityTheory(27);
