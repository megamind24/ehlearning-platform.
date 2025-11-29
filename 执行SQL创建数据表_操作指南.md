# 📊 执行 SQL 创建数据表 - 操作指南

**目的**: 在 Supabase 中创建所需的数据库表  
**预计时间**: 3分钟  
**难度**: ⭐ 非常简单（复制粘贴即可）

---

## 📋 步骤清单

- [ ] 打开 Supabase SQL Editor
- [ ] 复制 SQL 语句
- [ ] 执行 SQL
- [ ] 验证表是否创建成功

---

## 第一步：打开 SQL Editor（30秒）

### 1. 登录 Supabase

访问 https://supabase.com 并登录

### 2. 选择你的项目

点击刚才创建的项目：`english-learning-platform`

### 3. 打开 SQL Editor

点击左侧菜单的 **"SQL Editor"** 图标（像数据库符号的图标）

或者直接点击 **Table Editor** → 右上角 **"New query"**

---

## 第二步：执行 SQL 语句（2分钟）

### 1. 新建查询

在 SQL Editor 中，点击 **"New query"**

### 2. 复制 SQL 语句

打开文件 `Supabase数据库表结构.sql`，全选并复制所有内容

或者直接复制下面的 SQL：

```sql
-- 1. 单词表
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

CREATE INDEX IF NOT EXISTS idx_words_textbook ON words(textbook);
CREATE INDEX IF NOT EXISTS idx_words_level ON words(level);
CREATE INDEX IF NOT EXISTS idx_words_unit ON words(unit);
CREATE INDEX IF NOT EXISTS idx_words_word ON words(word);

-- 2. 语法练习表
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

CREATE INDEX IF NOT EXISTS idx_grammar_exercises_grammar_point ON grammar_exercises(grammar_point);
CREATE INDEX IF NOT EXISTS idx_grammar_exercises_difficulty ON grammar_exercises(difficulty);

-- 3. 学习记录表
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

CREATE INDEX IF NOT EXISTS idx_learning_records_user_id ON learning_records(user_id);
CREATE INDEX IF NOT EXISTS idx_learning_records_word ON learning_records(word);

-- 4. 打卡记录表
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

CREATE INDEX IF NOT EXISTS idx_check_in_records_user_id ON check_in_records(user_id);
CREATE INDEX IF NOT EXISTS idx_check_in_records_date ON check_in_records(check_in_date);

-- 5. 语法学习记录表
CREATE TABLE IF NOT EXISTS grammar_learning_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL,
    grammar_point TEXT NOT NULL,
    question_id TEXT,
    is_correct BOOLEAN,
    user_answer TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_grammar_learning_records_user_id ON grammar_learning_records(user_id);
CREATE INDEX IF NOT EXISTS idx_grammar_learning_records_grammar_point ON grammar_learning_records(grammar_point);

-- 6. 用户表
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT UNIQUE NOT NULL,
    username TEXT NOT NULL,
    role TEXT NOT NULL,
    membership TEXT DEFAULT 'trial',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_user_id ON users(user_id);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- 自动更新 updated_at 字段的触发器
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_words_updated_at BEFORE UPDATE ON words
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_grammar_exercises_updated_at BEFORE UPDATE ON grammar_exercises
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_learning_records_updated_at BEFORE UPDATE ON learning_records
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### 3. 粘贴到编辑器

将复制的 SQL 粘贴到 SQL Editor 的输入框中

### 4. 执行 SQL

点击右下角的 **"Run"** 按钮（或按 Ctrl+Enter）

### 5. 等待执行完成

看到 **"Success. No rows returned"** 表示成功！

---

## 第三步：验证表是否创建（30秒）

### 方法1：使用 Table Editor

1. 点击左侧菜单的 **"Table Editor"**
2. 你应该能看到以下表：
   - ✅ words（单词表）
   - ✅ grammar_exercises（语法练习表）
   - ✅ learning_records（学习记录表）
   - ✅ check_in_records（打卡记录表）
   - ✅ grammar_learning_records（语法学习记录表）
   - ✅ users（用户表）

### 方法2：查看表结构

点击任意表名，你可以看到：
- 字段列表
- 数据类型
- 索引信息

---

## ✅ 检查清单

完成以上步骤后，请确认：

- [ ] ✅ 已成功执行 SQL
- [ ] ✅ 在 Table Editor 中看到 6 个表
- [ ] ✅ 表结构正确（有字段、索引）

---

## 📊 表结构说明

### 1. words（单词表）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | UUID | 主键 |
| word | TEXT | 单词 |
| phonetic | TEXT | 音标 |
| chinese_meaning | TEXT | 中文释义 |
| textbook | TEXT | 教材 |
| level | TEXT | 级别 |
| unit | TEXT | 单元 |
| examples | JSONB | 例句数组 |
| usage | TEXT | 用法说明 |
| phrases | JSONB | 常用短语数组 |

### 2. grammar_exercises（语法练习表）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | UUID | 主键 |
| grammar_point | TEXT | 语法点 |
| question | TEXT | 题目 |
| options | JSONB | 选项数组 |
| correct_answer | TEXT | 正确答案 |
| explanation | TEXT | 解析 |
| difficulty | TEXT | 难度 |

### 3. learning_records（学习记录表）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | UUID | 主键 |
| user_id | TEXT | 用户ID |
| word | TEXT | 单词 |
| mastery_level | INTEGER | 掌握程度 |
| practice_count | INTEGER | 练习次数 |
| last_practice_date | TIMESTAMPTZ | 最后练习时间 |

---

## ❓ 常见问题

### Q1: 执行 SQL 报错怎么办？

**可能原因：**
1. SQL 语法错误（检查是否完整复制）
2. 表已存在（使用 `CREATE TABLE IF NOT EXISTS` 应该不会报错）
3. 权限问题（确认是项目所有者）

**解决方法：**
- 重新复制完整的 SQL
- 检查是否在正确的项目中
- 联系我获取帮助

### Q2: 看不到创建的表？

**解决方法：**
1. 刷新页面
2. 检查 SQL 是否执行成功
3. 查看 SQL Editor 的执行结果

### Q3: 可以修改表结构吗？

**A: ✅ 可以！**
- 在 Table Editor 中点击表名
- 点击字段旁的编辑按钮
- 或者在 SQL Editor 中执行 ALTER TABLE 语句

---

## 🎉 恭喜！

如果你看到了所有6个表，那就成功了！

---

## 下一步

接下来我将为您：
1. ✅ 开发 Supabase 云同步模块
2. ✅ 集成到系统中
3. ✅ 实现数据上传/下载功能
4. ✅ 实现实时订阅功能

**请告诉我：**
1. ✅ 表是否创建成功？
2. ✅ 在 Table Editor 中能看到 6 个表吗？

**如果完成了，我立即进入下一步开发！** 🚀
