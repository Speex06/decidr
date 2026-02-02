# ⚡ Decidr

**Smart Decision Making for Solopreneurs**

Stop overthinking. Start deciding.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-active-success.svg)

## 🎯 What is Decidr?

Decidr is a web application that helps solopreneurs and indie hackers make better decisions faster. Instead of getting stuck in analysis paralysis, Decidr guides you through 5 strategic questions and provides a data-driven recommendation.

## ✨ Features

- **🧠 Smart Analysis**: 5 questions covering financial impact, time investment, goal alignment, reversibility, and gut feeling
- **📊 Data-Driven Results**: Weighted scoring algorithm with confidence percentage
- **📜 Decision History**: Save and review all your past decisions
- **🔍 Pattern Recognition**: Discover your decision-making style, risk tolerance, and common triggers
- **💡 Personalized Insights**: Get advice tailored to your unique patterns
- **💾 Local Storage**: All data stays on your device (no cloud, no accounts)

## 🚀 How to Use

1. Open `index.html` in any modern browser
2. Describe your dilemma (e.g., "Should I incorporate in Estonia or stay in Hungary?")
3. Answer 5 strategic questions honestly
4. Get your recommendation: **DO IT**, **WAIT**, or **SKIP**
5. Save the decision to track patterns over time

## 📊 The Algorithm

Decidr uses a weighted scoring system across 5 dimensions:

| Factor | Weight | Description |
|--------|--------|-------------|
| Financial Impact | 20% | Cost/revenue implications |
| Time Investment | 20% | Hours per week required |
| Goal Alignment | 20% | Fit with long-term vision |
| Reversibility | 20% | Ease of undoing the decision |
| Gut Feeling | 20% | Emotional/intuitive response |

**Scoring:**
- 70%+ = **DO IT** (Strong green light)
- 45-69% = **WAIT** (Validate further)
- <45% = **SKIP** (Protect your focus)

## 🎨 Screenshots

*Clean, dark-mode interface designed for focus*

## 🛠️ Tech Stack

- **Frontend**: Pure HTML5, CSS3, JavaScript (ES6+)
- **Storage**: LocalStorage API
- **Design**: Modern dark theme with gradient accents
- **No Dependencies**: Zero external libraries or frameworks

## 📦 Installation

### Option 1: Direct Download
1. Download all files
2. Open `index.html` in your browser
3. Start making decisions!

### Option 2: Local Server (for development)
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

### Option 3: GitHub Pages
1. Fork this repository
2. Go to Settings → Pages
3. Select "Deploy from branch" → "main" → "/ (root)"
4. Your app is live at `https://yourusername.github.io/decidr/`

## 🧠 Decision Patterns

Over time, Decidr builds insights about your decision-making style:

- **⚡ Action-Taker**: You lean toward "yes" quickly
- **🤔 Cautious Analyzer**: You often hesitate and overthink
- **⚖️ Balanced**: You evaluate options thoroughly

Plus risk tolerance, common triggers, and personalized recommendations.

## 🎯 Use Cases

- Should I start a new side project?
- Should I hire this person?
- Should I invest in this tool/software?
- Should I pivot my business?
- Should I cut this underperforming channel/product?
- Should I incorporate in a different country?

## 🔒 Privacy

- **100% Private**: All data stored locally in your browser
- **No Cloud**: Nothing sent to any server
- **No Tracking**: No analytics, no cookies, no accounts
- **Your Data**: Export/import your decision history anytime

## 📝 Export/Import Data

Open browser console and use:

```javascript
// Export
const data = localStorage.getItem('decidr-history');
copy(data); // Copies to clipboard

// Import
const data = paste your json here;
localStorage.setItem('decidr-history', data);
```

## 🤝 Contributing

Built by **James** 🐧 for **Fable**

Want to contribute? This is a personal project, but suggestions are welcome!

## 📄 License

MIT License - feel free to use, modify, and distribute.

## 🙏 Acknowledgments

- Inspired by the indie hacker and solopreneur community
- Built with vanilla JavaScript (no frameworks needed!)
- Dark theme inspired by modern developer tools

---

**⚡ Stop overthinking. Start building.**
