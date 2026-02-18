# Yggdrasil
> *The Digital Twin of Academic Knowledge for Birla Global University.*

Yggdrasil is an intelligent, agent-based academic platform that reimagines the university experience. It provides students with specialized AI mentors for each of the 7 schools at BGU, wrapped in an immersive "Obsidian Luxury" interface that emphasizes depth, focus, and discovery.

![Yggdrasil Banner](https://via.placeholder.com/1200x600/060608/c9973e?text=YGGDRASIL)

## 🌌 The Vision
Yggdrasil replaces the traditional, sterile LMS with a **Digital Realm**.
- **Act I (The Threshold)**: Arrival. A parametric constellation of knowledge nodes greets the user.
- **Act II (The Choice)**: Selecting a School. Huge, cinematic cards represent the 7 disciplines.
- **Act III (The Grove)**: Department Hub. A quiet, editorial list of specialized agents.
- **Act IV (The Conversation)**: Deep work. A distraction-free chat interface with "visual typing" that feels like a living connection.

## ✨ Features

### 🏛️ 7 Specialized Schools
Fully modeled departments with unique color identities:
1.  **School of Management** (Amber)
2.  **School of Communication** (Teal)
3.  **School of Economics** (Forest)
4.  **School of Commerce** (Rose)
5.  **School of Law** (Violet)
6.  **School of Applied Sciences** (Terra Cotta)
7.  **School of Engineering & Technology** (Steel Blue)

### 🤖 Intelligent Agents
- **Streaming Responses**: Real-time token streaming for a natural reading cadence.
- **Context Awareness**: Agents know their specific department and role (e.g., "Dr. A. Vance - Advanced Physics").
- **Session Memory**: Persistent chat history stored in PostgreSQL.

### 🎨 Design System: "Obsidian Luxury"
- **Typography**: `Cormorant Garamond` (Headings) + `DM Sans` (Body).
- **Palette**: `bg-void` (#060608) with Gold accents.
- **Motion**: `Framer Motion` for weighty, deliberate animations (400ms+).

## 🛠️ Tech Stack

### Client
- **Framework**: React 19 (Vite)
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **State**: Zustand
- **Routing**: React Router v7

### Server
- **Runtime**: Node.js
- **Framework**: Express
- **Database**: PostgreSQL (via `pg`)
- **AI Integration**: Google Gemini API (via `langchain` - planned)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL (Local or Docker)
- Google Gemini API Key (Optional for full AI features)

### 1. Installation
Clone the repo and install dependencies for both client and server:

```bash
# Root directory
npm install 

# Install Client
cd client
npm install

# Install Server
cd ../server
npm install
```

### 2. Configuration
Create a `.env` file in the root directory:

```env
# Server
PORT=3001
DATABASE_URL=postgresql://user:password@localhost:5432/yggdrasil
JWT_SECRET=your_super_secret_key
GOOGLE_API_KEY=your_gemini_key

# Client
VITE_API_BASE_URL=http://localhost:3001/api/v1
```

### 3. Database Setup
Run migrations and seed data:

```bash
cd server
npm run migrate # Creates users, sessions, messages tables
npm run seed    # Populates the 42 specialized agents
```

### 4. Running the App
Run both client and server concurrently:

```bash
# Terminal 1 (Server)
cd server
npm run dev

# Terminal 2 (Client)
cd client
npm run dev
```

Visit `http://localhost:5173` to enter the realm.

---

## 🧪 Development Notes

### Auth Bypass
For testing, the app is currently configured to **auto-login** as a "Test Voyager" (Admin) if no session is found. This bypasses the login screen to speed up development.
- To disable: Edit `client/src/store/useStore.js` and remove the bypass block in `checkAuth`.

### Project Structure
```
yggdrasil/
├── client/           # React Frontend
│   ├── src/
│   │   ├── components/  # Atomic UI (ConstellationCanvas, StreamingText)
│   │   ├── pages/       # Route Views (Landing, DeptHub, Chat)
│   │   └── store/       # Zustand Global State
├── server/           # Express Backend
│   ├── src/
│   │   ├── controllers/ # Logic
│   │   ├── routes/      # API Endpoints
│   │   └── db/          # Database Pool & Migrations
└── Dockerfile The 
```

---

*Built for the BGU Hackathon 2026. Designed by Ayush.*
