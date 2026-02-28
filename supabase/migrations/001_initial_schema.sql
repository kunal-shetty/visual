-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255),
  name VARCHAR(255),
  avatar_url VARCHAR(500),
  tier VARCHAR(20) DEFAULT 'free', -- free, pro, enterprise
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login_at TIMESTAMP WITH TIME ZONE
);

-- Create presentations table
CREATE TABLE IF NOT EXISTS presentations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  topic VARCHAR(1000),
  theme VARCHAR(50) DEFAULT 'dark', -- dark, light, minimal, corporate
  audience VARCHAR(50),
  tone VARCHAR(50),
  html_content TEXT,
  thumbnail_url VARCHAR(500),
  status VARCHAR(20) DEFAULT 'draft', -- draft, generated, exported
  version INT DEFAULT 1,
  is_public BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  generated_at TIMESTAMP WITH TIME ZONE
);

-- Create generations table (track all generation jobs)
CREATE TABLE IF NOT EXISTS generations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  presentation_id UUID NOT NULL REFERENCES presentations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(20) DEFAULT 'queued', -- queued, processing, complete, failed
  input_tokens INT,
  output_tokens INT,
  estimated_cost DECIMAL(10, 4),
  error_message TEXT,
  error_code VARCHAR(50),
  retry_count INT DEFAULT 0,
  started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE,
  metadata JSONB, -- Stores generation config and results
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create usage metrics table
CREATE TABLE IF NOT EXISTS usage_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  month DATE,
  token_usage INT DEFAULT 0,
  generation_count INT DEFAULT 0,
  storage_bytes BIGINT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX idx_presentations_user ON presentations(user_id);
CREATE INDEX idx_presentations_created ON presentations(created_at DESC);
CREATE INDEX idx_presentations_status ON presentations(status);
CREATE INDEX idx_generations_user ON generations(user_id);
CREATE INDEX idx_generations_presentation ON generations(presentation_id);
CREATE INDEX idx_generations_status ON generations(status);
CREATE INDEX idx_generations_created ON generations(created_at DESC);
CREATE INDEX idx_usage_metrics_user ON usage_metrics(user_id);
CREATE INDEX idx_usage_metrics_month ON usage_metrics(month);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE presentations ENABLE ROW LEVEL SECURITY;
ALTER TABLE generations ENABLE ROW LEVEL SECURITY;
ALTER TABLE usage_metrics ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for users (can view own profile)
CREATE POLICY "Users can view own profile"
  ON users
  FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON users
  FOR UPDATE
  USING (auth.uid() = id);

-- Create RLS policies for presentations
CREATE POLICY "Users can view own presentations"
  ON presentations
  FOR SELECT
  USING (auth.uid() = user_id OR is_public = TRUE);

CREATE POLICY "Users can create presentations"
  ON presentations
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own presentations"
  ON presentations
  FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own presentations"
  ON presentations
  FOR DELETE
  USING (auth.uid() = user_id);

-- Create RLS policies for generations
CREATE POLICY "Users can view own generations"
  ON generations
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create generations"
  ON generations
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own generations"
  ON generations
  FOR UPDATE
  USING (auth.uid() = user_id);

-- Create RLS policies for usage metrics
CREATE POLICY "Users can view own usage metrics"
  ON usage_metrics
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create usage metrics"
  ON usage_metrics
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);
