# Video2Summary – KI-gestützte Video-Transkription & Zusammenfassung

Eine vollständige Web-Anwendung zur automatischen Transkription von Videos mit OpenAI Whisper und KI-gestützter Zusammenfassung mit GPT-4.

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![OpenAI](https://img.shields.io/badge/OpenAI-Whisper%20%26%20GPT--4-orange.svg)](https://openai.com/)

---

## ✨ Features

- 🎥 **Video-Upload mit Drag & Drop**
  - Unterstützung für MP4, MOV, AVI, MKV, WEBM
  - Live-Fortschrittsanzeige
  - Bis zu 500 MB Dateigröße (konfigurierbar)

- ✍️ **Automatische Transkription**
  - OpenAI Whisper API Integration
  - Audio-Extraktion mit FFmpeg
  - Deutsche Spracherkennung (konfigurierbar)

- 🧠 **KI-Zusammenfassung in 3 Detailstufen**
  - **Kurz**: 3-5 Sätze Überblick
  - **Mittel**: Strukturiert mit Hauptthemen
  - **Ausführlich**: Detailliert mit Action Items
  - Powered by GPT-4

- 📄 **Multi-Format Export**
  - Plain Text (.txt)
  - Markdown (.md)
  - Microsoft Word (.docx)
  - Copy-to-Clipboard Funktion

- 🔒 **Datenschutz & Automatische Bereinigung**
  - Lokale Datenspeicherung
  - Automatische Löschung nach 24 Stunden (konfigurierbar)
  - Keine permanente Datenhaltung

---

## 🚀 Quick Start

### Voraussetzungen

- Node.js 18+
- FFmpeg
- OpenAI API Key

### Installation

```bash
# 1. Alle Abhängigkeiten installieren
npm run install-all

# 2. Umgebungsvariablen konfigurieren
cp .env.example .env
# .env bearbeiten und OPENAI_API_KEY eintragen

# 3. Anwendung starten
npm run dev
```

Die App läuft nun auf:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001

📖 **Detaillierte Anleitung**: Siehe [SETUP.md](SETUP.md)

---

## 📚 Dokumentation

- **[SETUP.md](SETUP.md)** - Schritt-für-Schritt Installationsanleitung
- **[DOCUMENTATION.md](DOCUMENTATION.md)** - Vollständige technische Dokumentation
- **[CLAUDE.md](CLAUDE.md)** - Architektur-Übersicht für Claude Code
- **[TODO.md](TODO.md)** - Geplante Features und Verbesserungen

---

## 🏗️ Tech Stack

**Backend:**
- Express.js (Node.js)
- OpenAI API (Whisper & GPT-4)
- FFmpeg (Audio-Verarbeitung)
- Multer (File Upload)

**Frontend:**
- React 18 mit Hooks
- Vite (Build-Tool)
- Axios (HTTP-Client)
- Responsive CSS

---

## 📂 Projekt-Struktur

```
transkripte/
├── server/               # Backend (Express.js)
│   ├── routes/          # API-Endpunkte
│   ├── services/        # Business Logic (Transcription, Summarization, Export)
│   └── utils/           # Helper-Funktionen
├── client/              # Frontend (React)
│   └── src/
│       ├── components/  # React-Komponenten
│       └── App.jsx      # Haupt-App
└── uploads/             # Video-Upload-Verzeichnis
```

---

## 🎯 Verwendung

1. **Video hochladen**: Ziehen Sie eine Video-Datei in den Upload-Bereich
2. **Transkribieren**: Klicken Sie auf "Transkribieren" und warten Sie
3. **Zusammenfassen**: Wählen Sie eine Detailstufe und klicken Sie auf "Zusammenfassen"
4. **Exportieren**: Laden Sie das Ergebnis in Ihrem bevorzugten Format herunter

---

## ⚙️ Konfiguration

Umgebungsvariablen in `.env`:

```env
OPENAI_API_KEY=sk-...        # Erforderlich
PORT=3001                     # Backend-Port
MAX_FILE_SIZE=524288000       # 500 MB
RETENTION_HOURS=24            # Auto-Delete nach 24h
```

---

## 🛠️ Entwicklung

```bash
# Entwicklungsmodus (Backend + Frontend)
npm run dev

# Nur Backend
npm run server

# Nur Frontend
npm run client

# Produktions-Build
npm run build
npm start
```

---

## 📊 API-Endpunkte

- `POST /api/video/upload` - Video hochladen
- `POST /api/video/transcribe` - Transkription starten
- `POST /api/video/summarize` - Zusammenfassung erstellen
- `POST /api/video/export` - Als Datei exportieren
- `GET /api/health` - Server-Status

Siehe [DOCUMENTATION.md](DOCUMENTATION.md) für Details.

---

## 🐛 Troubleshooting

**FFmpeg nicht gefunden?**
```bash
# macOS
brew install ffmpeg

# Ubuntu
sudo apt install ffmpeg
```

**OpenAI API Fehler?**
- Überprüfen Sie Ihren API-Key in `.env`
- Stellen Sie sicher, dass Sie Guthaben haben
- Testen Sie den Key: `curl https://api.openai.com/v1/models -H "Authorization: Bearer YOUR_KEY"`

Weitere Hilfe: [DOCUMENTATION.md - Fehlerbehebung](DOCUMENTATION.md#fehlerbehebung)

---

## 🔮 Geplante Features

- User Authentication
- Datenbank-Integration
- Batch-Verarbeitung
- Cloud-Storage (S3)
- Untertitel-Generierung (SRT/VTT)
- Mehrsprachige UI

Vollständige Liste: [TODO.md](TODO.md)

---

## 📄 Lizenz

MIT License

---

## 🙏 Credits

- **Transkription**: [OpenAI Whisper](https://openai.com/research/whisper)
- **Zusammenfassung**: [OpenAI GPT-4](https://openai.com/gpt-4)
- **Audio-Verarbeitung**: [FFmpeg](https://ffmpeg.org/)

---

**Erstellt mit ❤️ für effiziente Video-Transkription**


