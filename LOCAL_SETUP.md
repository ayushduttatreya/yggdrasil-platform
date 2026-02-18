# Local Development Setup

 Since Docker encountered permission issues, you can run the application directly on your machine.

## 1. Prerequisites
- **Node.js** (Installed)
- **PostgreSQL** (Running locally)
- **Redis** (Running locally)

## 2. Environment Configuration
Update your `.env` file in `/home/ayush/projects/Yggdrasil/.env`.
Specifically, change the `DATABASE_URL` to match your local PostgreSQL credentials:

```bash
# Example: postgres://username:password@localhost:5432/database_name
DATABASE_URL=postgresql://your_local_user:your_local_password@localhost:5432/yggdrasil
```

## 3. Database Setup
Run these commands from the `server/` directory:

```bash
cd server
npm install
npm run migrate  # Creates tables
npm run seed     # Populates agents
```

## 4. Start the Application
You will need two terminal windows:

**Terminal 1 (Server):**
```bash
cd server
npm run dev
```

**Terminal 2 (Client):**
```bash
cd client
npm run dev
```

## 5. View App
Open [http://localhost:5173](http://localhost:5173) in your browser.
