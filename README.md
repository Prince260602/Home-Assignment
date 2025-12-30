# Pastebin-Lite (Take-Home Assignment)

A simple Pastebin-like web application built using **Node.js** and **Express.js**.  
Users can create text pastes and share a URL to view them.  
Pastes can optionally expire based on **time (TTL)** or **view count limits**.

This project satisfies all requirements mentioned in the assignment, including
persistent storage, safe rendering, and deterministic testing support.

Video link (View Demo) : https://drive.google.com/file/d/1SXpmHUIBw_WZ_VDfQBS0Uo47KwxorV6c/view?usp=sharing

---

##  Features

- Create a paste with arbitrary text
- Generate a shareable URL
- View paste via API or HTML page
- Optional constraints:
  - Time-based expiry (TTL)
  - View count limit
- Deterministic expiry testing using `TEST_MODE`
- Persistent storage using SQLite
- Safe rendering (no script execution)

---

##  Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** SQLite (file-based, persistent)
- **Frontend:** Simple HTML (server-rendered)

---

---

## 📦 Installation & Running Locally

### 1️⃣ Prerequisites

- Node.js (v18+ recommended)
- npm

Check versions:
```bash
node -v
npm -v
git clone <your-github-repo-url>
cd pastebin-lite
npm install
mkdir data
Create .env and past this in your .env
PORT=3000
TEST_MODE=0
Run the server using this command 
npm start
```
