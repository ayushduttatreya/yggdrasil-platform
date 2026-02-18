const pool = require('./pool');

const createTables = async () => {
    const queryText = `
    CREATE EXTENSION IF NOT EXISTS "pgcrypto";

    CREATE TABLE IF NOT EXISTS users (
      id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      email         VARCHAR(255) UNIQUE NOT NULL,
      name          VARCHAR(255) NOT NULL,
      department    VARCHAR(10) NOT NULL CHECK (department IN ('ENG','ECO','MGT','COM','LAW','COMM')),
      role          VARCHAR(10) DEFAULT 'student' CHECK (role IN ('student','faculty','admin')),
      google_id     VARCHAR(255),
      avatar_url    TEXT,
      created_at    TIMESTAMPTZ DEFAULT NOW(),
      last_login    TIMESTAMPTZ
    );

    CREATE TABLE IF NOT EXISTS agents (
      id            VARCHAR(20) PRIMARY KEY,
      department    VARCHAR(10) NOT NULL,
      name          VARCHAR(100) NOT NULL,
      description   TEXT NOT NULL,
      system_prompt TEXT NOT NULL,
      model         VARCHAR(60) DEFAULT 'gemini-1.5-pro',
      temperature   FLOAT DEFAULT 0.7,
      max_tokens    INT DEFAULT 2048,
      is_active     BOOLEAN DEFAULT TRUE,
      icon_emoji    VARCHAR(10),
      created_at    TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id       UUID REFERENCES users(id) ON DELETE CASCADE,
      agent_id      VARCHAR(20) REFERENCES agents(id),
      title         VARCHAR(255) DEFAULT 'New Session',
      created_at    TIMESTAMPTZ DEFAULT NOW(),
      updated_at    TIMESTAMPTZ DEFAULT NOW(),
      is_active     BOOLEAN DEFAULT TRUE
    );

    CREATE TABLE IF NOT EXISTS messages (
      id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      session_id    UUID REFERENCES sessions(id) ON DELETE CASCADE,
      role          VARCHAR(15) CHECK (role IN ('user','assistant')),
      content       TEXT NOT NULL,
      tokens_used   INT DEFAULT 0,
      created_at    TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_messages_session ON messages(session_id, created_at ASC);

    CREATE TABLE IF NOT EXISTS usage_events (
      id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id       UUID REFERENCES users(id),
      agent_id      VARCHAR(20) REFERENCES agents(id),
      session_id    UUID REFERENCES sessions(id),
      event_type    VARCHAR(30),
      tokens        INT DEFAULT 0,
      latency_ms    INT DEFAULT 0,
      created_at    TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS feedback (
      id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      session_id    UUID REFERENCES sessions(id),
      user_id       UUID REFERENCES users(id),
      agent_id      VARCHAR(20) REFERENCES agents(id),
      rating        SMALLINT CHECK (rating BETWEEN 1 AND 5),
      comment       TEXT,
      created_at    TIMESTAMPTZ DEFAULT NOW()
    );
  `;

    try {
        await pool.query(queryText);
        console.log('Tables created successfully');
        process.exit(0);
    } catch (err) {
        console.error('Error creating tables', err);
        process.exit(1);
    }
};

createTables();
