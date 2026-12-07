function showResult(id, content) {
  const box = document.getElementById(id);
  box.innerHTML = content;
  box.classList.remove("hidden");
}

function predictCrop() {
  const nitrogen = parseFloat(document.getElementById("nitrogen").value);
  const phosphorus = parseFloat(document.getElementById("phosphorus").value);
  const potassium = parseFloat(document.getElementById("potassium").value);
  const temperature = parseFloat(document.getElementById("temperature").value);
  const humidity = parseFloat(document.getElementById("humidity").value);
  const ph = parseFloat(document.getElementById("ph").value);
  const rainfall = parseFloat(document.getElementById("rainfall").value);

  if (
    isNaN(nitrogen) || isNaN(phosphorus) || isNaN(potassium) ||
    isNaN(temperature) || isNaN(humidity) || isNaN(ph) || isNaN(rainfall)
  ) {
    showResult("cropResult", "⚠️ Please enter all crop recommendation values.");
    return;
  }

  const scores = {
    "Rice": 0,
    "Wheat": 0,
    "Maize": 0,
    "Cotton": 0,
    "Tomato": 0,
    "Potato": 0,
    "Onion": 0,
    "Chickpea": 0
  };

  if (rainfall >= 150 && temperature >= 20 && temperature <= 35) {
    scores["Rice"] += 4;
  }

  if (temperature >= 10 && temperature <= 25 && rainfall <= 120) {
    scores["Wheat"] += 4;
  }

  if (temperature >= 20 && temperature <= 32 && rainfall >= 50) {
    scores["Maize"] += 3;
  }

  if (temperature >= 22 && temperature <= 35 && rainfall >= 60) {
    scores["Cotton"] += 3;
  }

  if (temperature >= 18 && temperature <= 30 && ph >= 6 && ph <= 7.5) {
    scores["Tomato"] += 3;
  }

  if (temperature >= 12 && temperature <= 25 && ph >= 5.5 && ph <= 7) {
    scores["Potato"] += 3;
  }

  if (temperature >= 12 && temperature <= 28 && rainfall <= 120) {
    scores["Onion"] += 2;
  }

  if (rainfall <= 100 && ph >= 6 && ph <= 8) {
    scores["Chickpea"] += 3;
  }

  if (nitrogen >= 80) {
    scores["Rice"] += 1;
    scores["Maize"] += 1;
    scores["Tomato"] += 1;
  }

  if (phosphorus >= 40) {
    scores["Tomato"] += 1;
    scores["Potato"] += 1;
    scores["Onion"] += 1;
  }

  if (potassium >= 40) {
    scores["Tomato"] += 1;
    scores["Potato"] += 1;
    scores["Cotton"] += 1;
  }

  const bestCrop = Object.keys(scores).reduce((a, b) =>
    scores[a] > scores[b] ? a : b
  );

  const bestScore = scores[bestCrop];
  const confidence = Math.min(95, 55 + bestScore * 4);

  showResult(
    "cropResult",
    `<h3>🌱 Recommended Crop: ${bestCrop}</h3>
     <p><strong>Confidence:</strong> ${confidence}%</p>
     <p>This recommendation is based on your soil nutrients, pH, temperature, humidity, and rainfall.</p>`
  );
}

function getFertilizerAdvice() {
  const crop = document.getElementById("fertCrop").value;
  const nitrogen = parseFloat(document.getElementById("fertNitrogen").value);
  const phosphorus = parseFloat(document.getElementById("fertPhosphorus").value);
  const potassium = parseFloat(document.getElementById("fertPotassium").value);
  const ph = parseFloat(document.getElementById("fertPh").value);

  if (isNaN(nitrogen) || isNaN(phosphorus) || isNaN(potassium) || isNaN(ph)) {
    showResult("fertilizerResult", "⚠️ Please enter all fertilizer values.");
    return;
  }

  let advice = [];

  if (nitrogen < 60) {
    advice.push("Nitrogen is low. Apply nitrogen-rich fertilizer such as urea in split doses.");
  } else if (nitrogen > 140) {
    advice.push("Nitrogen is high. Avoid extra nitrogen to prevent excessive leaf growth and disease risk.");
  } else {
    advice.push("Nitrogen level appears adequate.");
  }

  if (phosphorus < 30) {
    advice.push("Phosphorus is low. Apply single super phosphate or DAP based on a soil test.");
  } else if (phosphorus > 100) {
    advice.push("Phosphorus is high. Avoid additional phosphorus fertilizer.");
  } else {
    advice.push("Phosphorus level appears adequate.");
  }

  if (potassium < 30) {
    advice.push("Potassium is low. Apply muriate of potash to improve fruit quality and stress tolerance.");
  } else if (potassium > 160) {
    advice.push("Potassium is high. Avoid additional potassium fertilizer.");
  } else {
    advice.push("Potassium level appears adequate.");
  }

  if (ph < 6) {
    advice.push("Soil is acidic. Consider agricultural lime based on a soil test.");
  } else if (ph > 7.5) {
    advice.push("Soil is alkaline. Use organic matter and select suitable crops.");
  } else {
    advice.push("Soil pH is suitable for most crops.");
  }

  if (crop === "Tomato") {
    advice.push("For tomato, use balanced fertilizer early and increase potassium during flowering and fruiting.");
  } else if (crop === "Rice") {
    advice.push("For rice, apply nitrogen in split doses and maintain proper water management.");
  } else if (crop === "Wheat") {
    advice.push("For wheat, apply nitrogen at sowing and tillering stages.");
  } else if (crop === "Maize") {
    advice.push("For maize, apply nitrogen in split doses and ensure adequate potassium during grain filling.");
  }

  showResult(
    "fertilizerResult",
    `<h3>🧪 Fertilizer Advice for ${crop}</h3><p>${advice.join(" ")}</p>`
  );
}

