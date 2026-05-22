# LinguaLink AI - Open Source Setup Guide

## Overview
LinguaLink AI is a lightweight, real-time multilingual chat translation platform powered by Google Gemini AI. It is designed to be ephemeral, privacy-focused, and extremely easy to use.

## Features
- **Real-Time Translation:** Chat with anyone in their preferred language instantly.
- **AI Suggestions:** Get smart reply recommendations based on chat context.
- **OCR Translation:** Upload images and translate extracted text on the fly.
- **Voice Support:** Use voice-to-text for input and text-to-speech for output.
- **Database-less:** No storage, no tracking—just pure communication.
- **One-Click Copy:** Easily copy original or translated text.

## Tech Stack
- **Frontend:** React, Tailwind CSS, Socket.IO Client, Tesseract.js, Lucide Icons.
- **Backend:** Node.js, Express, Socket.IO, Google Generative AI (Gemini).

## Prerequisites
- Node.js (v16+)
- A Google Gemini API Key (Get one at [aistudio.google.com](https://aistudio.google.com/))

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/your-username/lingualink-ai.git
cd lingualink-ai
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory:
```env
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Frontend Setup
```bash
cd ../client
npm install
```
Create a `.env` file in the `client` directory:
```env
REACT_APP_SOCKET_URL=http://localhost:5000
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Run the Application
Start the backend (from `server` folder):
```bash
npm start
```
Start the frontend (from `client` folder):
```bash
npm start
```

## How to Use
1. Enter your **Username**.
2. Enter a **Room ID** (share this with friends to chat together).
3. Select your **Preferred Language**.
4. Start chatting! Messages from others will be automatically translated into your language.
5. Use the **Camera icon** for OCR translation and the **Mic icon** for voice input.
6. Click the **Copy icon** on any message to copy it instantly.

## License
MIT Open Source License. Feel free to contribute and improve LinguaLink AI!
