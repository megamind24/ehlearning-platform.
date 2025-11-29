-- ========================================
-- v8.1.2: 为 users 表添加 password 字段
-- 用途：解决跨设备登录问题
-- ========================================

-- 步骤 1：添加 password 字段
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS password text;

-- 步骤 2：为现有用户设置默认密码（可选）
-- 注意：如果您已有用户，需要手动设置他们的密码
-- 或者让他们重新注册

-- 示例：为特定用户设置密码
-- UPDATE users SET password = '123456' WHERE username = 'alice';
-- UPDATE users SET password = '123456' WHERE username = 'bob';

-- 或者：为所有没有密码的用户设置临时密码
-- UPDATE users SET password = '临时密码123' WHERE password IS NULL OR password = '';

-- 步骤 3：验证字段已添加
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'users' 
  AND column_name = 'password';

-- 步骤 4：查看现有用户（检查密码字段）
SELECT id, username, role, password, created_at
FROM users
ORDER BY created_at DESC
LIMIT 10;

-- ========================================
-- 注意事项：
-- 1. 此 SQL 安全执行（使用 IF NOT EXISTS）
-- 2. 不会删除或修改现有数据
-- 3. 建议在执行前备份数据库
-- ========================================