function getIrrigationAdvice() {
  const crop = document.getElementById("irrigationCrop").value;
  const soil = document.getElementById("irrigationSoil").value;
  const temperature = parseFloat(document.getElementById("irrigationTemperature").value);
  const humidity = parseFloat(document.getElementById("irrigationHumidity").value);
  const rainfall = parseFloat(document.getElementById("irrigationRainfall").value);

  if (isNaN(temperature) || isNaN(humidity) || isNaN(rainfall)) {
    showResult("irrigationResult", "⚠️ Please enter all irrigation values.");
    return;
  }

  let advice = [];

  if (rainfall >= 40) {
    advice.push("Recent rainfall is sufficient. Reduce or skip irrigation and check for waterlogging.");
  } else if (rainfall <= 10) {
    advice.push("Rainfall is low. Plan irrigation based on soil moisture.");
  } else {
    advice.push("Moderate rainfall. Monitor soil moisture before irrigating.");
  }

  if (soil === "Sandy") {
    advice.push("Sandy soil drains quickly. Use smaller and more frequent irrigation.");
  } else if (soil === "Clay") {
    advice.push("Clay soil holds water longer. Use less frequent irrigation and avoid waterlogging.");
  } else {
    advice.push("Use drip or sprinkler irrigation according to crop requirement and soil moisture.");
  }

  if (temperature >= 35) {
    advice.push("High temperature increases evaporation. Irrigate early morning or evening.");
  } else if (temperature <= 10) {
    advice.push("Low temperature reduces water demand. Avoid over-irrigation.");
  }

  if (crop === "Tomato") {
    advice.push("Tomato needs consistent moisture during flowering and fruit development.");
  } else if (crop === "Wheat") {
    advice.push("Wheat needs timely irrigation at tillering, jointing, flowering, and grain filling.");
  } else if (crop === "Rice") {
    advice.push("Rice needs maintained moisture during early growth, but avoid prolonged stagnant water.");
  }

  showResult(
    "irrigationResult",
    `<h3>💧 Irrigation Advice for ${crop}</h3><p>${advice.join(" ")}</p>`
  );
}

function calculateProfit() {
  const crop = document.getElementById("expenseCrop").value;
  const area = parseFloat(document.getElementById("areaAcres").value);
  const seed = parseFloat(document.getElementById("seedCost").value);
  const fertilizer = parseFloat(document.getElementById("fertilizerCost").value);
  const labor = parseFloat(document.getElementById("laborCost").value);
  const irrigation = parseFloat(document.getElementById("irrigationCost").value);
  const other = parseFloat(document.getElementById("otherCost").value);
  const yieldQuintals = parseFloat(document.getElementById("expectedYield").value);
  const price = parseFloat(document.getElementById("expectedPrice").value);

  if (
    !crop || isNaN(area) || isNaN(seed) || isNaN(fertilizer) ||
    isNaN(labor) || isNaN(irrigation) || isNaN(other) ||
    isNaN(yieldQuintals) || isNaN(price)
  ) {
    showResult("expenseResult", "⚠️ Please enter all expense and profit values.");
    return;
  }

  const totalCost = seed + fertilizer + labor + irrigation + other;
  const revenue = yieldQuintals * price;
  const profit = revenue - totalCost;
  const costPerAcre = area > 0 ? totalCost / area : 0;
  const profitPerAcre = area > 0 ? profit / area : 0;
  const margin = revenue > 0 ? (profit / revenue) * 100 : 0;

  showResult(
    "expenseResult",
    `<h3>💰 Profit Calculation for ${crop}</h3>
     <p><strong>Total Cost:</strong> ₹${totalCost.toFixed(2)}</p>
     <p><strong>Expected Revenue:</strong> ₹${revenue.toFixed(2)}</p>
     <p><strong>Expected Profit:</strong> ₹${profit.toFixed(2)}</p>
     <p><strong>Cost per Acre:</strong> ₹${costPerAcre.toFixed(2)}</p>
     <p><strong>Profit per Acre:</strong> ₹${profitPerAcre.toFixed(2)}</p>
     <p><strong>Profit Margin:</strong> ${margin.toFixed(2)}%</p>`
  );
}

