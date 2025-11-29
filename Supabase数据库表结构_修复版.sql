-- ========================================
-- Supabase 数据库表结构（修复版 v8.0.8.3）
-- 修复：id 字段从 UUID 改为 TEXT，兼容本地字符串 ID
-- ========================================

-- ⚠️ 如果已经创建了表，需要先删除旧表
-- DROP TABLE IF EXISTS words CASCADE;
-- DROP TABLE IF EXISTS grammar_exercises CASCADE;
-- DROP TABLE IF EXISTS learning_records CASCADE;
-- DROP TABLE IF EXISTS check_in_records CASCADE;
-- DROP TABLE IF EXISTS grammar_learning_records CASCADE;
-- DROP TABLE IF EXISTS users CASCADE;

-- 1. 单词表 (words)
CREATE TABLE IF NOT EXISTS words (
    id TEXT PRIMARY KEY,  -- 🔧 修复：改为 TEXT 类型，兼容字符串 ID
    word TEXT NOT NULL,
    phonetic TEXT,
    part_of_speech TEXT,
    chinese_meaning TEXT,
    textbook TEXT,
    level TEXT,
    unit TEXT,
    example_sentence TEXT,
    sentence_translation TEXT,
    examples JSONB DEFAULT '[]'::jsonb,
    usage TEXT,
    phrases JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引提升查询性能
CREATE INDEX IF NOT EXISTS idx_words_textbook ON words(textbook);
CREATE INDEX IF NOT EXISTS idx_words_level ON words(level);
CREATE INDEX IF NOT EXISTS idx_words_unit ON words(unit);
CREATE INDEX IF NOT EXISTS idx_words_word ON words(word);

-- 2. 语法练习表 (grammar_exercises)
CREATE TABLE IF NOT EXISTS grammar_exercises (
    id TEXT PRIMARY KEY,  -- 🔧 修复：改为 TEXT 类型，兼容字符串 ID
    grammar_point TEXT NOT NULL,
    question TEXT NOT NULL,
    question_type TEXT,
    options JSONB DEFAULT '[]'::jsonb,
    correct_answer TEXT,
    explanation TEXT,
    difficulty TEXT,
    tags JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_grammar_exercises_grammar_point ON grammar_exercises(grammar_point);
CREATE INDEX IF NOT EXISTS idx_grammar_exercises_difficulty ON grammar_exercises(difficulty);

-- 3. 学习记录表 (learning_records)
CREATE TABLE IF NOT EXISTS learning_records (
    id TEXT PRIMARY KEY,  -- 🔧 修复：改为 TEXT 类型
    user_id TEXT NOT NULL,
    word_id TEXT,
    word TEXT,
    textbook TEXT,
    level TEXT,
    unit TEXT,
    mastery_level INTEGER DEFAULT 0,
    practice_count INTEGER DEFAULT 0,
    last_practice_date TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_learning_records_user_id ON learning_records(user_id);
CREATE INDEX IF NOT EXISTS idx_learning_records_word ON learning_records(word);

-- 4. 打卡记录表 (check_in_records)
CREATE TABLE IF NOT EXISTS check_in_records (
    id TEXT PRIMARY KEY,  -- 🔧 修复：改为 TEXT 类型
    user_id TEXT NOT NULL,
    check_in_date DATE NOT NULL,
    words_practiced INTEGER DEFAULT 0,
    grammar_practiced INTEGER DEFAULT 0,
    study_duration INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, check_in_date)
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_check_in_records_user_id ON check_in_records(user_id);
CREATE INDEX IF NOT EXISTS idx_check_in_records_date ON check_in_records(check_in_date);

-- 5. 语法学习记录表 (grammar_learning_records)
CREATE TABLE IF NOT EXISTS grammar_learning_records (
    id TEXT PRIMARY KEY,  -- 🔧 修复：改为 TEXT 类型
    user_id TEXT NOT NULL,
    grammar_point TEXT NOT NULL,
    question_id TEXT,
    is_correct BOOLEAN,
    user_answer TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_grammar_learning_records_user_id ON grammar_learning_records(user_id);
CREATE INDEX IF NOT EXISTS idx_grammar_learning_records_grammar_point ON grammar_learning_records(grammar_point);

-- 6. 用户表 (users)
CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,  -- 🔧 修复：改为 TEXT 类型
    user_id TEXT UNIQUE NOT NULL,
    username TEXT NOT NULL,
    role TEXT NOT NULL,
    membership TEXT DEFAULT 'trial',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_users_user_id ON users(user_id);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- ========================================
-- 自动更新 updated_at 字段的触发器
-- ========================================

-- 创建更新时间戳的函数
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 为每个表创建触发器
DROP TRIGGER IF EXISTS update_words_updated_at ON words;
CREATE TRIGGER update_words_updated_at BEFORE UPDATE ON words
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_grammar_exercises_updated_at ON grammar_exercises;
CREATE TRIGGER update_grammar_exercises_updated_at BEFORE UPDATE ON grammar_exercises
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_learning_records_updated_at ON learning_records;
CREATE TRIGGER update_learning_records_updated_at BEFORE UPDATE ON learning_records
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ========================================
-- Row Level Security (RLS) 策略（可选）
-- ========================================

-- 启用 RLS（根据需要选择）
-- ALTER TABLE words ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE grammar_exercises ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE learning_records ENABLE ROW LEVEL SECURITY;

-- 允许匿名读取（教育场景，可以先这样设置）
-- CREATE POLICY "允许所有人读取单词" ON words FOR SELECT USING (true);
-- CREATE POLICY "允许所有人读取语法练习" ON grammar_exercises FOR SELECT USING (true);

-- 如果需要更严格的安全策略，可以根据用户角色设置

-- ========================================
-- 完成提示
-- ========================================

-- ✅ 表结构创建完成！（修复版 v8.0.8.3）
-- 🔧 主要修复：所有表的 id 字段从 UUID 改为 TEXT
-- 📝 兼容性：完全兼容本地字符串 ID（如 "ex_present-simple_fib_1"）
-- 🎯 下一步：在系统中配置 Supabase 连接信息并测试同步
