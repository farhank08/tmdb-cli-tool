# TMDB CLI Tool

![Node.js v25](https://img.shields.io/badge/node-v25.x-brightgreen)
![CLI](https://img.shields.io/badge/type-CLI-blue)
![TMDB](https://img.shields.io/badge/API-TMDB-01b4e4)
![License](https://img.shields.io/badge/license-ISC-lightgrey)

A lightweight **command-line interface (CLI)** application built with **Node.js (v25)** that connects to the **The Movie Database (TMDB) API**. The tool allows users to query movie-related data directly from the terminal using structured commands and options.

Project from https://roadmap.sh/projects/tmdb-cli

---

## 📦 Features

- CLI-based interaction using `commander`
- Fetches data from the TMDB public API
- Environment-based API key management
- Axios-based API client abstraction
- ES Modules (`type: module`)
- Simple, extensible command structure

---

## 🧱 Project Structure

```text
TMDB CLI Tool/
├── index.js          # CLI entry point and command definitions
├── apiClient.js      # Configured Axios client for TMDB API
├── package.json
├── package-lock.json
├── .env              # TMDB API key configuration
└── .gitignore
```

---

## ⚙️ Tech Stack

| Layer         | Technology                |
| ------------- | ------------------------- |
| Runtime       | Node.js v25               |
| CLI Framework | Commander.js              |
| HTTP Client   | Axios                     |
| External API  | TMDB (The Movie Database) |

---

## 🔐 Environment Configuration

This project requires a **TMDB API key**.

Create a `.env` file in the project root:

```env
TMDB_API_KEY=your_tmdb_api_key
```

---

## 🧠 Architecture Overview

```text
CLI Command
   │
Commander Parser
   │
apiClient (Axios)
   │
TMDB REST API
```

---

## 📡 CLI Commands

The CLI is powered by `commander` and parses arguments via `process.argv`.

Example structure:

```bash
node index.js [options]
```

> Commands and options are defined in `index.js` and can be easily extended to support additional TMDB endpoints.

---

## 🧪 Example Usage

```bash
node index.js --help
```

```bash
node index.js --type value
```

```bash
node index.js --type value --page value
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd tmdb-cli-tool
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create `.env` and add your TMDB API key (see above).

### 4. Run the CLI

```bash
node index.js --type value
```

---

## 🔌 API Client

The `apiClient.js` module:

- Loads environment variables
- Configures a reusable Axios instance
- Centralizes TMDB base URL and authentication

This keeps API concerns separated from CLI command logic.

---

## 📄 License

This project is licensed under the ISC License.
