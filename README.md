# 🤖 Telegram Delivery Calendar Bot

![Node](https://img.shields.io/badge/Node.js-v18+-green)
![Library](https://img.shields.io/badge/Library-node--telegram--bot--api-blue)
![Platform](https://img.shields.io/badge/Platform-Telegram-0088cc)

A user-friendly Telegram bot that allows users to select and manage their delivery days through an interactive inline calendar.

---

## 🌟 Key Features

- **Interactive Calendar:** Visual monthly calendar displayed directly via Telegram Inline Keyboards.
- **Multi-Day Selection:** Users can pick multiple dates (marked with ❗ for visual feedback).
- **Session Management:** Stores selected days per user (In-memory storage).
- **Action Logging:** Real-time console logging for tracking user interactions and selections.
- **Localized UI:** Month names and interface elements provided in German.

---

## 🛠 Tech Stack

| Component | Technology |
| :--- | :--- |
| **Runtime** | Node.js (v18+) |
| **API Library** | `node-telegram-bot-api` |
| **Configuration** | `dotenv` |
| **Deployment** | Compatible with VPS / Heroku / Docker |

---

## 🎥 Video Demonstration

See the bot in action! Click the link below to watch the demo:

📺 **[Watch Demo on YouTube](https://youtu.be/5mV6M3ULiu8)**

---

## 📡 Bot Commands & Usage

| Command | Action |
| :--- | :--- |
| `/start` | Initializes the bot and shows the main menu |
| **Select Days** | Opens the interactive monthly calendar |
| **Calendar Click** | Toggles a specific date (Select/Deselect) |
| **Cancel** | Clears current interaction and closes the menu |

---
