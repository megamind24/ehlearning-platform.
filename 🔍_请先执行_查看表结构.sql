-- ============================================================
-- 🔍 第一步：查看你的实际表结构
-- ============================================================
-- 请先执行这个脚本，然后把结果告诉我

-- 查看 users 表的所有列名
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'users' 
ORDER BY ordinal_position;

-- 查看 words 表的所有列名
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'words' 
ORDER BY ordinal_position;

-- 查看 learning_records 表的所有列名
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'learning_records' 
ORDER BY ordinal_position;

-- 查看 check_in_records 表的所有列名
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'check_in_records' 
ORDER BY ordinal_position;
