# 🔧 Supabase 数据库快速创建指南

## ❌ 错误诊断

您遇到的错误：
```
Could not find the table 'public.words' in the schema cache
```

**原因**：Supabase 数据库中缺少必需的表结构。

---

## ✅ 解决方案（3分钟快速创建）

### 第一步：打开 Supabase SQL 编辑器

1. 访问：https://supabase.com/dashboard
2. 选择您的项目（`duowsyddpkwfipgrcaki`）
3. 左侧菜单点击 **"SQL Editor"**

### 第二步：执行建表 SQL

1. 点击 **"New query"** 按钮
2. 复制粘贴以下完整 SQL（已包含在项目中的 `Supabase数据库表结构.sql` 文件）

```sql
-- ========================================
-- Supabase 数据库表结构
-- 用于英语学习平台数据同步
-- ========================================

-- 1. 单词表 (words)
CREATE TABLE IF NOT EXISTS words (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
CREATE TRIGGER update_words_updated_at BEFORE UPDATE ON words
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_grammar_exercises_updated_at BEFORE UPDATE ON grammar_exercises
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_learning_records_updated_at BEFORE UPDATE ON learning_records
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ========================================
-- 表结构创建完成！
-- ========================================
```

3. 点击右下角 **"Run"** 按钮执行
4. 看到 **"Success. No rows returned"** 表示创建成功

### 第三步：验证表结构

1. 左侧菜单点击 **"Table Editor"**
2. 应该能看到以下 6 张表：
   - ✅ words (单词表)
   - ✅ grammar_exercises (语法练习表)
   - ✅ learning_records (学习记录表)
   - ✅ check_in_records (打卡记录表)
   - ✅ grammar_learning_records (语法学习记录表)
   - ✅ users (用户表)

---

## 🚀 完成后操作

### 1. 刷新浏览器缓存
```
按 Ctrl + F5（Windows）或 Cmd + Shift + R（Mac）
```

### 2. 重新测试云同步
1. 登录管理员账户（admin/admin123）
2. 点击 **"云同步"** 菜单
3. 点击 **"立即同步"** 按钮
4. 查看控制台（F12），应该显示：
   ```
   ✅ 单词上传成功！已上传 X 个单词
   ✅ 全量同步完成！
   ```

---

## 🔍 常见问题

### Q1: 为什么会出现 "Could not find the table" 错误？
**A**: Supabase 项目创建后，数据库是空的，需要手动创建表结构。

### Q2: 我已经执行过 SQL，为什么还是报错？
**A**: 尝试以下方法：
1. 在 Supabase 控制台检查表是否真的存在
2. 清除浏览器缓存（Ctrl+F5）
3. 重新获取 Supabase URL 和 Key 并重新配置

### Q3: 执行 SQL 时出错怎么办？
**A**: 
1. 确保复制了完整的 SQL 代码
2. 检查 Supabase 项目是否已暂停（免费版会自动暂停，访问一次即可唤醒）
3. 联系 Supabase 技术支持

---

## 📊 表结构说明

| 表名 | 用途 | 核心字段 |
|------|------|----------|
| **words** | 存储单词数据 | word, phonetic, chinese_meaning, example_sentence |
| **grammar_exercises** | 存储语法练习 | grammar_point, question, correct_answer |
| **learning_records** | 记录单词学习进度 | word, mastery_level, practice_count |
| **check_in_records** | 记录每日打卡 | user_id, check_in_date, study_duration |
| **grammar_learning_records** | 记录语法练习记录 | grammar_point, is_correct, user_answer |
| **users** | 存储用户信息 | user_id, username, role, membership |

---

## ⚡ 性能优化说明

所有表都已创建索引，确保查询性能：
- **单词表**：按教材、级别、单元、单词查询都很快
- **语法表**：按语法点、难度查询优化
- **学习记录**：按用户、单词查询优化
- **自动触发器**：updated_at 字段自动更新

---

## 🎯 下一步

1. ✅ 执行 SQL 创建表结构（3分钟）
2. ✅ 验证表创建成功
3. ✅ 刷新浏览器缓存
4. ✅ 测试云同步功能
5. ✅ 开始使用完整的云同步系统

---

## 📝 相关文档

- `Supabase配置指南_5分钟快速开始.md` - 初次配置指南
- `v8.0_Supabase云同步完全替换_使用指南.md` - 功能使用说明
- `✅_v8.0_Supabase云同步替换完成报告.md` - 完整功能报告
- `🔧_v8.0.8.2_Supabase同步修复完成.md` - 最新修复说明

---

**创建时间**: 2025-11-29  
**适用版本**: v8.0.8.2+  
**预计耗时**: 3-5 分钟
