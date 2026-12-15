// Should convert Celsius to Fahrenheit and return the number.
function celsiusToFahrenheit(celsius) {
  const calculation = (celsius * 9) / 5 + 32;
  return calculation;
}

// Should convert Fahrenheit to Celsius and return the number.
function fahrenheitToCelsius(fahrenheit) {
  const calculation = (fahrenheit - 32) / 1.8;
  return calculation;
}

// Should return display text such as "77 F" or "20 C".
function formatTemperature(value, unit) {
  return `${value} ${unit}`;
}

const fahrenheit = celsiusToFahrenheit(25);
console.log(formatTemperature(fahrenheit, "F"));

const celsius = fahrenheitToCelsius(68);
console.log(formatTemperature(celsius, "C"));

const freezingFahrenheit = celsiusToFahrenheit(0);
console.log(formatTemperature(freezingFahrenheit, "F"));

const freezingCelsius = fahrenheitToCelsius(32);
console.log(formatTemperature(freezingCelsius, "C"));
