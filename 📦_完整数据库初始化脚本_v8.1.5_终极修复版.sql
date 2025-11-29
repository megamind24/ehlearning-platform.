-- ============================================================
-- 📦 EH Learning Platform - 完整数据库初始化脚本
-- 版本: v8.1.5 (终极修复版)
-- 创建时间: 2025-01-29
-- 功能: 添加 password 字段 + 插入默认数据
-- 修复: 移除独立的 RAISE NOTICE 语句
-- ============================================================

-- ============================================================
-- 第一步：为 users 表添加 password 字段
-- ============================================================

DO $$ 
BEGIN
    -- 检查 password 字段是否存在
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'users' AND column_name = 'password'
    ) THEN
        ALTER TABLE users ADD COLUMN password text;
        RAISE NOTICE '✅ 已添加 password 字段';
    ELSE
        RAISE NOTICE '⚠️ password 字段已存在，跳过添加';
    END IF;
END $$;

-- ============================================================
-- 第二步：插入或更新默认用户数据
-- ============================================================

INSERT INTO users (id, "user-id", username, password, "display-name", role, membership, email, grade, class, created_at) 
VALUES
('admin001', 'admin001', 'admin', 'admin123', '系统管理员', 'admin', 'premium', 'admin@ehlearning.com', NULL, NULL, now()),
('teacher001', 'teacher001', 'teacher', '123456', '王老师', 'teacher', 'premium', 'teacher@example.com', NULL, NULL, now()),
('student001', 'student001', 'student001', '123456', '张三', 'student', 'premium', 'zhangsan@example.com', '初一', 'A班', now()),
('student002', 'student002', 'student002', '123456', '李四', 'student', 'trial', 'lisi@example.com', '初二', 'A班', now()),
('student003', 'student003', 'student003', '123456', '王五', 'student', 'trial', 'wangwu@example.com', '初二', 'B班', now()),
('student004', 'student004', 'student004', '123456', '赵六', 'student', 'premium', 'zhaoliu@example.com', '初三', 'A班', now()),
('student005', 'student005', 'student005', '123456', '孙七', 'student', 'premium', 'sunqi@example.com', '初三', 'B班', now())
ON CONFLICT (id) DO UPDATE SET
    password = EXCLUDED.password,
    "display-name" = EXCLUDED."display-name",
    role = EXCLUDED.role,
    membership = EXCLUDED.membership,
    email = EXCLUDED.email,
    grade = EXCLUDED.grade,
    class = EXCLUDED.class;

-- ============================================================
-- 第三步：插入默认单词数据（50个示例）
-- ============================================================

