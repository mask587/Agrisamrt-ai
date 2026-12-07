# 🌱 AgriSmart AI

AgriSmart AI is a responsive agriculture assistance web application that helps farmers and agriculture students make better farming decisions. It provides crop recommendations, fertilizer guidance, irrigation advice, weather-based insights, expense and profit analysis, and an agriculture chatbot.

The application is built using HTML, CSS, and JavaScript and is deployed on Cloudflare Pages.

## 🚀 Live Website

[Open AgriSmart AI](https://agrismart-ai.joshanamos07j.workers.dev/)

## ✨ Features

- 🌾 Crop Recommendation  
  Recommends a suitable crop based on nitrogen, phosphorus, potassium, temperature, humidity, soil pH, and rainfall.

- 🧪 Fertilizer Advice  
  Provides fertilizer guidance based on crop type, soil nutrients, and pH level.

- 💧 Irrigation Advice  
  Gives irrigation recommendations based on crop, soil type, temperature, humidity, and rainfall.

- 💰 Expense and Profit Calculator  
  Calculates total farming cost, expected revenue, profit, cost per acre, profit per acre, and profit margin.

- 🌤️ Weather Information  
  Shows current temperature, humidity, wind speed, and farming advice using the Open-Meteo API.

- 🤖 AgriBot Assistant  
  Provides agriculture-related guidance on crops, soil, seeds, fertilizers, irrigation, pests, diseases, organic farming, harvesting, storage, market prices, livestock, and farm profit.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Google Fonts
- Open-Meteo Weather API
- Cloudflare Pages

## 📁 Project Structure

```text
agrismart-ai/
│
├── index.html
├── style.css
├── main.js
│
├── notebook/
│   └── AgriSmart_AI_Development.ipynb
│
├── screenshots/
│   ├── home-page.png
│   ├── crop-recommendation.png
│   ├── fertilizer-advice.png
│   ├── irrigation-advice.png
│   ├── expense-profit.png
│   ├── weather.png
│   └── agribot-chat.png
│
├── docs/
│   └── PROJECT_REPORT.md
│
├── LICENSE
└── README.md
```

## 📓 Notebook

The development notebook is available in the `notebook` folder. It includes the project development process, model training approach, testing, and deployment preparation.

## 📸 Screenshots

Screenshots of the application are available in the `screenshots` folder.

## 🚀 Deployment

The website is deployed using Cloudflare Pages.

### Deployment Steps

1. Create a GitHub repository.
2. Upload `index.html`, `style.css`, and `main.js`.
3. Open Cloudflare Dashboard.
4. Go to **Workers & Pages**.
5. Click **Create application**.
6. Select **Pages**.
7. Connect the GitHub repository.
8. Use the following settings:

```text
Framework preset: None
Build command: Leave blank
Build output directory: /
Root directory: Leave blank
```

9. Click **Save and Deploy**.

## 🔒 Privacy and Security

This project does not include API keys, private model files, or backend credentials. Weather information is fetched directly from the public Open-Meteo API.

## 📄 License

This project is licensed under the MIT License.
