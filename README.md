# Telegram Liefertage Bot

Ein einfacher Telegram-Bot, mit dem Nutzer ihre Liefertage in einem interaktiven Kalender auswählen können.

## Funktionen

* Anzeige eines Monatskalenders im Inline-Keyboard
* Auswahl mehrerer Tage (markiert mit ❗)
* Abbrechen der Auswahl
* Speicherung der ausgewählten Tage pro Nutzer (im Speicher, ohne Datenbank)

## Voraussetzungen

* Node.js (v18+ empfohlen)
* Ein Telegram-Bot-Token (vom [BotFather](https://t.me/botfather) erstellt)
* npm oder yarn

## Installation

1. Repository klonen:

```bash
git clone https://github.com/YaroslavOstapenko/tgBot-delivery-calendar.git
cd telegram-liefertage-bot
```

2. Abhängigkeiten installieren:

```bash
npm install
```

3. `.env` Datei erstellen:

```
TELEGRAM_BOT_TOKEN=DEIN_BOT_TOKEN_HIER
```

## Starten des Bots

```bash
node bot.js
```

## Nutzung

* `/start` – Startet den Bot und zeigt die Menüoptionen.
* **Liefertage auswählen** – Öffnet den Monatskalender als Inline-Keyboard.
* Klick auf einen Tag – Markiert/entmarkiert den Tag.
* **Abbrechen** – Bricht die Auswahl ab.

## Code-Struktur

* `index.js` – Hauptdatei des Bots
* `userDays` – Speichert die ausgewählten Tage pro Nutzer (Map)
* `buildCalendar(userId)` – Generiert das Inline-Keyboard für den aktuellen Monat
* Callback-Query-Handler – Reagiert auf Klicks im Kalender

## Logging

Der Bot loggt alle Aktionen in die Konsole:

* Benutzer startet den Bot
* Nachrichten der Benutzer
* Klicks auf Kalendertage
* Abbruchaktionen

Beispiel:

```
[2026-02-01T12:34:56.789Z] User 123456789 started the bot
[2026-02-01T12:35:01.123Z] User 123456789 sent message: Liefertage auswählen
[2026-02-01T12:35:05.456Z] User 123456789 clicked: day_5
[2026-02-01T12:35:05.456Z] User 123456789 selected days: 5
```

## 🎥 Demonstration

Hier können Sie ein Video der Anwendung in Aktion sehen:

* [Telegram Liefertage Bot Demo](https://youtu.be/5mV6M3ULiu8)

## Hinweise

* Momentan werden die ausgewählten Tage nur im Speicher gehalten. Bei Neustart des Bots gehen die Daten verloren.
* Die Monatsnamen werden auf Deutsch angezeigt.

---