async function getWeather() {
  const city = document.getElementById("weatherCity").value.trim();

  if (!city) {
    showResult("weatherResult", "⚠️ Please enter a city name.");
    return;
  }

  showResult("weatherResult", "⏳ Getting weather information...");

  try {
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    );

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      showResult("weatherResult", `⚠️ Could not find weather information for "${city}".`);
      return;
    }

    const location = geoData.results[0];

    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
    );

    const weatherData = await weatherResponse.json();
    const current = weatherData.current;

    let advice = [];

    if (current.temperature_2m >= 35) {
      advice.push("Use mulch and irrigate early morning or evening to reduce heat stress.");
    } else if (current.temperature_2m <= 10) {
      advice.push("Protect sensitive crops from cold and avoid late-evening irrigation.");
    } else {
      advice.push("Temperature is generally suitable for normal crop care.");
    }

    if (current.relative_humidity_2m >= 80) {
      advice.push("High humidity may increase fungal disease risk. Avoid overhead irrigation.");
    } else if (current.relative_humidity_2m <= 35) {
      advice.push("Low humidity increases water loss. Monitor soil moisture closely.");
    }

    showResult(
      "weatherResult",
      `<h3>🌤️ Weather in ${location.name}, ${location.country}</h3>
       <p><strong>Temperature:</strong> ${current.temperature_2m}°C</p>
       <p><strong>Humidity:</strong> ${current.relative_humidity_2m}%</p>
       <p><strong>Wind Speed:</strong> ${current.wind_speed_10m} km/h</p>
       <p><strong>Farming Advice:</strong> ${advice.join(" ")}</p>`
    );
  } catch (error) {
    showResult("weatherResult", "⚠️ Weather service is temporarily unavailable. Please try again.");
  }
}