INSERT INTO words (id, textbook, level, unit, word, phonetic, part_of_speech, chinese_meaning, example_sentence, sentence_translation, created_at) VALUES
('word_001', '仁爱版英语', '九上', 'Unit 1 Topic 1', 'take place', '/teɪk pleɪs/', 'verb phrase', '发生；举行', 'The meeting will take place tomorrow morning.', '会议将在明天上午举行。', now()),
('word_002', '仁爱版英语', '九上', 'Unit 1 Topic 1', 'volunteer', '/ˌvɒlənˈtɪə(r)/', 'noun/verb', 'n. 志愿者；v. 自愿做', 'She volunteers at the local hospital every weekend.', '她每个周末都在当地医院做志愿者。', now()),
('word_003', '仁爱版英语', '九上', 'Unit 1 Topic 1', 'bell', '/bel/', 'noun', '钟；铃', 'The school bell rings at 8:00 AM.', '学校的铃声在早上8点响起。', now()),
('word_004', '仁爱版英语', '九上', 'Unit 1 Topic 1', 'Africa', '/ˈæfrɪkə/', 'noun', '非洲', 'Africa is the second-largest continent in the world.', '非洲是世界上第二大洲。', now()),
('word_005', '仁爱版英语', '九上', 'Unit 1 Topic 1', 'disabled', '/dɪsˈeɪbld/', 'adjective', '残疾的；有障碍的', 'The building has special facilities for disabled people.', '这栋建筑物为残疾人提供了特殊设施。', now()),
('word_006', '仁爱版英语', '九上', 'Unit 1 Topic 2', 'communication', '/kəˌmjuːnɪˈkeɪʃn/', 'noun', '交流；沟通；通信', 'Good communication is essential for teamwork.', '良好的沟通对团队合作至关重要。', now()),
('word_007', '仁爱版英语', '九上', 'Unit 1 Topic 2', 'population', '/ˌpɒpjuˈleɪʃn/', 'noun', '人口', 'The population of the city has doubled in the last 20 years.', '这座城市的人口在过去20年里翻了一番。', now()),
('word_008', '仁爱版英语', '九上', 'Unit 1 Topic 2', 'increase', '/ɪnˈkriːs/', 'verb/noun', 'v./n. 增加；增长', 'The company has increased its profits by 30%.', '公司的利润增加了30%。', now()),
('word_009', '仁爱版英语', '九上', 'Unit 1 Topic 2', 'market', '/ˈmɑːkɪt/', 'noun', '市场；集市', 'We buy fresh vegetables at the local market.', '我们在当地市场买新鲜蔬菜。', now()),
('word_010', '仁爱版英语', '九上', 'Unit 1 Topic 2', 'excellent', '/ˈeksələnt/', 'adjective', '优秀的；极好的', 'She did an excellent job on the project.', '她在这个项目上做得非常出色。', now()),
('word_011', '仁爱版英语', '九上', 'Unit 1 Topic 3', 'probably', '/ˈprɒbəbli/', 'adverb', '很可能；大概', 'It will probably rain tomorrow.', '明天很可能会下雨。', now()),
('word_012', '仁爱版英语', '九上', 'Unit 1 Topic 3', 'recent', '/ˈriːsnt/', 'adjective', '最近的；近代的', 'Have you read any recent news about technology?', '你最近读过任何关于科技的新闻吗？', now()),
('word_013', '仁爱版英语', '九上', 'Unit 1 Topic 3', 'progress', '/ˈprəʊɡres/', 'noun/verb', 'n. 进步；进展；v. 进步', 'She has made great progress in learning English.', '她在学习英语方面取得了很大进步。', now()),
('word_014', '仁爱版英语', '九上', 'Unit 1 Topic 3', 'satisfy', '/ˈsætɪsfaɪ/', 'verb', '满足；使满意', 'The meal satisfied everyone at the table.', '这顿饭让餐桌上的每个人都很满意。', now()),
('word_015', '仁爱版英语', '九上', 'Unit 1 Topic 3', 'support', '/səˈpɔːt/', 'verb/noun', 'v./n. 支持；支撑', 'Thank you for your support during this difficult time.', '感谢你在这段困难时期的支持。', now()),
('word_016', '仁爱版英语', '九上', 'Unit 2 Topic 1', 'chemical', '/ˈkemɪkl/', 'noun/adjective', 'n. 化学品；adj. 化学的', 'Avoid using chemical products near food.', '避免在食物附近使用化学产品。', now()),
('word_017', '仁爱版英语', '九上', 'Unit 2 Topic 1', 'waste', '/weɪst/', 'verb/noun', 'v./n. 浪费；废物', 'Don''t waste water when you brush your teeth.', '刷牙时不要浪费水。', now()),
('word_018', '仁爱版英语', '九上', 'Unit 2 Topic 1', 'pour', '/pɔː(r)/', 'verb', '倒；灌；倾泻', 'Please pour me a glass of water.', '请给我倒一杯水。', now()),
('word_019', '仁爱版英语', '九上', 'Unit 2 Topic 1', 'disturb', '/dɪˈstɜːb/', 'verb', '打扰；扰乱', 'Please don''t disturb me while I''m working.', '我工作时请不要打扰我。', now()),
('word_020', '仁爱版英语', '九上', 'Unit 2 Topic 1', 'uncomfortable', '/ʌnˈkʌmftəbl/', 'adjective', '不舒服的；不自在的', 'These shoes are uncomfortable to wear.', '这些鞋穿着不舒服。', now()),
('word_021', '仁爱版英语', '九上', 'Unit 2 Topic 2', 'behavior', '/bɪˈheɪvjə(r)/', 'noun', '行为；举止', 'His behavior in class was excellent.', '他在课堂上的表现非常好。', now()),
('word_022', '仁爱版英语', '九上', 'Unit 2 Topic 2', 'rubbish', '/ˈrʌbɪʃ/', 'noun', '垃圾；废物', 'Please put the rubbish in the bin.', '请把垃圾放进垃圾箱。', now()),
('word_023', '仁爱版英语', '九上', 'Unit 2 Topic 2', 'suppose', '/səˈpəʊz/', 'verb', '推断；料想；假设', 'I suppose you''re right about that.', '我想你在这件事上是对的。', now()),
('word_024', '仁爱版英语', '九上', 'Unit 2 Topic 2', 'punish', '/ˈpʌnɪʃ/', 'verb', '处罚；惩罚', 'The teacher will punish students who cheat.', '老师会惩罚作弊的学生。', now()),
('word_025', '仁爱版英语', '九上', 'Unit 2 Topic 2', 'conversation', '/ˌkɒnvəˈseɪʃn/', 'noun', '对话；谈话', 'We had an interesting conversation about music.', '我们进行了一次关于音乐的有趣对话。', now()),
('word_026', '仁爱版英语', '九上', 'Unit 2 Topic 3', 'recycle', '/ˌriːˈsaɪkl/', 'verb', '回收利用', 'We should recycle paper and plastic.', '我们应该回收利用纸张和塑料。', now()),
('word_027', '仁爱版英语', '九上', 'Unit 2 Topic 3', 'battery', '/ˈbætri/', 'noun', '电池', 'The toy needs two AA batteries.', '这个玩具需要两节5号电池。', now()),
('word_028', '仁爱版英语', '九上', 'Unit 2 Topic 3', 'protect', '/prəˈtekt/', 'verb', '保护', 'We must protect endangered animals.', '我们必须保护濒危动物。', now()),
('word_029', '仁爱版英语', '九上', 'Unit 2 Topic 3', 'electricity', '/ɪˌlekˈtrɪsəti/', 'noun', '电；电力', 'Turn off the lights to save electricity.', '关灯以节约用电。', now()),
('word_030', '仁爱版英语', '九上', 'Unit 2 Topic 3', 'action', '/ˈækʃn/', 'noun', '行动；活动', 'We need to take action to reduce pollution.', '我们需要采取行动来减少污染。', now()),
('word_031', '仁爱版英语', '九上', 'Unit 3 Topic 1', 'cartoon', '/kɑːˈtuːn/', 'noun', '卡通；漫画', 'Children love watching cartoons on TV.', '孩子们喜欢看电视上的卡通片。', now()),
('word_032', '仁爱版英语', '九上', 'Unit 3 Topic 1', 'character', '/ˈkærəktə(r)/', 'noun', '人物；角色；性格', 'Mickey Mouse is a famous cartoon character.', '米老鼠是一个著名的卡通人物。', now()),
('word_033', '仁爱版英语', '九上', 'Unit 3 Topic 1', 'be pleased with', '', 'phrase', '对...感到满意', 'The teacher was pleased with my homework.', '老师对我的作业很满意。', now()),
('word_034', '仁爱版英语', '九上', 'Unit 3 Topic 1', 'from now on', '', 'phrase', '从现在开始', 'From now on, I will study harder.', '从现在开始，我会更加努力学习。', now()),
('word_035', '仁爱版英语', '九上', 'Unit 3 Topic 1', 'stick', '/stɪk/', 'verb/noun', 'v. 粘贴；n. 棍；棒', 'Please stick the photo on the wall.', '请把照片贴在墙上。', now()),
('word_036', '仁爱版英语', '九上', 'Unit 3 Topic 2', 'accent', '/ˈæksent/', 'noun', '口音；腔调', 'He speaks English with a British accent.', '他说英语带有英国口音。', now()),
('word_037', '仁爱版英语', '九上', 'Unit 3 Topic 2', 'pronunciation', '/prəˌnʌnsiˈeɪʃn/', 'noun', '发音', 'Her English pronunciation is excellent.', '她的英语发音非常好。', now()),
('word_038', '仁爱版英语', '九上', 'Unit 3 Topic 2', 'grammar', '/ˈɡræmə(r)/', 'noun', '语法', 'Grammar is important when learning a language.', '学习语言时语法很重要。', now()),
('word_039', '仁爱版英语', '九上', 'Unit 3 Topic 2', 'copy', '/ˈkɒpi/', 'verb/noun', 'v. 抄写；复制；n. 副本', 'Please copy these sentences into your notebook.', '请把这些句子抄写到你的笔记本上。', now()),
('word_040', '仁爱版英语', '九上', 'Unit 3 Topic 2', 'notebook', '/ˈnəʊtbʊk/', 'noun', '笔记本', 'I write new words in my notebook.', '我在笔记本上写下新单词。', now()),
('word_041', '仁爱版英语', '九上', 'Unit 3 Topic 3', 'expression', '/ɪkˈspreʃn/', 'noun', '表达；表情', 'I don''t understand this English expression.', '我不理解这个英语表达。', now()),
('word_042', '仁爱版英语', '九上', 'Unit 3 Topic 3', 'passport', '/ˈpɑːspɔːt/', 'noun', '护照', 'You need a passport to travel abroad.', '出国旅行需要护照。', now()),
('word_043', '仁爱版英语', '九上', 'Unit 3 Topic 3', 'tourist', '/ˈtʊərɪst/', 'noun', '旅游者；观光者', 'Many tourists visit Beijing every year.', '每年有许多游客参观北京。', now()),
('word_044', '仁爱版英语', '九上', 'Unit 3 Topic 3', 'whenever', '/wenˈevə(r)/', 'conjunction', '无论何时', 'You can call me whenever you need help.', '无论何时你需要帮助都可以打电话给我。', now()),
('word_045', '仁爱版英语', '九上', 'Unit 3 Topic 3', 'tongue', '/tʌŋ/', 'noun', '舌头；语言', 'English is her mother tongue.', '英语是她的母语。', now()),
('word_046', '仁爱版英语', '九上', 'Unit 4 Topic 1', 'rocket', '/ˈrɒkɪt/', 'noun', '火箭', 'The rocket was launched successfully.', '火箭成功发射了。', now()),
('word_047', '仁爱版英语', '九上', 'Unit 4 Topic 1', 'metal', '/ˈmetl/', 'noun', '金属', 'Steel is a type of metal.', '钢是一种金属。', now()),
('word_048', '仁爱版英语', '九上', 'Unit 4 Topic 1', 'satellite', '/ˈsætəlaɪt/', 'noun', '卫星', 'China has launched many satellites into space.', '中国已经向太空发射了许多卫星。', now()),
('word_049', '仁爱版英语', '九上', 'Unit 4 Topic 1', 'spaceship', '/ˈspeɪsʃɪp/', 'noun', '宇宙飞船', 'The spaceship landed on the moon.', '宇宙飞船在月球上着陆了。', now()),
('word_050', '仁爱版英语', '九上', 'Unit 4 Topic 1', 'prove', '/pruːv/', 'verb', '证明；证实', 'Can you prove that you are right?', '你能证明你是对的吗？', now())
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- 第四步：验证数据
-- ============================================================

