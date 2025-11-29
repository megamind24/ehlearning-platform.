-- 检查 users 表的实际列名
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'users' 
ORDER BY ordinal_position;

-- 检查 learning_records 表的实际列名
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'learning_records' 
ORDER BY ordinal_position;

-- 检查 check_in_records 表的实际列名
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'check_in_records' 
ORDER BY ordinal_position;
