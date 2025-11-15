# Video2Summary - Vollständige Dokumentation

## Inhaltsverzeichnis

1. [Überblick](#überblick)
2. [Architektur](#architektur)
3. [Installation](#installation)
4. [Konfiguration](#konfiguration)
5. [Verwendung](#verwendung)
6. [API-Dokumentation](#api-dokumentation)
7. [Komponenten-Übersicht](#komponenten-übersicht)
8. [Entwicklung](#entwicklung)
9. [Deployment](#deployment)
10. [Fehlerbehebung](#fehlerbehebung)

---

## Überblick

**Video2Summary** ist eine vollständige Web-Anwendung zur automatischen Transkription und KI-gestützten Zusammenfassung von Video-Dateien. Die Anwendung nutzt OpenAI Whisper für Speech-to-Text und GPT-4 für intelligente Textzusammenfassungen.

### Hauptfunktionen

- 🎥 **Video-Upload**: Drag & Drop Upload mit Fortschrittsanzeige
- ✍️ **Automatische Transkription**: Konvertierung von Video zu Text via Whisper API
- 🧠 **KI-Zusammenfassung**: Strukturierte Zusammenfassungen in drei Detailstufen
- 📄 **Multi-Format Export**: Download als TXT, Markdown oder DOCX
- 📋 **Copy-to-Clipboard**: Schnelles Kopieren von Transkripten und Zusammenfassungen
- 🔒 **Datenschutz**: Automatische Löschung alter Dateien nach konfigurierbarer Zeit

---

## Architektur

### Tech Stack

**Backend:**
- Node.js (v18+)
- Express.js (Web-Framework)
- OpenAI API (Whisper & GPT-4)
- FFmpeg (Audio-Extraktion)
- Multer (File Upload)

**Frontend:**
- React 18
- Vite (Build-Tool)
- Axios (HTTP-Client)
- Moderne CSS (Responsive Design)

### Projektstruktur

```
transkripte/
├── server/                    # Backend (Node.js/Express)
│   ├── index.js              # Server-Einstiegspunkt
│   ├── routes/
│   │   └── video.js          # Video-API-Endpunkte
│   ├── services/
│   │   ├── transcription.js  # Whisper-Integration
│   │   ├── summarization.js  # GPT-4-Integration
│   │   └── export.js         # Export-Funktionen
│   └── utils/
│       ├── fileHandler.js    # Datei-Operationen
│       └── cleanup.js        # Automatische Bereinigung
├── client/                    # Frontend (React)
│   ├── src/
│   │   ├── components/       # React-Komponenten
│   │   │   ├── VideoUploader.jsx
│   │   │   ├── TranscriptDisplay.jsx
│   │   │   ├── SummaryDisplay.jsx
│   │   │   └── ExportButtons.jsx
│   │   ├── App.jsx           # Haupt-App-Komponente
│   │   ├── App.css           # Haupt-Styling
│   │   ├── index.css         # Globale Styles
│   │   └── main.jsx          # React-Einstiegspunkt
│   ├── index.html            # HTML-Template
│   ├── vite.config.js        # Vite-Konfiguration
│   └── package.json          # Frontend-Abhängigkeiten
├── uploads/                   # Video-Upload-Verzeichnis (auto-erstellt)
├── package.json              # Root-Abhängigkeiten
├── .env.example              # Umgebungsvariablen-Template
└── README.md                 # Projekt-README

```

### Datenfluss

```
1. User lädt Video hoch (Frontend)
   ↓
2. Video wird auf Server gespeichert (Multer)
   ↓
3. Audio wird aus Video extrahiert (FFmpeg)
   ↓
4. Audio wird transkribiert (OpenAI Whisper)
   ↓
5. Transkript wird zusammengefasst (OpenAI GPT-4)
   ↓
6. Ergebnisse werden angezeigt (Frontend)
   ↓
7. Export in gewünschtem Format (TXT/MD/DOCX)
```

---

## Installation

### Voraussetzungen

- Node.js 18+ und npm
- FFmpeg (für Audio-Extraktion)
- OpenAI API Key

#### FFmpeg installieren

**macOS:**
```bash
brew install ffmpeg
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install ffmpeg
```

**Windows:**
Download von https://ffmpeg.org/download.html

### Schritt-für-Schritt Installation

1. **Repository klonen oder Dateien herunterladen**

2. **Abhängigkeiten installieren**
```bash
# Root-Abhängigkeiten installieren
npm install

# In Client-Verzeichnis wechseln und Abhängigkeiten installieren
cd client
npm install
cd ..

# Alternativ: Alles mit einem Befehl
npm run install-all
```

3. **Umgebungsvariablen konfigurieren**
```bash
# .env.example kopieren
cp .env.example .env

# .env-Datei bearbeiten und OpenAI API Key eintragen
```

---

## Konfiguration

### Umgebungsvariablen (.env)

```env
# OpenAI API Configuration
OPENAI_API_KEY=sk-your-api-key-here

# Server Configuration
PORT=3001
NODE_ENV=development

# File Storage
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=524288000     # 500MB in Bytes
RETENTION_HOURS=24          # Dateien werden nach 24h gelöscht

# CORS
CLIENT_URL=http://localhost:5173
```

### Wichtige Konfigurationsoptionen

**MAX_FILE_SIZE**: Maximale Upload-Größe in Bytes
- Standard: 500MB (524288000 Bytes)
- Für größere Videos erhöhen

**RETENTION_HOURS**: Automatische Löschung alter Dateien
- Standard: 24 Stunden
- 0 = keine automatische Löschung

**PORT**: Backend-Server-Port
- Standard: 3001
- Bei Änderung auch Vite-Proxy anpassen

---

## Verwendung

### Entwicklungsmodus starten

```bash
# Startet Backend und Frontend gleichzeitig
npm run dev
```

Dies startet:
- Backend auf http://localhost:3001
- Frontend auf http://localhost:5173

### Einzeln starten

```bash
# Nur Backend
npm run server

# Nur Frontend (in separatem Terminal)
npm run client
```

### Produktions-Build

```bash
# Frontend bauen
npm run build

# Produktions-Server starten
npm start
```

### Anwendung benutzen

1. **Video hochladen**
   - Öffne http://localhost:5173
   - Ziehe Video in Upload-Bereich oder klicke zum Auswählen
   - Unterstützte Formate: MP4, MOV, AVI, MKV, WEBM

2. **Transkribieren**
   - Klicke auf "Transkribieren"
   - Warte, während Audio extrahiert und transkribiert wird
   - Transkript wird angezeigt

3. **Zusammenfassen**
   - Wähle Zusammenfassungstyp (Kurz/Mittel/Ausführlich)
   - Klicke auf "Zusammenfassen"
   - Zusammenfassung wird generiert und angezeigt

4. **Exportieren**
   - Wähle Format (TXT, Markdown oder DOCX)
   - Datei wird automatisch heruntergeladen

---

## API-Dokumentation

### Basis-URL
```
http://localhost:3001/api
```

### Endpunkte

#### 1. Video hochladen
```
POST /video/upload
Content-Type: multipart/form-data

Body:
  video: File (Video-Datei)

Response:
{
  "success": true,
  "fileId": "uuid",
  "filename": "original-name.mp4",
  "path": "/path/to/file",
  "size": 12345678
}
```

#### 2. Video transkribieren
```
POST /video/transcribe
Content-Type: application/json

Body:
{
  "filePath": "/path/to/video.mp4"
}

Response:
{
  "success": true,
  "transcript": "Transkribierter Text...",
  "language": "de"
}
```

#### 3. Transkript zusammenfassen
```
POST /video/summarize
Content-Type: application/json

Body:
{
  "transcript": "Langer Text...",
  "summaryType": "medium"  // "short" | "medium" | "detailed"
}

Response:
{
  "success": true,
  "summary": "Zusammengefasster Text..."
}
```

#### 4. Exportieren
```
POST /video/export
Content-Type: application/json

Body:
{
  "transcript": "Transkript...",
  "summary": "Zusammenfassung...",
  "format": "txt",  // "txt" | "md" | "docx"
  "filename": "mein-video"
}

Response: File download (binary data)
```

#### 5. Video löschen
```
DELETE /video/delete/:filePath

Response:
{
  "success": true
}
```

#### 6. Health Check
```
GET /health

Response:
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Fehler-Responses

Alle Endpunkte können folgende Fehler zurückgeben:

```json
{
  "error": "Fehlerbeschreibung"
}
```

HTTP Status Codes:
- 400: Bad Request (fehlende Parameter)
- 500: Server Error (Verarbeitungsfehler)

---

## Komponenten-Übersicht

### Backend-Komponenten

#### server/index.js
Haupt-Server-Datei mit:
- Express-App-Setup
- Middleware-Konfiguration
- Upload-Verzeichnis-Verwaltung
- Automatische Cleanup-Routine (stündlich)

#### server/routes/video.js
API-Routen für:
- Video-Upload (mit Multer)
- Transkription-Triggering
- Zusammenfassung-Generierung
- Export-Handling
- Datei-Löschung

#### server/services/transcription.js
OpenAI Whisper Integration:
- `transcribeVideo(audioPath)`: Transkribiert Audio-Datei
- Verwendet Whisper-1-Modell
- Standard-Sprache: Deutsch (auto-detect möglich)
- Gibt Text, Sprache und Dauer zurück

#### server/services/summarization.js
OpenAI GPT-4 Integration:
- `summarizeText(text, type)`: Erstellt Zusammenfassung
- Drei Detailstufen mit unterschiedlichen Prompts
- Strukturierte Ausgabe mit Stichpunkten
- Deutsche Zusammenfassungen

#### server/services/export.js
Export-Funktionen:
- `exportToTxt()`: Plain Text mit Formatierung
- `exportToMarkdown()`: Markdown mit Überschriften
- `exportToDocx()`: Word-Dokument mit docx-Library

#### server/utils/fileHandler.js
Datei-Operationen:
- `extractAudio()`: FFmpeg-basierte Audio-Extraktion
- `deleteFile()`: Sichere Datei-Löschung
- `getFileSizeMB()`: Dateigröße berechnen
- `fileExists()`: Datei-Existenz prüfen

#### server/utils/cleanup.js
Automatische Bereinigung:
- `cleanupOldFiles()`: Löscht Dateien älter als RETENTION_HOURS
- Läuft stündlich im Hintergrund
- Logging aller Aktionen

### Frontend-Komponenten

#### App.jsx
Haupt-Anwendungslogik:
- State-Management für Video, Transkript, Zusammenfassung
- Workflow-Orchestrierung
- Verbindung zwischen allen Komponenten

#### VideoUploader.jsx
Upload-Interface:
- Drag & Drop Funktionalität
- Datei-Auswahl-Dialog
- Upload-Fortschrittsanzeige
- Format-Validierung
- Fehlerbehandlung

#### TranscriptDisplay.jsx
Transkript-Anzeige und -Steuerung:
- Transkription-Button
- Transkript-Anzeige mit Scrolling
- Copy-to-Clipboard
- Zusammenfassungsoptionen (Radiobuttons)
- Zusammenfassung-Trigger

#### SummaryDisplay.jsx
Zusammenfassungs-Anzeige:
- Formatierte Darstellung
- Absatz-basiertes Rendering
- Copy-to-Clipboard

#### ExportButtons.jsx
Export-Funktionalität:
- Drei Export-Buttons (TXT, MD, DOCX)
- Download-Handling mit Blob
- Automatische Dateinamen-Generierung

---

## Entwicklung

### Projekt-Scripts

```bash
# Entwicklung (Backend + Frontend parallel)
npm run dev

# Nur Backend starten
npm run server

# Nur Frontend starten
npm run client

# Frontend bauen
npm run build

# Produktion starten
npm start

# Alle Abhängigkeiten installieren
npm run install-all

# Tests laufen lassen (noch nicht implementiert)
npm test
```

### Code-Struktur Best Practices

1. **Backend**
   - Services sind unabhängig und wiederverwendbar
   - Fehlerbehandlung in jedem Service
   - Logging für wichtige Operationen
   - Async/Await für alle asynchronen Operationen

2. **Frontend**
   - Komponenten-basierte Architektur
   - Props für Datenweitergabe
   - useState für lokalen State
   - Axios für API-Calls
   - Error-Handling mit try/catch

### Neue Features hinzufügen

#### Backend-Endpoint hinzufügen

1. Route in `server/routes/video.js` definieren
2. Service-Funktion in passendem Service-File erstellen
3. Fehlerbehandlung implementieren
4. In DOCUMENTATION.md dokumentieren

#### Frontend-Komponente hinzufügen

1. Neue Komponente in `client/src/components/` erstellen
2. In `App.jsx` importieren und integrieren
3. Props definieren und verwenden
4. Styling in component-specific CSS oder App.css

### API-Keys und Sicherheit

**WICHTIG:**
- Niemals API-Keys in Code committen
- `.env` ist in `.gitignore`
- `secrets.env` ist ebenfalls in `.gitignore`
- `.env.example` zeigt nur die Struktur

### Debugging

**Backend:**
```bash
# Mit Logging
npm run server

# Mit Node Debugger
node --inspect server/index.js
```

**Frontend:**
- Browser DevTools (F12)
- React DevTools Extension
- Console.logs in Komponenten

---

## Deployment

### Vorbereitungen

1. **Environment Variables setzen**
   - Produktions-OpenAI API Key
   - Korrekte URLs für CORS
   - NODE_ENV=production

2. **Frontend bauen**
```bash
npm run build
```

3. **FFmpeg auf Server installieren**

### Deployment-Optionen

#### Option 1: Heroku

```bash
# Heroku CLI installieren und einloggen
heroku login

# App erstellen
heroku create video2summary

# Environment Variables setzen
heroku config:set OPENAI_API_KEY=your-key
heroku config:set NODE_ENV=production

# Buildpack für FFmpeg hinzufügen
heroku buildpacks:add https://github.com/jonathanong/heroku-buildpack-ffmpeg-latest.git

# Deployen
git push heroku main
```

#### Option 2: DigitalOcean/AWS/VPS

1. Server provisionieren (Node.js 18+)
2. FFmpeg installieren
3. Projekt klonen
4. `npm run install-all`
5. `.env` konfigurieren
6. `npm run build`
7. PM2 für Prozess-Management:

```bash
npm install -g pm2
pm2 start server/index.js --name video2summary
pm2 startup
pm2 save
```

8. Nginx als Reverse Proxy konfigurieren

#### Option 3: Docker

```dockerfile
# Dockerfile
FROM node:18

RUN apt-get update && apt-get install -y ffmpeg

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN cd client && npm install && npm run build

EXPOSE 3001

CMD ["npm", "start"]
```

### Post-Deployment

- HTTPS einrichten (Let's Encrypt)
- Monitoring aufsetzen (PM2, LogRocket, Sentry)
- Regelmäßige Backups
- Rate Limiting implementieren
- Maximale Upload-Größe anpassen

---

## Fehlerbehebung

### Häufige Probleme

#### 1. "OPENAI_API_KEY not found"
**Lösung:** `.env` Datei erstellen und API-Key eintragen

#### 2. "FFmpeg not found"
**Lösung:** FFmpeg installieren (siehe Installation)

#### 3. Upload schlägt fehl
**Ursachen:**
- Datei zu groß → MAX_FILE_SIZE erhöhen
- Falsches Format → Nur Video-Formate erlaubt
- Keine Schreibrechte → Upload-Verzeichnis-Permissions prüfen

#### 4. Transkription dauert sehr lange
**Normal:** Whisper API kann bei langen Videos mehrere Minuten brauchen
**Lösung:** Geduld oder kleinere Video-Segmente

#### 5. Port 3001 bereits belegt
**Lösung:** PORT in `.env` ändern und `vite.config.js` Proxy anpassen

#### 6. CORS-Fehler
**Lösung:** CLIENT_URL in `.env` prüfen

#### 7. "Cannot read property 'text' of undefined"
**Ursache:** Whisper API Fehler
**Lösung:** API-Key prüfen, OpenAI-Status checken

### Logs prüfen

**Backend:**
- Console-Output beim Starten mit `npm run dev`
- Alle wichtigen Operationen werden geloggt

**Frontend:**
- Browser DevTools Console (F12)
- Network Tab für API-Calls prüfen

### Support-Checkliste

Bei Problemen folgende Infos sammeln:
- [ ] Node.js Version (`node --version`)
- [ ] npm Version (`npm --version`)
- [ ] FFmpeg installiert? (`ffmpeg -version`)
- [ ] `.env` korrekt konfiguriert?
- [ ] Console-Fehler (Frontend)
- [ ] Server-Logs (Backend)
- [ ] Welcher Schritt schlägt fehl?

---

## Lizenz

MIT License - Siehe LICENSE-Datei

---

## Kontakt & Support

Bei Fragen oder Problemen:
1. Issues im Repository erstellen
2. Logs und Fehlerdetails beifügen
3. Verwendete Node/npm-Version angeben

---

**Erstellt mit ❤️ für effiziente Video-Transkription und -Zusammenfassung**
