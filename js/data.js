// 数据管理模块 - Data Management Module
// v8.0.5 - 添加自动版本检测，清除旧数据缓存

// 初始化数据结构
const DataManager = {
    // 🔥 数据版本号（当版本更新时，自动清除旧数据）
    DATA_VERSION: 'v8.0.5_clean_50words',
    // 初始化标记（防止重复初始化）
    _initialized: false,
    
    // 初始化所有数据
    init() {
        // ✅ v5.2.4: 防止重复初始化
        if (this._initialized) {
            console.log('⚠️ DataManager 已初始化，跳过重复初始化');
            return;
        }
        
        console.log('💾 DataManager 初始化...');
        
        // 🔥 v8.0.5: 自动版本检测 - 清除旧版本数据
        const savedVersion = localStorage.getItem('dataVersion');
        if (savedVersion !== this.DATA_VERSION) {
            console.log('🔄 检测到数据版本更新：', savedVersion, '→', this.DATA_VERSION);
            console.log('🗑️ 清除旧版本数据...');
            
            // 清除旧数据
            localStorage.removeItem('englishLearningData');
            
            // 保存新版本号
            localStorage.setItem('dataVersion', this.DATA_VERSION);
            
            // 加载默认数据（50个完整单词）
            this.resetToDefault();
            console.log('✅ 已重置为 v8.0.5 默认数据（50个完整单词）');
            
            this._initialized = true;
            return;
        }
        
        // 如果localStorage没有数据，使用默认数据
        if (!localStorage.getItem('englishLearningData')) {
            this.resetToDefault();
            console.log('✅ 已加载默认数据');
        } else {
            console.log('✅ 已加载现有数据（版本：', this.DATA_VERSION, '）');
        }
        
        this._initialized = true;
    },
    
    // 重置为默认数据
    resetToDefault() {
        const defaultData = {
            users: this.getDefaultUsers(),
            words: this.getDefaultWords(),
            // grammarQuestions 已移除 - 新版v5.0使用独立存储
            learningRecords: this.getDefaultLearningRecords(),
            checkInRecords: this.getDefaultCheckInRecords(),
            submissions: this.getDefaultSubmissions()
        };
        
        localStorage.setItem('englishLearningData', JSON.stringify(defaultData));
        
        // 🔥 v8.0.5: 保存数据版本号
        localStorage.setItem('dataVersion', this.DATA_VERSION);
        
        console.log('📊 数据统计：');
        console.log('  - 单词总数：', defaultData.words.length);
        console.log('  - 用户数：', defaultData.users.length);
        console.log('  - 数据版本：', this.DATA_VERSION);
    },
    
    // 获取所有数据
    getData() {
        const data = localStorage.getItem('englishLearningData');
        return data ? JSON.parse(data) : null;
    },
    
    // 保存数据
    saveData(data) {
        localStorage.setItem('englishLearningData', JSON.stringify(data));
        
        // 🔥 v8.0.6: 自动上传到 Supabase 云端
        if (typeof SupabaseSync !== 'undefined' && SupabaseSync.isInitialized) {
            // 异步上传单词到云端（不阻塞界面）
            SupabaseSync.uploadWords(data.words).then(result => {
                if (result.success) {
                    console.log(`✅ 单词数据已自动上传到云端 (${result.count} 个)`);
                } else {
                    console.warn('⚠️ 单词上传失败：', result.error);
                }
            }).catch(error => {
                console.error('❌ 单词上传异常：', error);
            });
        }
    },
    
    // 默认用户数据
    getDefaultUsers() {
        return [
            {
                id: 'admin001',
                username: 'admin',
                password: 'admin123',
                role: 'admin',
                name: '系统管理员',
                email: 'admin@ehlearning.com'
            },
            {
                id: 'teacher001',
                username: 'teacher',
                password: '123456',
                role: 'teacher',
                name: '王老师',
                email: 'teacher@example.com'
            },
            {
                id: 'student001',
                username: 'student001',
                password: '123456',
                role: 'student',
                name: '张三',
                grade: '初一',
                class: 'A班',
                email: 'zhangsan@example.com',
                membership: 'premium' // premium=完整版, trial=体验版
            },
            {
                id: 'student002',
                username: 'student002',
                password: '123456',
                role: 'student',
                name: '李四',
                grade: '初二',
                class: 'A班',
                email: 'lisi@example.com',
                membership: 'trial' // 体验版示例
            },
            {
                id: 'student003',
                username: 'student003',
                password: '123456',
                role: 'student',
                name: '王五',
                grade: '初二',
                class: 'B班',
                email: 'wangwu@example.com',
                membership: 'trial' // 体验版示例
            },
            {
                id: 'student004',
                username: 'student004',
                password: '123456',
                role: 'student',
                name: '赵六',
                grade: '初三',
                class: 'A班',
                email: 'zhaoliu@example.com'
            },
            {
                id: 'student005',
                username: 'student005',
                password: '123456',
                role: 'student',
                name: '孙七',
                grade: '初三',
                class: 'B班',
                email: 'sunqi@example.com'
            }
        ];
    },
    
    // 默认单词数据
    // v8.0.4 - 已清理 1763 个空单词，现包含 50 个完整示例
    getDefaultWords() {
        return [
            {
                textbook: '仁爱版英语',
                level: '九上',
                unit: 'Unit 1 Topic 1',
                word: 'take place',
                phonetic: '/teɪk pleɪs/',
                partOfSpeech: 'verb phrase',
                chineseMeaning: '发生；举行',
                exampleSentence: 'The meeting will take place tomorrow morning.',
                sentenceTranslation: '会议将在明天上午举行。'
            },
            {
                textbook: '仁爱版英语',
                level: '九上',
                unit: 'Unit 1 Topic 1',
                word: 'volunteer',
                phonetic: '/ˌvɒlənˈtɪə(r)/',
                partOfSpeech: 'noun/verb',
                chineseMeaning: 'n. 志愿者；v. 自愿做',
                exampleSentence: 'She volunteers at the local hospital every weekend.',
                sentenceTranslation: '她每个周末都在当地医院做志愿者。'
            },
            {
                textbook: '仁爱版英语',
                level: '九上',
                unit: 'Unit 1 Topic 1',
                word: 'bell',
                phonetic: '/bel/',
                partOfSpeech: 'noun',
                chineseMeaning: '钟；铃',
                exampleSentence: 'The school bell rings at 8:00 AM.',
                sentenceTranslation: '学校的铃声在早上8点响起。'
            },
            {
                textbook: '仁爱版英语',
                level: '九上',
                unit: 'Unit 1 Topic 1',
                word: 'Africa',
                phonetic: '/ˈæfrɪkə/',
                partOfSpeech: 'noun',
                chineseMeaning: '非洲',
                exampleSentence: 'Africa is the second-largest continent in the world.',
                sentenceTranslation: '非洲是世界上第二大洲。'
            },
            {
                textbook: '仁爱版英语',
                level: '九上',
                unit: 'Unit 1 Topic 1',
                word: 'disabled',
                phonetic: '/dɪsˈeɪbld/',
                partOfSpeech: 'adjective',
                chineseMeaning: '残疾的；有障碍的',
                exampleSentence: 'The building has special facilities for disabled people.',
                sentenceTranslation: '这栋建筑物为残疾人提供了特殊设施。'
            },
            {
                textbook: '仁爱版英语',
                level: '九上',
                unit: 'Unit 1 Topic 2',
                word: 'communication',
                phonetic: '/kəˌmjuːnɪˈkeɪʃn/',
                partOfSpeech: 'noun',
                chineseMeaning: '交流；沟通；通信',
                exampleSentence: 'Good communication is essential for teamwork.',
                sentenceTranslation: '良好的沟通对团队合作至关重要。'
            },
            {
                textbook: '仁爱版英语',
                level: '九上',
                unit: 'Unit 1 Topic 2',
                word: 'population',
                phonetic: '/ˌpɒpjuˈleɪʃn/',
                partOfSpeech: 'noun',
                chineseMeaning: '人口；人口数量',
                exampleSentence: 'China has the largest population in the world.',
                sentenceTranslation: '中国拥有世界上最多的人口。'
            },
            {
                textbook: '仁爱版英语',
                level: '九上',
                unit: 'Unit 1 Topic 2',
                word: 'increase',
                phonetic: '/ɪnˈkriːs/',
                partOfSpeech: 'verb/noun',
                chineseMeaning: 'v./n. 增加；增长',
                exampleSentence: 'The population has increased rapidly in recent years.',
                sentenceTranslation: '近年来人口增长迅速。'
            },
            {
                textbook: '仁爱版英语',
                level: '九上',
                unit: 'Unit 1 Topic 3',
                word: 'development',
                phonetic: '/dɪˈveləpmənt/',
                partOfSpeech: 'noun',
                chineseMeaning: '发展；开发',
                exampleSentence: 'The city has seen rapid development in the past decade.',
                sentenceTranslation: '这座城市在过去十年中经历了快速发展。'
            },
            {
                textbook: '仁爱版英语',
                level: '九上',
                unit: 'Unit 1 Topic 3',
                word: 'project',
                phonetic: '/ˈprɒdʒekt/',
                partOfSpeech: 'noun',
                chineseMeaning: '项目；工程',
                exampleSentence: 'We are working on an important project.',
                sentenceTranslation: '我们正在做一个重要的项目。'
            },
            {
                textbook: '人教版英语',
                level: '八上',
                unit: 'Unit 1',
                word: 'activity',
                phonetic: '/ækˈtɪvəti/',
                partOfSpeech: 'noun',
                chineseMeaning: '活动',
                exampleSentence: 'We have many after-school activities.',
                sentenceTranslation: '我们有很多课后活动。'
            },
            {
                textbook: '人教版英语',
                level: '八上',
                unit: 'Unit 1',
                word: 'decide',
                phonetic: '/dɪˈsaɪd/',
                partOfSpeech: 'verb',
                chineseMeaning: '决定；选定',
                exampleSentence: 'I decided to study abroad.',
                sentenceTranslation: '我决定出国留学。'
            },
            {
                textbook: '人教版英语',
                level: '八上',
                unit: 'Unit 2',
                word: 'housework',
                phonetic: '/ˈhaʊswɜːk/',
                partOfSpeech: 'noun',
                chineseMeaning: '家务劳动',
                exampleSentence: 'I help my mom with housework every day.',
                sentenceTranslation: '我每天帮妈妈做家务。'
            },
            {
                textbook: '人教版英语',
                level: '八上',
                unit: 'Unit 2',
                word: 'health',
                phonetic: '/helθ/',
                partOfSpeech: 'noun',
                chineseMeaning: '健康；人的身体状况',
                exampleSentence: 'Exercise is good for your health.',
                sentenceTranslation: '锻炼对你的健康有好处。'
            },
            {
                textbook: '人教版英语',
                level: '八上',
                unit: 'Unit 3',
                word: 'competition',
                phonetic: '/ˌkɒmpəˈtɪʃn/',
                partOfSpeech: 'noun',
                chineseMeaning: '竞争；比赛',
                exampleSentence: 'She won first prize in the singing competition.',
                sentenceTranslation: '她在歌唱比赛中获得了一等奖。'
            },
            {
                textbook: '人教版英语',
                level: '八上',
                unit: 'Unit 3',
                word: 'fantastic',
                phonetic: '/fænˈtæstɪk/',
                partOfSpeech: 'adjective',
                chineseMeaning: '极好的；了不起的',
                exampleSentence: 'The movie was fantastic!',
                sentenceTranslation: '这部电影太棒了！'
            },
            {
                textbook: '人教版英语',
                level: '八上',
                unit: 'Unit 4',
                word: 'comfortable',
                phonetic: '/ˈkʌmftəbl/',
                partOfSpeech: 'adjective',
                chineseMeaning: '舒适的；充裕的',
                exampleSentence: 'This chair is very comfortable.',
                sentenceTranslation: '这把椅子非常舒适。'
            },
            {
                textbook: '人教版英语',
                level: '八上',
                unit: 'Unit 4',
                word: 'screen',
                phonetic: '/skriːn/',
                partOfSpeech: 'noun',
                chineseMeaning: '屏幕；银幕',
                exampleSentence: 'The phone has a large screen.',
                sentenceTranslation: '这部手机有一个大屏幕。'
            },
            {
                textbook: '人教版英语',
                level: '八上',
                unit: 'Unit 5',
                word: 'culture',
                phonetic: '/ˈkʌltʃə(r)/',
                partOfSpeech: 'noun',
                chineseMeaning: '文化；文明',
                exampleSentence: 'Chinese culture has a long history.',
                sentenceTranslation: '中国文化有着悠久的历史。'
            },
            {
                textbook: '人教版英语',
                level: '八上',
                unit: 'Unit 5',
                word: 'famous',
                phonetic: '/ˈfeɪməs/',
                partOfSpeech: 'adjective',
                chineseMeaning: '著名的；出名的',
                exampleSentence: 'He is a famous actor.',
                sentenceTranslation: '他是一位著名的演员。'
            },
            {
                textbook: '人教版英语',
                level: '八下',
                unit: 'Unit 1',
                word: 'matter',
                phonetic: '/ˈmætə(r)/',
                partOfSpeech: 'noun/verb',
                chineseMeaning: 'n. 问题；事情 v. 要紧',
                exampleSentence: 'What\'s the matter with you?',
                sentenceTranslation: '你怎么了？'
            },
            {
                textbook: '人教版英语',
                level: '八下',
                unit: 'Unit 1',
                word: 'passenger',
                phonetic: '/ˈpæsɪndʒə(r)/',
                partOfSpeech: 'noun',
                chineseMeaning: '乘客；旅客',
                exampleSentence: 'All passengers must wear seat belts.',
                sentenceTranslation: '所有乘客都必须系安全带。'
            },
            {
                textbook: '人教版英语',
                level: '八下',
                unit: 'Unit 2',
                word: 'satisfaction',
                phonetic: '/ˌsætɪsˈfækʃn/',
                partOfSpeech: 'noun',
                chineseMeaning: '满足；满意',
                exampleSentence: 'She smiled with satisfaction.',
                sentenceTranslation: '她满意地笑了。'
            },
            {
                textbook: '人教版英语',
                level: '八下',
                unit: 'Unit 2',
                word: 'journey',
                phonetic: '/ˈdʒɜːni/',
                partOfSpeech: 'noun',
                chineseMeaning: '旅行；旅程',
                exampleSentence: 'We had a long journey yesterday.',
                sentenceTranslation: '我们昨天进行了一次长途旅行。'
            },
            {
                textbook: '人教版英语',
                level: '八下',
                unit: 'Unit 3',
                word: 'sweep',
                phonetic: '/swiːp/',
                partOfSpeech: 'verb',
                chineseMeaning: '扫；打扫',
                exampleSentence: 'Could you please sweep the floor?',
                sentenceTranslation: '你能扫一下地吗？'
            },
            {
                textbook: '人教版英语',
                level: '八下',
                unit: 'Unit 3',
                word: 'independence',
                phonetic: '/ˌɪndɪˈpendəns/',
                partOfSpeech: 'noun',
                chineseMeaning: '独立',
                exampleSentence: 'Young people should learn independence.',
                sentenceTranslation: '年轻人应该学会独立。'
            },
            {
                textbook: '人教版英语',
                level: '九全',
                unit: 'Unit 1',
                word: 'pronunciation',
                phonetic: '/prəˌnʌnsiˈeɪʃn/',
                partOfSpeech: 'noun',
                chineseMeaning: '发音；读音',
                exampleSentence: 'Your pronunciation is very good.',
                sentenceTranslation: '你的发音非常好。'
            },
            {
                textbook: '人教版英语',
                level: '九全',
                unit: 'Unit 1',
                word: 'expression',
                phonetic: '/ɪkˈspreʃn/',
                partOfSpeech: 'noun',
                chineseMeaning: '表达；表情',
                exampleSentence: 'She had a happy expression on her face.',
                sentenceTranslation: '她脸上露出快乐的表情。'
            },
            {
                textbook: '人教版英语',
                level: '九全',
                unit: 'Unit 2',
                word: 'tradition',
                phonetic: '/trəˈdɪʃn/',
                partOfSpeech: 'noun',
                chineseMeaning: '传统',
                exampleSentence: 'It\'s a Chinese tradition to eat mooncakes during Mid-Autumn Festival.',
                sentenceTranslation: '中秋节吃月饼是中国的传统。'
            },
            {
                textbook: '人教版英语',
                level: '九全',
                unit: 'Unit 2',
                word: 'admire',
                phonetic: '/ədˈmaɪə(r)/',
                partOfSpeech: 'verb',
                chineseMeaning: '欣赏；仰慕',
                exampleSentence: 'I admire her courage.',
                sentenceTranslation: '我钦佩她的勇气。'
            },
            {
                textbook: '人教版英语',
                level: '九全',
                unit: 'Unit 3',
                word: 'convenient',
                phonetic: '/kənˈviːniənt/',
                partOfSpeech: 'adjective',
                chineseMeaning: '便利的；方便的',
                exampleSentence: 'Online shopping is very convenient.',
                sentenceTranslation: '网上购物非常方便。'
            },
            {
                textbook: '人教版英语',
                level: '九全',
                unit: 'Unit 3',
                word: 'polite',
                phonetic: '/pəˈlaɪt/',
                partOfSpeech: 'adjective',
                chineseMeaning: '有礼貌的；客气的',
                exampleSentence: 'It\'s polite to say thank you.',
                sentenceTranslation: '说谢谢是有礼貌的。'
            },
            {
                textbook: '外研版英语',
                level: '七上',
                unit: 'Module 1',
                word: 'introduce',
                phonetic: '/ˌɪntrəˈdjuːs/',
                partOfSpeech: 'verb',
                chineseMeaning: '介绍；引见',
                exampleSentence: 'Let me introduce myself.',
                sentenceTranslation: '让我自我介绍一下。'
            },
            {
                textbook: '外研版英语',
                level: '七上',
                unit: 'Module 1',
                word: 'practice',
                phonetic: '/ˈpræktɪs/',
                partOfSpeech: 'noun/verb',
                chineseMeaning: 'n. 练习 v. 练习',
                exampleSentence: 'Practice makes perfect.',
                sentenceTranslation: '熟能生巧。'
            },
            {
                textbook: '外研版英语',
                level: '七下',
                unit: 'Module 2',
                word: 'festival',
                phonetic: '/ˈfestɪvl/',
                partOfSpeech: 'noun',
                chineseMeaning: '节日',
                exampleSentence: 'Spring Festival is the most important festival in China.',
                sentenceTranslation: '春节是中国最重要的节日。'
            },
            {
                textbook: '外研版英语',
                level: '七下',
                unit: 'Module 2',
                word: 'celebrate',
                phonetic: '/ˈselɪbreɪt/',
                partOfSpeech: 'verb',
                chineseMeaning: '庆祝',
                exampleSentence: 'We celebrate Christmas on December 25th.',
                sentenceTranslation: '我们在12月25日庆祝圣诞节。'
            },
            {
                textbook: '外研版英语',
                level: '八上',
                unit: 'Module 3',
                word: 'stadium',
                phonetic: '/ˈsteɪdiəm/',
                partOfSpeech: 'noun',
                chineseMeaning: '体育场',
                exampleSentence: 'The Olympic Games will be held in the new stadium.',
                sentenceTranslation: '奥运会将在新体育场举行。'
            },
            {
                textbook: '外研版英语',
                level: '八上',
                unit: 'Module 3',
                word: 'Olympics',
                phonetic: '/əˈlɪmpɪks/',
                partOfSpeech: 'noun',
                chineseMeaning: '奥林匹克运动会',
                exampleSentence: 'Beijing hosted the Olympics in 2008.',
                sentenceTranslation: '北京在2008年举办了奥运会。'
            },
            {
                textbook: '外研版英语',
                level: '八下',
                unit: 'Module 4',
                word: 'environment',
                phonetic: '/ɪnˈvaɪrənmənt/',
                partOfSpeech: 'noun',
                chineseMeaning: '环境',
                exampleSentence: 'We should protect the environment.',
                sentenceTranslation: '我们应该保护环境。'
            },
            {
                textbook: '外研版英语',
                level: '八下',
                unit: 'Module 4',
                word: 'pollution',
                phonetic: '/pəˈluːʃn/',
                partOfSpeech: 'noun',
                chineseMeaning: '污染',
                exampleSentence: 'Air pollution is a serious problem.',
                sentenceTranslation: '空气污染是一个严重的问题。'
            },
            {
                textbook: '外研版英语',
                level: '九上',
                unit: 'Module 5',
                word: 'exhibition',
                phonetic: '/ˌeksɪˈbɪʃn/',
                partOfSpeech: 'noun',
                chineseMeaning: '展览；展览会',
                exampleSentence: 'There is an art exhibition in the museum.',
                sentenceTranslation: '博物馆里有一个艺术展览。'
            },
            {
                textbook: '外研版英语',
                level: '九上',
                unit: 'Module 5',
                word: 'chemistry',
                phonetic: '/ˈkemɪstri/',
                partOfSpeech: 'noun',
                chineseMeaning: '化学',
                exampleSentence: 'Chemistry is my favorite subject.',
                sentenceTranslation: '化学是我最喜欢的科目。'
            },
            {
                textbook: '外研版英语',
                level: '九下',
                unit: 'Module 6',
                word: 'graduate',
                phonetic: '/ˈɡrædʒuət/',
                partOfSpeech: 'verb',
                chineseMeaning: '毕业',
                exampleSentence: 'I will graduate from high school next year.',
                sentenceTranslation: '我明年将从高中毕业。'
            },
            {
                textbook: '外研版英语',
                level: '九下',
                unit: 'Module 6',
                word: 'university',
                phonetic: '/ˌjuːnɪˈvɜːsəti/',
                partOfSpeech: 'noun',
                chineseMeaning: '大学',
                exampleSentence: 'She is studying at Beijing University.',
                sentenceTranslation: '她在北京大学学习。'
            },
            {
                textbook: '牛津版英语',
                level: '七上',
                unit: 'Unit 1',
                word: 'hobby',
                phonetic: '/ˈhɒbi/',
                partOfSpeech: 'noun',
                chineseMeaning: '业余爱好',
                exampleSentence: 'Reading is my hobby.',
                sentenceTranslation: '阅读是我的爱好。'
            },
            {
                textbook: '牛津版英语',
                level: '七上',
                unit: 'Unit 2',
                word: 'geography',
                phonetic: '/dʒiˈɒɡrəfi/',
                partOfSpeech: 'noun',
                chineseMeaning: '地理',
                exampleSentence: 'Geography is an interesting subject.',
                sentenceTranslation: '地理是一门有趣的学科。'
            },
            {
                textbook: '牛津版英语',
                level: '八上',
                unit: 'Unit 3',
                word: 'century',
                phonetic: '/ˈsentʃəri/',
                partOfSpeech: 'noun',
                chineseMeaning: '世纪；百年',
                exampleSentence: 'The 21st century is the information age.',
                sentenceTranslation: '21世纪是信息时代。'
            },
            {
                textbook: '牛津版英语',
                level: '八下',
                unit: 'Unit 4',
                word: 'international',
                phonetic: '/ˌɪntəˈnæʃnəl/',
                partOfSpeech: 'adjective',
                chineseMeaning: '国际的',
                exampleSentence: 'English is an international language.',
                sentenceTranslation: '英语是一门国际语言。'
            },
            {
                textbook: '牛津版英语',
                level: '九上',
                unit: 'Unit 5',
                word: 'achievement',
                phonetic: '/əˈtʃiːvmənt/',
                partOfSpeech: 'noun',
                chineseMeaning: '成就；成绩',
                exampleSentence: 'This is a great achievement for our team.',
                sentenceTranslation: '这对我们团队来说是一个巨大的成就。'
            }
        ];
    },
    
    // 默认语法题目数据 - 已移除
    // 旧版 getDefaultGrammarQuestions() 方法已删除
    // 新版v5.0智能语法练习系统使用独立存储：localStorage.grammarExercises
    // 练习题由 grammar_exercise_generator.js 自动生成
    // 不再需要手动维护题库
    
    // 默认学习记录数据
    getDefaultLearningRecords() {
        const records = [];
        const students = ['student001', 'student002', 'student003', 'student004', 'student005'];
        const types = ['word', 'grammar'];
        const textbooks = ['Eyes Open', 'Reading Explorer'];
        
        // 生成最近30天的学习记录
        for (let i = 0; i < 50; i++) {
            const studentId = students[Math.floor(Math.random() * students.length)];
            const type = types[Math.floor(Math.random() * types.length)];
            const textbook = textbooks[Math.floor(Math.random() * textbooks.length)];
            const level = textbook === 'Eyes Open' ? 'Level ' + (Math.floor(Math.random() * 2) + 1) : 'Level ' + (Math.floor(Math.random() * 2) + 1);
            const unit = 'Unit ' + (Math.floor(Math.random() * 6) + 1);
            
            const date = new Date();
            date.setDate(date.getDate() - Math.floor(Math.random() * 30));
            
            const completed = Math.floor(Math.random() * 15) + 5;
            const correct = Math.floor(completed * (0.6 + Math.random() * 0.35));
            const accuracy = Math.round((correct / completed) * 100);
            const duration = Math.floor(Math.random() * 20) + 5; // 5-25 minutes
            
            const hasTeacherFeedback = Math.random() > 0.5;
            const score = hasTeacherFeedback ? Math.floor(Math.random() * 30) + 70 : null;
            const comment = hasTeacherFeedback ? ['做得很好！', '继续努力！', '需要更多练习', '非常出色！', '还有进步空间'][Math.floor(Math.random() * 5)] : null;
            
            records.push({
                id: 'lr' + (1000 + i),
                studentId,
                type,
                textbook,
                level,
                unit,
                date: date.toISOString().split('T')[0],
                completedCount: completed,
                correctCount: correct,
                accuracy,
                duration,
                score,
                teacherComment: comment
            });
        }
        
        return records.sort((a, b) => new Date(b.date) - new Date(a.date));
    },
    
    // 默认打卡记录数据
    getDefaultCheckInRecords() {
        const records = [];
        const students = ['student001', 'student002', 'student003', 'student004', 'student005'];
        
        // 生成最近7天的打卡记录
        for (let i = 0; i < 7; i++) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            
            students.forEach(studentId => {
                // 70%的概率打卡
                if (Math.random() > 0.3) {
                    records.push({
                        id: 'cr' + Date.now() + Math.random(),
                        studentId,
                        date: dateStr,
                        timestamp: date.toISOString()
                    });
                }
            });
        }
        
        return records.sort((a, b) => new Date(b.date) - new Date(a.date));
    },
    
    // 默认提交数据
    getDefaultSubmissions() {
        const submissions = [];
        const students = ['student001', 'student002', 'student003', 'student004', 'student005'];
        
        // 生成一些语法题提交记录（用于演示）
        for (let i = 0; i < 20; i++) {
            const studentId = students[Math.floor(Math.random() * students.length)];
            const questionId = 'g' + String(Math.floor(Math.random() * 30) + 1).padStart(3, '0');
            const isCorrect = Math.random() > 0.3;
            const needsReview = Math.random() > 0.7;
            
            const date = new Date();
            date.setDate(date.getDate() - Math.floor(Math.random() * 7));
            
            submissions.push({
                id: 'sub' + (1000 + i),
                studentId,
                type: 'grammar',
                questionId,
                userAnswer: isCorrect ? 'correct' : 'incorrect',
                isCorrect,
                submitTime: date.toISOString(),
                status: needsReview ? 'pending' : 'reviewed',
                teacherComment: needsReview ? null : (isCorrect ? '回答正确！' : '注意语法规则')
            });
        }
        
        return submissions.sort((a, b) => new Date(b.submitTime) - new Date(a.submitTime));
    }
};

// ✅ v5.0.1: 暴露到 window 对象，解决模块作用域问题
window.DataManager = DataManager;