function addChatMessage(text, sender) {
  const chatMessages = document.getElementById("chatMessages");
  const message = document.createElement("div");

  message.className = `chat-message ${sender}`;
  message.innerHTML = text;

  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBasicAgricultureAnswer(message) {
  const text = message.toLowerCase();

  if (/weather|temperature|rain|humidity/.test(text)) {
    const cityMatch = text.match(/(?:in|at|for)\s+([a-zA-Z\s]+)/);

    if (cityMatch) {
      const city = cityMatch[1].trim();
      return `Please open the Weather section and enter "${city}" to get live weather and farming advice.`;
    }

    return "Open the Weather section and enter your city name to get live weather and farming advice.";
  }

  if (/best crop|which crop|suitable crop/.test(text)) {
    return "The best crop depends on soil, climate, water availability, season, and market demand. Rice suits high rainfall or irrigated land, wheat suits cool winters, maize grows well in warm conditions, pulses improve soil nitrogen, and vegetables can give quicker income.";
  }

  if (/soil|loam|sandy|clay|black soil|red soil/.test(text)) {
    return "Healthy soil needs good structure, organic matter, drainage, and balanced nutrients. Sandy soil needs compost and frequent light irrigation, clay soil needs organic matter and careful drainage, while loam soil is generally suitable for most crops.";
  }

  if (/seed|sowing|planting|transplant/.test(text)) {
    return "Use certified disease-free seeds and sow at the recommended depth and spacing. Prepare a fine seedbed, maintain moisture, and avoid sowing in waterlogged soil.";
  }

  if (/fertilizer|fertiliser|urea|dap|npk|nutrient/.test(text)) {
    return "Apply fertilizer based on a soil test and crop stage. Use balanced NPK fertilizer at sowing, apply nitrogen in split doses during active growth, and add compost or farmyard manure for long-term soil health.";
  }

  if (/irrigation|water|watering|drip|sprinkler/.test(text)) {
    return "Irrigate based on soil moisture, crop stage, and weather. Drip irrigation saves water, while sprinklers suit wider field crops. Avoid waterlogging and irrigate early morning or evening during hot weather.";
  }

  if (/pest|insect|aphid|borer|caterpillar|mite|bug/.test(text)) {
    return "Use integrated pest management. Inspect plants regularly, remove affected leaves, encourage natural enemies, and use pesticides only after identifying the pest. Follow the label dose and waiting period.";
  }

  if (/disease|blight|rust|mildew|fungus|fungal|virus|rot/.test(text)) {
    return "Prevent disease with crop rotation, clean seeds, proper spacing, drainage, and avoiding unnecessary leaf wetness. Remove severely diseased plant parts and improve airflow around plants.";
  }

  if (/weed|weeding|mulch|mulching/.test(text)) {
    return "Control weeds early because they compete with crops for water, nutrients, and sunlight. Use hand weeding, hoeing, mulching, or recommended herbicides only when appropriate.";
  }

  if (/organic|compost|vermicompost|manure|biofertilizer/.test(text)) {
    return "Organic farming improves soil health through compost, farmyard manure, vermicompost, green manure, mulching, and crop rotation. Use well-decomposed compost rather than raw manure.";
  }

  if (/tomato/.test(text)) {
    return "Tomato needs full sunlight, well-drained fertile soil, and regular but not excessive watering. Use plant support, monitor for blight and leaf curl virus, and increase potassium during flowering and fruiting.";
  }

  if (/wheat/.test(text)) {
    return "Wheat grows best in cool weather with timely irrigation. Apply nitrogen at sowing and tillering, and monitor for rust, aphids, and weeds.";
  }

  if (/rice|paddy/.test(text)) {
    return "Rice needs maintained moisture during early growth, but avoid prolonged stagnant water. Use split nitrogen applications, control weeds early, and monitor for stem borer and blast disease.";
  }

  if (/maize|corn/.test(text)) {
    return "Maize needs warm weather, well-drained soil, and balanced nutrition. Apply nitrogen in split doses, control weeds early, and watch for fall armyworm and stem borer.";
  }

  if (/cotton/.test(text)) {
    return "Cotton needs deep, well-drained soil and warm weather. Manage weeds early and monitor for bollworm, whitefly, and sucking pests.";
  }

  if (/potato/.test(text)) {
    return "Potato needs loose, well-drained soil and cool growing conditions. Use disease-free seed tubers, maintain even moisture, and monitor for late blight.";
  }

  if (/onion|garlic/.test(text)) {
    return "Onion and garlic need well-drained soil and regular light irrigation. Avoid water stress during bulb formation and monitor for thrips and purple blotch.";
  }

  if (/chilli|chili|pepper/.test(text)) {
    return "Chilli needs warm weather, well-drained soil, and regular moisture. Avoid waterlogging and monitor for thrips, mites, leaf curl virus, and fruit rot.";
  }

  if (/banana/.test(text)) {
    return "Banana needs deep, fertile, well-drained soil and consistent moisture. Use organic mulch, remove diseased leaves, and monitor for leaf spot and viral diseases.";
  }

  if (/mango/.test(text)) {
    return "Mango needs full sunlight, well-drained soil, and proper canopy pruning. Manage flowering-stage pests and diseases, and avoid water stress during fruit development.";
  }

  if (/profit|income|market|price|sell|selling/.test(text)) {
    return "Improve profit by reducing avoidable costs, improving yield quality, timing harvest correctly, and selling through reliable buyers or markets. Keep records of all costs and sales.";
  }

  if (/livestock|cow|buffalo|goat|poultry|hen|chicken|dairy/.test(text)) {
    return "For livestock, provide clean water, balanced feed, dry bedding, ventilation, vaccination, and regular health checks. Maintain hygiene and keep records of feed, production, treatment, and expenses.";
  }

  if (/climate|drought|heat|cold|frost/.test(text)) {
    return "Protect crops from weather stress using mulching, windbreaks, shade nets, drainage, and timely irrigation. During heat, irrigate early morning or evening and use mulch to conserve moisture.";
  }

  if (/harvest|storage|post harvest|grading|packing/.test(text)) {
    return "Harvest at the correct maturity stage to protect quality and shelf life. Handle produce gently, sort and grade it, keep it clean and dry, and store it under suitable conditions.";
  }

  if (/scheme|subsidy|loan|insurance|government/.test(text)) {
    return "Government schemes vary by country and state. Check your local agriculture department, Krishi Vigyan Kendra, or official agriculture portal for eligibility, documents, and application steps.";
  }

  return "I can help with agriculture questions about crops, soil, seeds, fertilizers, irrigation, pests, diseases, weather, organic farming, harvesting, storage, market prices, livestock, and farm profit. Tell me your crop, location, soil type, season, and problem for more specific advice.";
}

function sendMessage() {
  const input = document.getElementById("chatInput");
  const message = input.value.trim();

  if (!message) {
    return;
  }

  addChatMessage(message, "user");
  input.value = "";

  setTimeout(() => {
    const reply = getBasicAgricultureAnswer(message);
    addChatMessage(reply, "bot");
  }, 500);
}
