var services = {
  "стрижка": "60 грн",
  "гоління": "80 грн",
  "Миття голови": "100 грн"
};
services.price = function() {
  let total = 0;

  for (let key in this) {
    if (typeof this[key] === "string") {
      total += parseInt(this[key]);
    }
  }

  return total;
};
services.minPrice = function () {
  let min = Infinity;

  for (let key in this) {
    if (typeof this[key] === "string") {
      let price = parseInt(this[key]);
      if (price < min) {
        min = price;
      }
    }
  }

  return min;
};
services.maxPrice = function () {
  let max = -Infinity;

  for (let key in this) {
    if (typeof this[key] === "string") {
      let price = parseInt(this[key]);
      if (price > max) {
        max = price;
      }
    }
  }

  return max;
};
services["Нова послуга"] = "200 грн";
