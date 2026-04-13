CREATE TABLE IF NOT EXISTS conversations (
  id UUID PRIMARY KEY,
  user_id TEXT NOT NULL,
  title VARCHAR(120) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL,
  last_message_at TIMESTAMP NULL
);

CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY,
  conversation_id UUID NOT NULL,
  role VARCHAR(20) NOT NULL,
  content TEXT NOT NULL,
  status VARCHAR(20) NOT NULL,
  error_code VARCHAR(80) NULL,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS stream_response_segments (
  id UUID PRIMARY KEY,
  message_id UUID NOT NULL,
  seq INT NOT NULL,
  delta TEXT NOT NULL,
  received_at TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS deletion_actions (
  id UUID PRIMARY KEY,
  user_id TEXT NOT NULL,
  target_type VARCHAR(20) NOT NULL,
  target_id UUID NOT NULL,
  request_id VARCHAR(120) NOT NULL UNIQUE,
  result VARCHAR(30) NOT NULL,
  created_at TIMESTAMP NOT NULL
);