DO $$
DECLARE
    user_count INTEGER;
    word_count INTEGER;
    user_with_password INTEGER;
BEGIN
    SELECT COUNT(*) INTO user_count FROM users;
    SELECT COUNT(*) INTO word_count FROM words;
    SELECT COUNT(*) INTO user_with_password FROM users WHERE password IS NOT NULL AND password != '';
    
    RAISE NOTICE '============================================';
    RAISE NOTICE '✅ 数据库初始化完成！';
    RAISE NOTICE '============================================';
    RAISE NOTICE '📊 数据统计：';
    RAISE NOTICE '  - 用户总数: %', user_count;
    RAISE NOTICE '  - 单词总数: %', word_count;
    RAISE NOTICE '  - 含密码用户: %', user_with_password;
    RAISE NOTICE '============================================';
    RAISE NOTICE '🔐 默认账号密码：';
    RAISE NOTICE '  - admin / admin123 (管理员)';
    RAISE NOTICE '  - teacher / 123456 (教师)';
    RAISE NOTICE '  - student001 / 123456 (学生)';
    RAISE NOTICE '  - student002-005 / 123456 (学生)';
    RAISE NOTICE '============================================';
    RAISE NOTICE '🎉 现在可以测试跨设备登录了！';
    RAISE NOTICE '============================================';
END $$;

-- 显示最终统计
SELECT 'users' AS table_name, COUNT(*) AS row_count FROM users
UNION ALL
SELECT 'words', COUNT(*) FROM words
UNION ALL
SELECT 'grammar_exercises', COUNT(*) FROM grammar_exercises
UNION ALL
SELECT 'learning_records', COUNT(*) FROM learning_records
UNION ALL
SELECT 'check_in_records', COUNT(*) FROM check_in_records;

-- ============================================================
-- ✅ 执行完成！
-- ============================================================
-- 
-- 📝 验证步骤：
-- 1. 查看上方的 NOTICE 消息，确认数据统计正确
-- 2. 查看最终统计表格，确认 users=7, words=50
-- 3. 执行下面的查询验证密码：
--    SELECT username, password FROM users;
-- 4. 测试登录：student001 / 123456
-- 5. 测试跨设备登录
--
-- 🎉 完成！现在可以在任意设备登录了！
-- ============================================================
