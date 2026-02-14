document.getElementById("convert-btn").addEventListener("click", function () {
  let tempInput = document.getElementById("temperature").value.trim();
  let unit = document.querySelector('input[name="unit"]:checked').value;
  let resultDiv = document.getElementById("result");

  // Validate input
  if (tempInput === "" || isNaN(tempInput)) {
    resultDiv.textContent = "❌ Please enter a valid number!";
    resultDiv.style.color = "#ff7675";
    return;
  }

  let temp = parseFloat(tempInput);
  let convertedTemp, convertedUnit;

  if (unit === "Celsius") {
    convertedTemp = (temp * 9) / 5 + 32; // Fahrenheit
    convertedUnit = "°F";
    let kelvin = temp + 273.15;
    resultDiv.innerHTML = `Fahrenheit: ${convertedTemp.toFixed(2)} °F <br> Kelvin: ${kelvin.toFixed(2)} K`;
  } else if (unit === "Fahrenheit") {
    convertedTemp = ((temp - 32) * 5) / 9; // Celsius
    convertedUnit = "°C";
    let kelvin = ((temp - 32) * 5) / 9 + 273.15;
    resultDiv.innerHTML = `Celsius: ${convertedTemp.toFixed(2)} °C <br> Kelvin: ${kelvin.toFixed(2)} K`;
  } else if (unit === "Kelvin") {
    let celsius = temp - 273.15;
    let fahrenheit = (celsius * 9) / 5 + 32;
    resultDiv.innerHTML = `Celsius: ${celsius.toFixed(2)} °C <br> Fahrenheit: ${fahrenheit.toFixed(2)} °F`;
  }

  resultDiv.style.color = "#fff";
});
