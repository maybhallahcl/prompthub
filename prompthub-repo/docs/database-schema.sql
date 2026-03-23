CREATE TABLE roles (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE prompts (
  id VARCHAR(120) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  role_id INTEGER REFERENCES roles(id),
  owner VARCHAR(255),
  description TEXT,
  status VARCHAR(50) NOT NULL DEFAULT 'draft',
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE prompt_versions (
  id SERIAL PRIMARY KEY,
  prompt_id VARCHAR(120) REFERENCES prompts(id) ON DELETE CASCADE,
  version VARCHAR(50) NOT NULL,
  body TEXT NOT NULL,
  input_schema_name VARCHAR(255),
  output_schema_name VARCHAR(255),
  created_by VARCHAR(255),
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE(prompt_id, version)
);

CREATE TABLE tags (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE prompt_tags (
  prompt_id VARCHAR(120) REFERENCES prompts(id) ON DELETE CASCADE,
  tag_id INTEGER REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (prompt_id, tag_id)
);

CREATE TABLE workflow_chains (
  id VARCHAR(120) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE workflow_steps (
  id SERIAL PRIMARY KEY,
  chain_id VARCHAR(120) REFERENCES workflow_chains(id) ON DELETE CASCADE,
  step_order INTEGER NOT NULL,
  name VARCHAR(255) NOT NULL,
  prompt_id VARCHAR(120) REFERENCES prompts(id),
  input_mapping JSONB,
  output_mapping JSONB
);

CREATE TABLE prompt_ratings (
  id SERIAL PRIMARY KEY,
  prompt_id VARCHAR(120) REFERENCES prompts(id) ON DELETE CASCADE,
  rated_by VARCHAR(255) NOT NULL,
  score INTEGER NOT NULL CHECK (score BETWEEN 1 AND 5),
  feedback TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE prompt_usage_events (
  id BIGSERIAL PRIMARY KEY,
  prompt_id VARCHAR(120) REFERENCES prompts(id) ON DELETE SET NULL,
  username VARCHAR(255),
  context JSONB,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
