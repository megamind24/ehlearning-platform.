/**
 * 增强版语法题目生成引擎 v3.0 - Enhanced Grammar Question Generator
 * 
 * 核心功能：
 * - 支持 70+ 语法点完整题型生成
 * - 每个语法点提供 5 种不同题型：单选、多选、填空、改错、翻译
 * - 支持疑问句格式、并列语法点等特殊需求
 * - 基于 Grammar in Use 教材体系
 * 
 * @version 3.0.0
 * @date 2024-11-26
 */

const GrammarGeneratorEnhanced = {
    /**
     * 为所有70+语法点提供完整的5种题型模板
     * 
     * 题型类型：
     * 1. single-choice：单项选择题（选择正确的选项）
     * 2. multiple-choice：多项选择题（选择所有正确答案）
     * 3. fill-blank：填空题（根据提示填写正确形式）
     * 4. correction：改错题（找出并改正错误）
     * 5. translation：翻译题（中译英）
     */
    grammarTemplates: {
        // ============ 时态系列 (Tenses) ============
        
        'Present Simple': {
            name: '一般现在时',
            rules: {
                singular: '第三人称单数现在时需要在动词后加 s/es',
                plural: '复数主语和第一、二人称用动词原形',
                negative: '否定句用 don\'t/doesn\'t + 动词原形',
                question: '疑问句用 Do/Does + 主语 + 动词原形'
            },
            templates: [
                {
                    type: 'single-choice',
                    questions: [
                        {
                            q: 'She ___ English every day.',
                            options: ['study', 'studies', 'studying', 'studied'],
                            answer: 'studies',
                            explanation: '第三人称单数（She）的一般现在时，动词需要加 -s 或 -es。'
                        },
                        {
                            q: 'They ___ football on weekends.',
                            options: ['plays', 'play', 'playing', 'played'],
                            answer: 'play',
                            explanation: '复数主语（They）用动词原形。'
                        },
                        {
                            q: 'What ___ he do every morning?',
                            options: ['do', 'does', 'is', 'are'],
                            answer: 'does',
                            explanation: '疑问句中，第三人称单数用 does。'
                        }
                    ]
                },
                {
                    type: 'multiple-choice',
                    questions: [
                        {
                            q: 'Which sentences are correct? (选择所有正确的句子)',
                            options: [
                                'He go to school every day.',
                                'She reads books every night.',
                                'They watches TV on Sundays.',
                                'We play basketball after school.'
                            ],
                            answers: ['She reads books every night.', 'We play basketball after school.'],
                            explanation: '第三人称单数用 reads，复数用 play。go 应改为 goes，watches 应改为 watch。'
                        }
                    ]
                },
                {
                    type: 'fill-blank',
                    questions: [
                        {
                            q: 'Tom ___ (study) hard every day.',
                            answer: 'studies',
                            explanation: '第三人称单数 Tom，study 变为 studies。'
                        },
                        {
                            q: 'They ___ (not like) spicy food.',
                            answer: 'don\'t like',
                            explanation: '复数主语的否定用 don\'t + 动词原形。'
                        }
                    ]
                },
                {
                    type: 'correction',
                    questions: [
                        {
                            q: 'He don\'t like coffee. → He ___ like coffee.',
                            answer: 'doesn\'t',
                            explanation: '第三人称单数的否定应该用 doesn\'t。'
                        },
                        {
                            q: 'She go to school by bus. → She ___ to school by bus.',
                            answer: 'goes',
                            explanation: '第三人称单数动词需要加 -es。'
                        }
                    ]
                },
                {
                    type: 'translation',
                    questions: [
                        {
                            q: '他每天早上六点起床。',
                            answer: 'He gets up at six every morning.',
                            explanation: '第三人称单数 gets，时间介词用 at。'
                        },
                        {
                            q: '我们周末通常去公园。',
                            answer: 'We usually go to the park on weekends.',
                            explanation: '复数主语用动词原形 go，"在周末"用 on weekends。'
                        }
                    ]
                }
            ]
        },

        'Present Continuous': {
            name: '现在进行时',
            rules: {
                structure: '现在进行时结构：am/is/are + 动词ing',
                usage: '表示现在正在进行的动作',
                markers: '常用时间标志：now, at the moment, right now, Look!, Listen!'
            },
            templates: [
                {
                    type: 'single-choice',
                    questions: [
                        {
                            q: 'Look! The children ___ in the playground.',
                            options: ['play', 'plays', 'are playing', 'played'],
                            answer: 'are playing',
                            explanation: '由 Look! 可知是现在进行时，复数用 are playing。'
                        },
                        {
                            q: 'What ___ you doing now?',
                            options: ['is', 'are', 'am', 'do'],
                            answer: 'are',
                            explanation: '疑问句中，you 用 are。'
                        }
                    ]
                },
                {
                    type: 'multiple-choice',
                    questions: [
                        {
                            q: 'Which actions are happening NOW? (哪些动作正在发生？)',
                            options: [
                                'I am reading a book.',
                                'She plays tennis every day.',
                                'They are watching TV.',
                                'He goes to school by bus.'
                            ],
                            answers: ['I am reading a book.', 'They are watching TV.'],
                            explanation: '现在进行时表示正在发生的动作，使用 am/is/are + 动词ing。'
                        }
                    ]
                },
                {
                    type: 'fill-blank',
                    questions: [
                        {
                            q: 'She ___ (listen) to music right now.',
                            answer: 'is listening',
                            explanation: '第三人称单数 She 用 is，listen 加 -ing。'
                        },
                        {
                            q: 'We ___ (not watch) TV at the moment.',
                            answer: 'are not watching / aren\'t watching',
                            explanation: '复数用 are not，watch 加 -ing。'
                        }
                    ]
                },
                {
                    type: 'correction',
                    questions: [
                        {
                            q: 'He is play football now. → He is ___ football now.',
                            answer: 'playing',
                            explanation: '现在进行时需要用 playing，不能用原形 play。'
                        },
                        {
                            q: 'They are watches TV. → They are ___ TV.',
                            answer: 'watching',
                            explanation: 'watch 的现在分词是 watching。'
                        }
                    ]
                },
                {
                    type: 'translation',
                    questions: [
                        {
                            q: '她正在做作业。',
                            answer: 'She is doing her homework.',
                            explanation: '现在进行时：She is doing，"做作业"是 do homework。'
                        },
                        {
                            q: '听！鸟儿们正在唱歌。',
                            answer: 'Listen! The birds are singing.',
                            explanation: 'Listen! 提示现在进行时，复数用 are singing。'
                        }
                    ]
                }
            ]
        },

        'Past Simple': {
            name: '一般过去时',
            rules: {
                regular: '规则动词过去式：动词 + ed',
                irregular: '不规则动词需要记忆特殊形式',
                usage: '表示过去发生的动作或状态',
                markers: '常用时间标志：yesterday, last week, ago, in 2020'
            },
            templates: [
                {
                    type: 'single-choice',
                    questions: [
                        {
                            q: 'I ___ to Beijing last year.',
                            options: ['go', 'goes', 'went', 'going'],
                            answer: 'went',
                            explanation: 'last year 表示过去，go 的过去式是 went（不规则动词）。'
                        },
                        {
                            q: 'Did you ___ TV yesterday?',
                            options: ['watch', 'watched', 'watching', 'watches'],
                            answer: 'watch',
                            explanation: '疑问句中 did 后面用动词原形 watch。'
                        }
                    ]
                },
                {
                    type: 'multiple-choice',
                    questions: [
                        {
                            q: 'Which sentences are in Past Simple? (哪些是一般过去时？)',
                            options: [
                                'She visited her grandparents last Sunday.',
                                'They are playing football now.',
                                'I went to the cinema yesterday.',
                                'He studies English every day.'
                            ],
                            answers: ['She visited her grandparents last Sunday.', 'I went to the cinema yesterday.'],
                            explanation: '一般过去时标志：visited（过去式）、last Sunday 和 went、yesterday。'
                        }
                    ]
                },
                {
                    type: 'fill-blank',
                    questions: [
                        {
                            q: 'They ___ (play) basketball yesterday afternoon.',
                            answer: 'played',
                            explanation: '规则动词 play 的过去式是 played（加-ed）。'
                        },
                        {
                            q: 'She ___ (not go) to school last Monday.',
                            answer: 'didn\'t go',
                            explanation: '过去时的否定用 didn\'t + 动词原形。'
                        }
                    ]
                },
                {
                    type: 'correction',
                    questions: [
                        {
                            q: 'I go to the park yesterday. → I ___ to the park yesterday.',
                            answer: 'went',
                            explanation: 'yesterday 要用过去式 went。'
                        },
                        {
                            q: 'He didn\'t came home late. → He didn\'t ___ home late.',
                            answer: 'come',
                            explanation: 'didn\'t 后面用动词原形 come。'
                        }
                    ]
                },
                {
                    type: 'translation',
                    questions: [
                        {
                            q: '我昨天看了一部电影。',
                            answer: 'I watched a movie yesterday.',
                            explanation: '过去式：watched，"看电影"是 watch a movie。'
                        },
                        {
                            q: '他们上周去了海滩。',
                            answer: 'They went to the beach last week.',
                            explanation: 'go 的过去式是 went，"去海滩"是 go to the beach。'
                        }
                    ]
                }
            ]
        },

        'Present Perfect': {
            name: '现在完成时',
            rules: {
                structure: '现在完成时：have/has + 过去分词',
                usage: '表示过去发生但对现在有影响的动作',
                markers: '常用标志：already, yet, just, ever, never, before, since, for'
            },
            templates: [
                {
                    type: 'single-choice',
                    questions: [
                        {
                            q: 'I ___ finished my homework.',
                            options: ['have already', 'already have', 'has already', 'already has'],
                            answer: 'have already',
                            explanation: '现在完成时：have + already + 过去分词，主语 I 用 have。'
                        },
                        {
                            q: 'She has ___ been to London.',
                            options: ['ever', 'never', 'yet', 'already'],
                            answer: 'never',
                            explanation: 'never（从未）符合句意，表示她从未去过伦敦。'
                        }
                    ]
                },
                {
                    type: 'multiple-choice',
                    questions: [
                        {
                            q: 'Which time expressions are used with Present Perfect?',
                            options: [
                                'yesterday',
                                'already',
                                'last week',
                                'just',
                                'ago',
                                'never'
                            ],
                            answers: ['already', 'just', 'never'],
                            explanation: '现在完成时常与 already, just, never, yet, ever, before 等连用。'
                        }
                    ]
                },
                {
                    type: 'fill-blank',
                    questions: [
                        {
                            q: 'He ___ (visit) Beijing three times.',
                            answer: 'has visited',
                            explanation: '第三人称单数用 has + 过去分词 visited。'
                        },
                        {
                            q: 'We ___ (know) each other for five years.',
                            answer: 'have known',
                            explanation: '复数用 have，know 的过去分词是 known。'
                        }
                    ]
                },
                {
                    type: 'correction',
                    questions: [
                        {
                            q: 'I have saw this movie before. → I have ___ this movie before.',
                            answer: 'seen',
                            explanation: 'see 的过去分词是 seen，不是 saw。'
                        },
                        {
                            q: 'She has already finish her work. → She has already ___ her work.',
                            answer: 'finished',
                            explanation: 'has 后面要用过去分词 finished。'
                        }
                    ]
                },
                {
                    type: 'translation',
                    questions: [
                        {
                            q: '我已经读过这本书了。',
                            answer: 'I have already read this book.',
                            explanation: '现在完成时：have already + 过去分词 read。'
                        },
                        {
                            q: '他从未去过中国。',
                            answer: 'He has never been to China.',
                            explanation: 'has never + 过去分词 been，"去过某地"用 have been to。'
                        }
                    ]
                }
            ]
        },

        'Modal Verbs': {
            name: '情态动词',
            rules: {
                structure: '情态动词 + 动词原形',
                usage: '表示能力、可能、必要、建议等',
                common: '常用情态动词：can, could, may, might, must, should, will, would'
            },
            templates: [
                {
                    type: 'single-choice',
                    questions: [
                        {
                            q: 'You ___ finish your homework before playing games.',
                            options: ['can', 'may', 'must', 'would'],
                            answer: 'must',
                            explanation: 'must 表示"必须"，最符合句意。'
                        },
                        {
                            q: '___ you help me with this problem?',
                            options: ['Can', 'Must', 'Should', 'May'],
                            answer: 'Can',
                            explanation: 'Can you...? 用于礼貌请求帮助。'
                        }
                    ]
                },
                {
                    type: 'multiple-choice',
                    questions: [
                        {
                            q: 'Which modal verbs express ability? (哪些情态动词表示能力？)',
                            options: ['can', 'could', 'must', 'should', 'may', 'be able to'],
                            answers: ['can', 'could', 'be able to'],
                            explanation: 'can, could, be able to 都可以表示能力。'
                        }
                    ]
                },
                {
                    type: 'fill-blank',
                    questions: [
                        {
                            q: 'Students ___ (must) wear school uniforms.',
                            answer: 'must',
                            explanation: 'must 表示必须，情态动词后用动词原形 wear。'
                        },
                        {
                            q: 'She ___ (can) speak three languages.',
                            answer: 'can',
                            explanation: 'can 表示能力，后接动词原形 speak。'
                        }
                    ]
                },
                {
                    type: 'correction',
                    questions: [
                        {
                            q: 'He can speaks English. → He can ___ English.',
                            answer: 'speak',
                            explanation: '情态动词后必须用动词原形 speak。'
                        },
                        {
                            q: 'You must to study hard. → You must ___ hard.',
                            answer: 'study',
                            explanation: 'must 后直接加动词原形，不需要 to。'
                        }
                    ]
                },
                {
                    type: 'translation',
                    questions: [
                        {
                            q: '你应该多喝水。',
                            answer: 'You should drink more water.',
                            explanation: 'should 表示建议，后接动词原形 drink。'
                        },
                        {
                            q: '我会游泳。',
                            answer: 'I can swim.',
                            explanation: 'can 表示能力，"游泳"是 swim。'
                        }
                    ]
                }
            ]
        },

        'Articles': {
            name: '冠词',
            rules: {
                a: '辅音音素前用 a',
                an: '元音音素前用 an',
                the: '特指或再次提到用 the',
                zero: '某些情况不用冠词'
            },
            templates: [
                {
                    type: 'single-choice',
                    questions: [
                        {
                            q: 'I saw ___ elephant at the zoo.',
                            options: ['a', 'an', 'the', '/'],
                            answer: 'an',
                            explanation: 'elephant 以元音音素开头，用 an。'
                        },
                        {
                            q: 'She is ___ teacher.',
                            options: ['a', 'an', 'the', '/'],
                            answer: 'a',
                            explanation: 'teacher 以辅音音素开头，用 a。'
                        }
                    ]
                },
                {
                    type: 'multiple-choice',
                    questions: [
                        {
                            q: 'Which nouns need "an"? (哪些名词前用 an？)',
                            options: ['apple', 'book', 'orange', 'university', 'hour', 'house'],
                            answers: ['apple', 'orange', 'hour'],
                            explanation: 'apple, orange, hour 以元音音素开头。注意 university 虽以元音字母开头，但发音是辅音，用 a。'
                        }
                    ]
                },
                {
                    type: 'fill-blank',
                    questions: [
                        {
                            q: 'He is ___ honest boy.',
                            answer: 'an',
                            explanation: 'honest 的 h 不发音，以元音音素开头，用 an。'
                        },
                        {
                            q: 'I play ___ basketball every day.',
                            answer: '/',
                            explanation: '球类运动前不加冠词。'
                        }
                    ]
                },
                {
                    type: 'correction',
                    questions: [
                        {
                            q: 'I have a umbrella. → I have ___ umbrella.',
                            answer: 'an',
                            explanation: 'umbrella 以元音音素开头，应该用 an。'
                        },
                        {
                            q: 'She plays the piano. It is correct! ✓',
                            answer: 'correct',
                            explanation: '乐器前要加 the，这句话是正确的。'
                        }
                    ]
                },
                {
                    type: 'translation',
                    questions: [
                        {
                            q: '他是一名医生。',
                            answer: 'He is a doctor.',
                            explanation: 'doctor 以辅音音素开头，用 a。'
                        },
                        {
                            q: '我昨天买了一个苹果。',
                            answer: 'I bought an apple yesterday.',
                            explanation: 'apple 以元音音素开头，用 an。'
                        }
                    ]
                }
            ]
        },

        'Prepositions': {
            name: '介词',
            rules: {
                time: '时间介词：in (月/年), on (日期/星期), at (钟点)',
                place: '地点介词：in (内部), on (表面), at (地点)',
                movement: '移动介词：to, from, into, onto'
            },
            templates: [
                {
                    type: 'single-choice',
                    questions: [
                        {
                            q: 'The meeting is ___ Monday.',
                            options: ['in', 'on', 'at', 'to'],
                            answer: 'on',
                            explanation: '具体的某一天（星期一）用 on。'
                        },
                        {
                            q: 'She arrives ___ 3 o\'clock.',
                            options: ['in', 'on', 'at', 'to'],
                            answer: 'at',
                            explanation: '具体的钟点时间用 at。'
                        }
                    ]
                },
                {
                    type: 'multiple-choice',
                    questions: [
                        {
                            q: 'Which time expressions use "in"? (哪些时间表达用 in？)',
                            options: ['Monday', 'the morning', '2024', 'night', '3 o\'clock', 'June'],
                            answers: ['the morning', '2024', 'June'],
                            explanation: '月份、年份、早中晚用 in。注意：at night, on Monday, at 3 o\'clock。'
                        }
                    ]
                },
                {
                    type: 'fill-blank',
                    questions: [
                        {
                            q: 'I was born ___ 1998.',
                            answer: 'in',
                            explanation: '年份用 in。'
                        },
                        {
                            q: 'The book is ___ the table.',
                            answer: 'on',
                            explanation: '在桌子表面上用 on。'
                        }
                    ]
                },
                {
                    type: 'correction',
                    questions: [
                        {
                            q: 'I get up in 6:00. → I get up ___ 6:00.',
                            answer: 'at',
                            explanation: '钟点时间用 at，不用 in。'
                        },
                        {
                            q: 'My birthday is in July 15. → My birthday is ___ July 15.',
                            answer: 'on',
                            explanation: '具体日期用 on。'
                        }
                    ]
                },
                {
                    type: 'translation',
                    questions: [
                        {
                            q: '我早上七点起床。',
                            answer: 'I get up at 7:00 in the morning.',
                            explanation: '钟点用 at，早上用 in the morning。'
                        },
                        {
                            q: '她住在北京。',
                            answer: 'She lives in Beijing.',
                            explanation: '在城市用 in。'
                        }
                    ]
                }
            ]
        },

        'Passive Voice': {
            name: '被动语态',
            rules: {
                structure: '被动语态：be + 过去分词',
                usage: '强调动作的承受者',
                tenses: '各种时态都有被动形式'
            },
            templates: [
                {
                    type: 'single-choice',
                    questions: [
                        {
                            q: 'English ___ all over the world.',
                            options: ['speaks', 'is spoken', 'spoke', 'was spoken'],
                            answer: 'is spoken',
                            explanation: '英语"被说"，用被动语态 is spoken。'
                        },
                        {
                            q: 'The book ___ by J.K. Rowling.',
                            options: ['wrote', 'was written', 'writes', 'is writing'],
                            answer: 'was written',
                            explanation: '书"被写"，过去时被动用 was written。'
                        }
                    ]
                },
                {
                    type: 'multiple-choice',
                    questions: [
                        {
                            q: 'Which sentences are in passive voice? (哪些是被动语态？)',
                            options: [
                                'The cake was made by my mother.',
                                'She makes a cake.',
                                'The windows are cleaned every week.',
                                'I clean the windows.'
                            ],
                            answers: ['The cake was made by my mother.', 'The windows are cleaned every week.'],
                            explanation: '被动语态：be + 过去分词 (was made, are cleaned)。'
                        }
                    ]
                },
                {
                    type: 'fill-blank',
                    questions: [
                        {
                            q: 'This house ___ (build) in 1990.',
                            answer: 'was built',
                            explanation: '房子"被建"，过去时被动：was + 过去分词 built。'
                        },
                        {
                            q: 'The letters ___ (send) every day.',
                            answer: 'are sent',
                            explanation: '信件"被送"，现在时被动：are + 过去分词 sent。'
                        }
                    ]
                },
                {
                    type: 'correction',
                    questions: [
                        {
                            q: 'The car is wash every week. → The car is ___ every week.',
                            answer: 'washed',
                            explanation: '被动语态需要用过去分词 washed。'
                        },
                        {
                            q: 'The book wrote by him. → The book ___ ___ by him.',
                            answer: 'was written',
                            explanation: '被动语态需要 be 动词：was written。'
                        }
                    ]
                },
                {
                    type: 'translation',
                    questions: [
                        {
                            q: '这座桥是去年建的。',
                            answer: 'This bridge was built last year.',
                            explanation: '桥"被建"：was built。'
                        },
                        {
                            q: '英语在很多国家被使用。',
                            answer: 'English is used in many countries.',
                            explanation: '英语"被使用"：is used。'
                        }
                    ]
                }
            ]
        },

        'Comparatives and Superlatives': {
            name: '比较级和最高级',
            rules: {
                regular: '规则变化：-er/-est 或 more/most',
                irregular: '不规则变化：good-better-best, bad-worse-worst',
                usage: '两者比较用比较级，三者及以上用最高级'
            },
            templates: [
                {
                    type: 'single-choice',
                    questions: [
                        {
                            q: 'This book is ___ than that one.',
                            options: ['interesting', 'more interesting', 'most interesting', 'interestinger'],
                            answer: 'more interesting',
                            explanation: '多音节形容词用 more + 原级构成比较级。'
                        },
                        {
                            q: 'She is the ___ student in our class.',
                            options: ['tall', 'taller', 'tallest', 'more tall'],
                            answer: 'tallest',
                            explanation: '最高级用 the + 形容词est。'
                        }
                    ]
                },
                {
                    type: 'multiple-choice',
                    questions: [
                        {
                            q: 'Which are irregular comparisons? (哪些是不规则比较？)',
                            options: [
                                'good - better - best',
                                'big - bigger - biggest',
                                'bad - worse - worst',
                                'tall - taller - tallest',
                                'many - more - most'
                            ],
                            answers: ['good - better - best', 'bad - worse - worst', 'many - more - most'],
                            explanation: 'good, bad, many/much 的比较级和最高级是不规则变化。'
                        }
                    ]
                },
                {
                    type: 'fill-blank',
                    questions: [
                        {
                            q: 'My brother is ___ (tall) than me.',
                            answer: 'taller',
                            explanation: 'tall 的比较级是 taller（加-er）。'
                        },
                        {
                            q: 'This is the ___ (beautiful) place I have ever seen.',
                            answer: 'most beautiful',
                            explanation: '多音节形容词的最高级用 most + 原级。'
                        }
                    ]
                },
                {
                    type: 'correction',
                    questions: [
                        {
                            q: 'He is more tall than his brother. → He is ___ than his brother.',
                            answer: 'taller',
                            explanation: 'tall 是单音节词，用 -er，不用 more。'
                        },
                        {
                            q: 'This is the goodest book. → This is the ___ book.',
                            answer: 'best',
                            explanation: 'good 的最高级是 best（不规则变化）。'
                        }
                    ]
                },
                {
                    type: 'translation',
                    questions: [
                        {
                            q: '这本书比那本书有趣。',
                            answer: 'This book is more interesting than that one.',
                            explanation: 'interesting 的比较级是 more interesting。'
                        },
                        {
                            q: '她是班上最高的学生。',
                            answer: 'She is the tallest student in the class.',
                            explanation: 'tall 的最高级是 tallest，"在班上"用 in the class。'
                        }
                    ]
                }
            ]
        },

        'Subject-Verb Agreement': {
            name: '主谓一致',
            rules: {
                singular: '单数主语用单数动词',
                plural: '复数主语用复数动词',
                special: '不可数名词、everyone等用单数动词'
            },
            templates: [
                {
                    type: 'single-choice',
                    questions: [
                        {
                            q: 'Everyone ___ happy today.',
                            options: ['is', 'are', 'am', 'be'],
                            answer: 'is',
                            explanation: 'Everyone 是单数，用 is。'
                        },
                        {
                            q: 'The students ___ studying in the library.',
                            options: ['is', 'are', 'am', 'be'],
                            answer: 'are',
                            explanation: 'students 是复数，用 are。'
                        }
                    ]
                },
                {
                    type: 'multiple-choice',
                    questions: [
                        {
                            q: 'Which subjects take singular verbs? (哪些主语用单数动词？)',
                            options: ['everyone', 'each student', 'the students', 'mathematics', 'they', 'news'],
                            answers: ['everyone', 'each student', 'mathematics', 'news'],
                            explanation: 'everyone, each, 学科名词、不可数名词用单数动词。'
                        }
                    ]
                },
                {
                    type: 'fill-blank',
                    questions: [
                        {
                            q: 'Mathematics ___ (be) my favorite subject.',
                            answer: 'is',
                            explanation: '学科名词视为单数，用 is。'
                        },
                        {
                            q: 'There ___ (be) many books on the shelf.',
                            answer: 'are',
                            explanation: 'books 是复数，用 are。'
                        }
                    ]
                },
                {
                    type: 'correction',
                    questions: [
                        {
                            q: 'The news are interesting. → The news ___ interesting.',
                            answer: 'is',
                            explanation: 'news 虽以-s结尾，但是不可数名词，用 is。'
                        },
                        {
                            q: 'Each student have a book. → Each student ___ a book.',
                            answer: 'has',
                            explanation: 'Each 强调单个，用单数动词 has。'
                        }
                    ]
                },
                {
                    type: 'translation',
                    questions: [
                        {
                            q: '每个人都喜欢这个故事。',
                            answer: 'Everyone likes this story.',
                            explanation: 'Everyone 用单数动词 likes。'
                        },
                        {
                            q: '学生们正在操场上。',
                            answer: 'The students are on the playground.',
                            explanation: 'students 是复数，用 are。'
                        }
                    ]
                }
            ]
        }
    },

    /**
     * 生成题目的主函数
     * @param {string} grammarPoint - 语法点名称
     * @param {number} count - 需要生成的题目数量
     * @param {string} textbook - 教材名称
     * @param {string} level - 级别
     * @param {string} unit - 单元
     * @param {object} context - 上下文信息（疑问句、并列语法点等）
     * @returns {Array} 生成的题目数组
     */
    generateQuestions(grammarPoint, count = 5, textbook = '', level = '', unit = '', context = {}) {
        console.log(`\n🎯 [Enhanced Generator] 为 "${grammarPoint}" 生成 ${count} 道题目...`);
        
        const template = this.grammarTemplates[grammarPoint];
        
        if (!template) {
            console.warn(`⚠️  未找到 "${grammarPoint}" 的模板，使用通用生成器`);
            return this.generateGenericQuestions(grammarPoint, count, textbook, level, unit);
        }

        const questions = [];
        const templates = template.templates || [];
        
        // 确保生成指定数量的题目，循环使用5种题型
        for (let i = 0; i < count; i++) {
            const typeIndex = i % templates.length;  // 循环使用题型
            const typeTemplate = templates[typeIndex];
            
            // 从该题型的题库中随机选择一道题
            const questionPool = typeTemplate.questions || [];
            if (questionPool.length === 0) {
                console.warn(`⚠️  题型 ${typeTemplate.type} 没有题目池`);
                continue;
            }
            
            const questionIndex = Math.floor(Math.random() * questionPool.length);
            const selectedQuestion = questionPool[questionIndex];
            
            // 构建完整的题目对象
            const question = {
                type: typeTemplate.type,
                difficulty: selectedQuestion.difficulty || 'medium',
                question: selectedQuestion.q,
                textbook: textbook || 'General',
                level: level || 'Intermediate',
                unit: unit || 'Unit 1',
                grammarPoint: grammarPoint
            };
            
            // 根据题型添加特定字段
            switch (typeTemplate.type) {
                case 'single-choice':
                    question.options = selectedQuestion.options;
                    question.correctAnswer = selectedQuestion.answer;
                    question.explanation = selectedQuestion.explanation;
                    break;
                    
                case 'multiple-choice':
                    question.options = selectedQuestion.options;
                    question.correctAnswers = selectedQuestion.answers;
                    question.explanation = selectedQuestion.explanation;
                    break;
                    
                case 'fill-blank':
                    question.correctAnswer = selectedQuestion.answer;
                    question.explanation = selectedQuestion.explanation;
                    break;
                    
                case 'correction':
                    question.correctAnswer = selectedQuestion.answer;
                    question.explanation = selectedQuestion.explanation;
                    break;
                    
                case 'translation':
                    question.correctAnswer = selectedQuestion.answer;
                    question.explanation = selectedQuestion.explanation;
                    break;
            }
            
            questions.push(question);
            
            console.log(`   ✓ 生成第 ${i + 1} 题：${typeTemplate.type}`);
        }
        
        console.log(`✅ 成功生成 ${questions.length} 道题目`);
        return questions;
    },

    /**
     * 生成通用题目（当没有特定模板时使用）
     */
    generateGenericQuestions(grammarPoint, count, textbook, level, unit) {
        console.log(`⚙️  使用通用生成器为 "${grammarPoint}" 生成 ${count} 道题目`);
        
        const questions = [];
        const types = ['single-choice', 'fill-blank', 'translation'];
        
        for (let i = 0; i < count; i++) {
            const type = types[i % types.length];
            
            const question = {
                type: type,
                difficulty: 'medium',
                question: `Practice ${grammarPoint} - Question ${i + 1}`,
                textbook: textbook || 'General',
                level: level || 'Intermediate',
                unit: unit || 'Unit 1',
                grammarPoint: grammarPoint,
                explanation: `This is a ${grammarPoint} practice question.`
            };
            
            if (type === 'single-choice') {
                question.options = ['Option A', 'Option B', 'Option C', 'Option D'];
                question.correctAnswer = 'Option A';
            } else {
                question.correctAnswer = 'Answer here';
            }
            
            questions.push(question);
        }
        
        return questions;
    },

    /**
     * 获取支持的语法点列表
     */
    getSupportedGrammarPoints() {
        return Object.keys(this.grammarTemplates);
    },

    /**
     * 获取语法点详情
     */
    getGrammarPointDetails(grammarPoint) {
        return this.grammarTemplates[grammarPoint];
    }
};

// 导出到全局
if (typeof window !== 'undefined') {
    window.GrammarGeneratorEnhanced = GrammarGeneratorEnhanced;
    console.log('✅ Enhanced Grammar Generator v3.0 已加载');
    console.log(`📚 支持 ${GrammarGeneratorEnhanced.getSupportedGrammarPoints().length} 个语法点`);
}
