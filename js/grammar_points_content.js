/**
 * 语法点详细解析内容
 * 基于 Grammar in Use 系列教材
 * 每个语法点包含：规则说明、用法、例句、注意事项
 */

const GrammarPointsContent = {
    'present-simple': {
        title: 'Present Simple (一般现在时)',
        level: 'Elementary',
        category: '时态',
        
        overview: '一般现在时用于描述经常发生的动作、习惯、真理和一般性事实。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '肯定句：主语 + 动词原形（第三人称单数加 -s/-es）',
                    '否定句：主语 + do/does + not + 动词原形',
                    '疑问句：Do/Does + 主语 + 动词原形？'
                ]
            },
            {
                title: '2. 第三人称单数变化规则',
                content: [
                    '一般情况加 -s：work → works, play → plays',
                    '以 s, x, ch, sh, o 结尾加 -es：go → goes, watch → watches',
                    '以辅音字母 + y 结尾，变 y 为 i 加 -es：study → studies',
                    '不规则变化：have → has'
                ]
            },
            {
                title: '3. 主要用法',
                content: [
                    '① 经常性或习惯性的动作',
                    '② 客观事实或真理',
                    '③ 现在的状态或特征',
                    '④ 按时间表或日程安排将要发生的事情'
                ]
            }
        ],
        
        examples: [
            {
                situation: '经常性动作',
                sentences: [
                    { en: 'I go to school every day.', zh: '我每天去上学。' },
                    { en: 'She drinks coffee in the morning.', zh: '她早上喝咖啡。' },
                    { en: 'They play basketball on weekends.', zh: '他们周末打篮球。' }
                ]
            },
            {
                situation: '客观事实',
                sentences: [
                    { en: 'The sun rises in the east.', zh: '太阳从东方升起。' },
                    { en: 'Water boils at 100°C.', zh: '水在100°C沸腾。' },
                    { en: 'Cats like fish.', zh: '猫喜欢鱼。' }
                ]
            },
            {
                situation: '现在状态',
                sentences: [
                    { en: 'He lives in London.', zh: '他住在伦敦。' },
                    { en: 'I work for a tech company.', zh: '我在一家科技公司工作。' },
                    { en: 'She knows the answer.', zh: '她知道答案。' }
                ]
            }
        ],
        
        timeMarkers: [
            'always (总是)', 'usually (通常)', 'often (经常)', 
            'sometimes (有时)', 'seldom (很少)', 'never (从不)',
            'every day/week/month (每天/周/月)',
            'on Mondays (每周一)', 'in the morning (在早上)'
        ],
        
        commonMistakes: [
            {
                wrong: 'He go to school every day.',
                correct: 'He goes to school every day.',
                explanation: '第三人称单数主语后动词需要加 -s/-es'
            },
            {
                wrong: 'She don\'t like apples.',
                correct: 'She doesn\'t like apples.',
                explanation: '第三人称单数否定句用 doesn\'t，不用 don\'t'
            },
            {
                wrong: 'Does you understand?',
                correct: 'Do you understand?',
                explanation: '第一、二人称和复数用 do，不用 does'
            }
        ],
        
        tips: [
            '💡 记住：I/We/You/They 用 do，He/She/It 用 does',
            '💡 时间标志词是判断时态的重要依据',
            '💡 注意动词第三人称单数的变化规则',
            '💡 状态动词（be, have, know, like等）也遵循相同规则'
        ]
    },
    
    'present-continuous': {
        title: 'Present Continuous (现在进行时)',
        level: 'Elementary',
        category: '时态',
        
        overview: '现在进行时用于描述现在正在进行的动作或最近一段时间内正在进行的动作。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '肯定句：主语 + am/is/are + 动词-ing',
                    '否定句：主语 + am/is/are + not + 动词-ing',
                    '疑问句：Am/Is/Are + 主语 + 动词-ing？'
                ]
            },
            {
                title: '2. 动词-ing形式变化规则',
                content: [
                    '一般情况直接加 -ing：work → working, play → playing',
                    '以不发音的 e 结尾，去 e 加 -ing：make → making, come → coming',
                    '重读闭音节，双写末尾辅音字母加 -ing：run → running, swim → swimming',
                    '以 ie 结尾，变 ie 为 y 加 -ing：lie → lying, die → dying'
                ]
            },
            {
                title: '3. 主要用法',
                content: [
                    '① 说话时正在进行的动作',
                    '② 现阶段正在进行的动作（说话时不一定在做）',
                    '③ 按计划即将发生的动作',
                    '④ 与always连用，表示反复发生或令人厌烦的事'
                ]
            }
        ],
        
        examples: [
            {
                situation: '此刻正在进行',
                sentences: [
                    { en: 'I am reading a book now.', zh: '我现在正在读书。' },
                    { en: 'She is cooking dinner.', zh: '她正在做晚饭。' },
                    { en: 'They are playing football.', zh: '他们正在踢足球。' }
                ]
            },
            {
                situation: '现阶段进行',
                sentences: [
                    { en: 'I am learning English this year.', zh: '我今年在学英语。' },
                    { en: 'He is working on a new project.', zh: '他正在做一个新项目。' },
                    { en: 'We are staying at a hotel.', zh: '我们住在一家酒店。' }
                ]
            },
            {
                situation: '按计划将要发生',
                sentences: [
                    { en: 'I am leaving tomorrow.', zh: '我明天要走了。' },
                    { en: 'They are coming next week.', zh: '他们下周要来。' },
                    { en: 'She is starting her new job on Monday.', zh: '她周一开始新工作。' }
                ]
            }
        ],
        
        timeMarkers: [
            'now (现在)', 'right now (此刻)', 'at the moment (此刻)',
            'Look! (看！)', 'Listen! (听！)',
            'these days (这些天)', 'this week/month (这周/月)',
            'currently (目前)', 'at present (目前)'
        ],
        
        stativeVerbs: {
            title: '不用于进行时的动词（状态动词）',
            categories: [
                {
                    type: '感觉动词',
                    verbs: ['see', 'hear', 'smell', 'taste', 'feel']
                },
                {
                    type: '情感动词',
                    verbs: ['like', 'love', 'hate', 'prefer', 'want', 'wish']
                },
                {
                    type: '思维动词',
                    verbs: ['know', 'understand', 'believe', 'remember', 'forget', 'think (认为)']
                },
                {
                    type: '拥有动词',
                    verbs: ['have (拥有)', 'own', 'belong', 'possess']
                }
            ]
        },
        
        commonMistakes: [
            {
                wrong: 'I am knowing the answer.',
                correct: 'I know the answer.',
                explanation: 'know 是状态动词，不用于进行时'
            },
            {
                wrong: 'She is haveing lunch.',
                correct: 'She is having lunch.',
                explanation: '以不发音的 e 结尾，应该去 e 加 -ing'
            },
            {
                wrong: 'He runing fast.',
                correct: 'He is running fast.',
                explanation: '缺少 be 动词，且 run 应该双写 n'
            }
        ],
        
        tips: [
            '💡 记住口诀：Look! Listen! Now! 现在进行不会错',
            '💡 状态动词一般不用进行时',
            '💡 注意 -ing 形式的拼写规则',
            '💡 进行时也可以表示将来（带时间状语）'
        ]
    },
    
    'present-perfect': {
        title: 'Present Perfect (现在完成时)',
        level: 'Elementary',
        category: '时态',
        
        overview: '现在完成时表示过去发生的动作对现在造成的影响，或从过去持续到现在的动作。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '肯定句：主语 + have/has + 过去分词',
                    '否定句：主语 + have/has + not + 过去分词',
                    '疑问句：Have/Has + 主语 + 过去分词？'
                ]
            },
            {
                title: '2. 过去分词变化',
                content: [
                    '规则动词：一般加 -ed（worked, played）',
                    '不规则动词：需要记忆（go-went-gone, eat-ate-eaten）',
                    '注意：过去分词 ≠ 过去式'
                ]
            },
            {
                title: '3. 主要用法',
                content: [
                    '① 已完成：表示过去发生的动作对现在有影响',
                    '② 未完成：表示从过去开始一直持续到现在的动作或状态',
                    '③ 经历：表示过去到现在的经历',
                    '④ 次数：表示到目前为止做某事的次数'
                ]
            }
        ],
        
        examples: [
            {
                situation: '已完成（对现在有影响）',
                sentences: [
                    { en: 'I have finished my homework. (Now I can play.)', zh: '我已经完成作业了。（现在可以玩了）' },
                    { en: 'She has lost her key. (She can\'t open the door now.)', zh: '她把钥匙弄丢了。（现在开不了门）' },
                    { en: 'They have bought a new car. (They have it now.)', zh: '他们买了新车。（现在有车了）' }
                ]
            },
            {
                situation: '未完成（持续到现在）',
                sentences: [
                    { en: 'I have lived here for 5 years.', zh: '我在这里住了5年了。（还在住）' },
                    { en: 'She has worked there since 2020.', zh: '她从2020年开始在那工作。（还在工作）' },
                    { en: 'We have known each other for a long time.', zh: '我们认识很久了。' }
                ]
            },
            {
                situation: '经历',
                sentences: [
                    { en: 'I have been to Paris. (I have the experience.)', zh: '我去过巴黎。（有这个经历）' },
                    { en: 'Have you ever eaten sushi?', zh: '你吃过寿司吗？' },
                    { en: 'He has never seen snow.', zh: '他从未见过雪。' }
                ]
            }
        ],
        
        timeMarkers: [
            'already (已经)', 'yet (还，已经)', 'just (刚刚)',
            'ever (曾经)', 'never (从未)', 'before (以前)',
            'for + 时间段 (for 5 years)',
            'since + 时间点 (since 2020)',
            'recently (最近)', 'lately (最近)',
            'so far (到目前为止)', 'up to now (到现在为止)'
        ],
        
        vsSimplePast: {
            title: '现在完成时 vs 一般过去时',
            comparisons: [
                {
                    perfectExample: 'I have lost my keys. (我丢了钥匙，现在还没找到)',
                    pastExample: 'I lost my keys yesterday. (昨天丢的，可能已经找到了)',
                    explanation: '完成时强调对现在的影响，过去时只说明过去的事实'
                },
                {
                    perfectExample: 'Have you ever been to Japan? (到现在为止的经历)',
                    pastExample: 'Did you go to Japan last year? (具体过去时间)',
                    explanation: '完成时不与具体过去时间连用'
                }
            ]
        },
        
        commonMistakes: [
            {
                wrong: 'I have seen him yesterday.',
                correct: 'I saw him yesterday.',
                explanation: '有明确过去时间（yesterday）要用一般过去时'
            },
            {
                wrong: 'She has went to school.',
                correct: 'She has gone to school.',
                explanation: '过去分词用错，go 的过去分词是 gone'
            },
            {
                wrong: 'Have you finish your work?',
                correct: 'Have you finished your work?',
                explanation: '现在完成时要用过去分词，不是动词原形'
            }
        ],
        
        tips: [
            '💡 现在完成时 = have/has + 过去分词',
            '💡 不能与明确的过去时间连用（yesterday, last week等）',
            '💡 for + 时间段，since + 时间点',
            '💡 重点：过去的动作与现在有联系'
        ]
    },
    
    'past-simple': {
        title: 'Past Simple (一般过去时)',
        level: 'Elementary',
        category: '时态',
        
        overview: '一般过去时用于描述过去某个时间发生的动作或存在的状态。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '肯定句：主语 + 动词过去式',
                    '否定句：主语 + did not (didn\'t) + 动词原形',
                    '疑问句：Did + 主语 + 动词原形？'
                ]
            },
            {
                title: '2. 动词过去式变化',
                content: [
                    '规则动词：一般加 -ed (work → worked)',
                    '以 e 结尾加 -d (live → lived)',
                    '辅音字母 + y：变 y 为 i 加 -ed (study → studied)',
                    '重读闭音节：双写末尾辅音加 -ed (stop → stopped)',
                    '不规则动词：需要记忆 (go → went, eat → ate)'
                ]
            },
            {
                title: '3. Be动词过去式',
                content: [
                    'I/He/She/It + was',
                    'We/You/They + were',
                    '否定：was not (wasn\'t), were not (weren\'t)',
                    '疑问：Was/Were + 主语...?'
                ]
            }
        ],
        
        examples: [
            {
                situation: '过去的动作',
                sentences: [
                    { en: 'I visited my grandparents last week.', zh: '我上周看望了我的祖父母。' },
                    { en: 'She studied English yesterday.', zh: '她昨天学了英语。' },
                    { en: 'They played basketball last Sunday.', zh: '他们上周日打了篮球。' }
                ]
            },
            {
                situation: '过去的状态',
                sentences: [
                    { en: 'He was a teacher 10 years ago.', zh: '他10年前是一名教师。' },
                    { en: 'They were very happy.', zh: '他们那时很开心。' },
                    { en: 'The weather was nice yesterday.', zh: '昨天天气很好。' }
                ]
            },
            {
                situation: '过去的习惯',
                sentences: [
                    { en: 'When I was young, I walked to school every day.', zh: '我小时候每天走路上学。' },
                    { en: 'She always helped her mother.', zh: '她总是帮她妈妈。' }
                ]
            }
        ],
        
        timeMarkers: [
            'yesterday (昨天)', 'last week/month/year (上周/月/年)',
            'ago (以前)', 'in 2020 (在2020年)',
            'just now (刚才)', 'the other day (前几天)',
            'once (曾经)', 'when I was young (当我年轻时)'
        ],
        
        irregularVerbs: {
            title: '常见不规则动词',
            verbs: [
                'go → went', 'come → came', 'see → saw', 'eat → ate',
                'drink → drank', 'buy → bought', 'have → had', 'make → made',
                'take → took', 'get → got', 'give → gave', 'think → thought',
                'know → knew', 'say → said', 'tell → told', 'write → wrote'
            ]
        },
        
        commonMistakes: [
            {
                wrong: 'I goed to school yesterday.',
                correct: 'I went to school yesterday.',
                explanation: 'go 的过去式是不规则变化：went'
            },
            {
                wrong: 'He didn\'t went there.',
                correct: 'He didn\'t go there.',
                explanation: 'did 后面用动词原形，不用过去式'
            },
            {
                wrong: 'Did she bought a book?',
                correct: 'Did she buy a book?',
                explanation: 'Did 后面用动词原形'
            }
        ],
        
        tips: [
            '💡 记住：did 后面一定用动词原形',
            '💡 明确的过去时间标志词 → 用一般过去时',
            '💡 不规则动词需要多背多练',
            '💡 Be动词过去式：was/were'
        ]
    },
    
    'modal-can-could': {
        title: 'Can / Could (能力与请求)',
        level: 'Elementary',
        category: '情态动词',
        
        overview: 'Can 和 Could 用于表示能力、可能性、请求和许可。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '肯定句：主语 + can/could + 动词原形',
                    '否定句：主语 + cannot/can\'t/could not/couldn\'t + 动词原形',
                    '疑问句：Can/Could + 主语 + 动词原形？'
                ]
            },
            {
                title: '2. Can 的用法',
                content: [
                    '① 表示能力（能够）',
                    '② 表示请求或许可（可以）',
                    '③ 表示可能性（可能）'
                ]
            },
            {
                title: '3. Could 的用法',
                content: [
                    '① can 的过去式（过去的能力）',
                    '② 更礼貌的请求',
                    '③ 表示可能性（不确定）'
                ]
            }
        ],
        
        examples: [
            {
                situation: '表示能力',
                sentences: [
                    { en: 'I can speak English.', zh: '我会说英语。' },
                    { en: 'She can swim very well.', zh: '她游泳游得很好。' },
                    { en: 'He could run fast when he was young.', zh: '他年轻时跑得很快。' }
                ]
            },
            {
                situation: '表示请求',
                sentences: [
                    { en: 'Can you help me?', zh: '你能帮我吗？（一般请求）' },
                    { en: 'Could you help me?', zh: '您能帮我吗？（更礼貌）' },
                    { en: 'Could I borrow your pen?', zh: '我可以借用你的笔吗？' }
                ]
            },
            {
                situation: '表示许可',
                sentences: [
                    { en: 'You can go now.', zh: '你现在可以走了。' },
                    { en: 'Can I use your phone?', zh: '我可以用你的电话吗？' },
                    { en: 'Students can\'t eat in the library.', zh: '学生不能在图书馆吃东西。' }
                ]
            }
        ],
        
        canVsCould: {
            title: 'Can vs Could 的区别',
            comparisons: [
                {
                    aspect: '礼貌程度',
                    can: 'Can you help me? (普通请求)',
                    could: 'Could you help me? (更礼貌)'
                },
                {
                    aspect: '时间',
                    can: 'I can swim. (现在的能力)',
                    could: 'I could swim when I was 5. (过去的能力)'
                },
                {
                    aspect: '可能性',
                    can: 'It can be cold. (一般可能)',
                    could: 'It could be cold. (不太确定)'
                }
            ]
        },
        
        commonMistakes: [
            {
                wrong: 'He cans speak Chinese.',
                correct: 'He can speak Chinese.',
                explanation: 'can 没有第三人称单数形式，不加 s'
            },
            {
                wrong: 'I can to swim.',
                correct: 'I can swim.',
                explanation: 'can 后面直接加动词原形，不加 to'
            },
            {
                wrong: 'She could helped me yesterday.',
                correct: 'She could help me yesterday.',
                explanation: 'could 后面用动词原形，不用过去式'
            }
        ],
        
        tips: [
            '💡 can/could 后面必须用动词原形',
            '💡 没有人称和数的变化（不加s）',
            '💡 could 比 can 更礼貌',
            '💡 否定缩写：can\'t, couldn\'t'
        ]
    },
    
    'modal-must-have-to': {
        title: 'Must / Have to (必须)',
        level: 'Elementary',
        category: '情态动词',
        
        overview: 'Must 和 Have to 都表示"必须"，但语气和用法有所不同。',
        
        rules: [
            {
                title: '1. Must 的用法',
                content: [
                    '表示说话人的主观看法（我认为必须）',
                    '表示推测（肯定，一定）',
                    '结构：must + 动词原形',
                    '否定：must not (mustn\'t) = 禁止'
                ]
            },
            {
                title: '2. Have to 的用法',
                content: [
                    '表示客观需要或外部规定（不得不）',
                    '可以用于各种时态',
                    '结构：have/has to + 动词原形',
                    '否定：don\'t/doesn\'t have to = 不必'
                ]
            },
            {
                title: '3. 重要区别',
                content: [
                    'must not = 禁止（不允许）',
                    'don\'t have to = 不必（不需要）',
                    'must 没有过去式，过去式用 had to'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'Must 表示主观义务',
                sentences: [
                    { en: 'I must study hard. (我觉得自己必须努力学习)', zh: '我必须努力学习。' },
                    { en: 'You must see this movie! (我强烈建议)', zh: '你一定要看这部电影！' },
                    { en: 'We must finish this today. (我们决定的)', zh: '我们今天必须完成这个。' }
                ]
            },
            {
                situation: 'Have to 表示客观需要',
                sentences: [
                    { en: 'I have to go to work. (工作要求)', zh: '我必须去上班。' },
                    { en: 'She has to wear a uniform. (学校规定)', zh: '她必须穿校服。' },
                    { en: 'They had to wait for an hour. (过去的客观情况)', zh: '他们不得不等了一小时。' }
                ]
            },
            {
                situation: 'Must 表示推测',
                sentences: [
                    { en: 'He must be tired. (肯定很累)', zh: '他一定很累了。' },
                    { en: 'It must be true. (肯定是真的)', zh: '这肯定是真的。' },
                    { en: 'She must know the answer. (肯定知道)', zh: '她一定知道答案。' }
                ]
            }
        ],
        
        mustVsHaveTo: {
            title: 'Must vs Have to 对比',
            comparisons: [
                {
                    aspect: '否定意义',
                    must: 'You mustn\'t smoke here. (禁止吸烟)',
                    haveTo: 'You don\'t have to come. (不需要来，可来可不来)'
                },
                {
                    aspect: '时态',
                    must: 'I must go. (只有现在时)',
                    haveTo: 'I had to go. / I will have to go. (可以用于各种时态)'
                },
                {
                    aspect: '语气',
                    must: '主观义务（我认为必须）',
                    haveTo: '客观需要（规定要求）'
                }
            ]
        },
        
        commonMistakes: [
            {
                wrong: 'He must goes there.',
                correct: 'He must go there.',
                explanation: 'must 后面用动词原形，不加 s'
            },
            {
                wrong: 'You mustn\'t to be late.',
                correct: 'You mustn\'t be late.',
                explanation: 'mustn\'t 后面直接加动词原形，不加 to'
            },
            {
                wrong: 'I musted study yesterday.',
                correct: 'I had to study yesterday.',
                explanation: 'must 没有过去式，用 had to'
            }
        ],
        
        tips: [
            '💡 mustn\'t = 禁止；don\'t have to = 不必',
            '💡 must 表示推测时，语气很肯定',
            '💡 表示过去的"必须"用 had to',
            '💡 have to 可以用于各种时态，must 不行'
        ]
    },
    
    'articles-a-an-the': {
        title: 'Articles (冠词 a/an/the)',
        level: 'Elementary',
        category: '冠词',
        
        overview: '英语中的冠词包括不定冠词 a/an 和定冠词 the，用于限定名词。',
        
        rules: [
            {
                title: '1. 不定冠词 a/an',
                content: [
                    'a：用于辅音音素开头的单词前 (a book, a university)',
                    'an：用于元音音素开头的单词前 (an apple, an hour)',
                    '用法：泛指某一类中的任何一个',
                    '只能用于可数名词单数'
                ]
            },
            {
                title: '2. 定冠词 the',
                content: [
                    '特指双方都知道的人或事物',
                    '上文提到过的人或事物',
                    '世界上独一无二的事物',
                    '用于序数词和最高级前',
                    '用于某些固定短语'
                ]
            },
            {
                title: '3. 零冠词（不用冠词）',
                content: [
                    '复数名词表泛指',
                    '不可数名词表泛指',
                    '专有名词前',
                    '三餐、球类、学科前',
                    '某些固定短语'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'a/an 的使用',
                sentences: [
                    { en: 'I saw a dog. (某只狗，不是特定的)', zh: '我看见一只狗。' },
                    { en: 'She is a teacher. (职业)', zh: '她是一名教师。' },
                    { en: 'I need an umbrella. (元音音素开头)', zh: '我需要一把伞。' },
                    { en: 'He is a European. (虽然E是元音字母，但发辅音/j/)', zh: '他是欧洲人。' }
                ]
            },
            {
                situation: 'the 的使用',
                sentences: [
                    { en: 'Close the door, please. (特指这扇门)', zh: '请关门。' },
                    { en: 'I saw a dog. The dog was cute. (第二次提到)', zh: '我看见一只狗。那只狗很可爱。' },
                    { en: 'The sun is shining. (独一无二)', zh: '阳光灿烂。' },
                    { en: 'She is the best student. (最高级)', zh: '她是最好的学生。' }
                ]
            },
            {
                situation: '零冠词',
                sentences: [
                    { en: 'I like dogs. (泛指所有狗)', zh: '我喜欢狗。' },
                    { en: 'Water is important. (不可数名词泛指)', zh: '水很重要。' },
                    { en: 'I have breakfast at 7. (三餐)', zh: '我7点吃早餐。' },
                    { en: 'He plays football. (球类)', zh: '他踢足球。' }
                ]
            }
        ],
        
        aVsAn: {
            title: 'a 还是 an？看音素不看字母！',
            examples: [
                { word: 'a university', reason: 'u 发 /ju:/，辅音音素' },
                { word: 'an umbrella', reason: 'u 发 /ʌ/，元音音素' },
                { word: 'a European', reason: 'E 发 /j/，辅音音素' },
                { word: 'an hour', reason: 'h 不发音，元音音素' },
                { word: 'a one-way street', reason: 'o 发 /w/，辅音音素' },
                { word: 'an honest man', reason: 'h 不发音，元音音素' }
            ]
        },
        
        fixedPhrases: {
            title: '固定短语',
            withThe: [
                'in the morning/afternoon/evening',
                'play the piano/violin',
                'the same as',
                'in the end'
            ],
            withoutArticle: [
                'at home', 'at school', 'at work',
                'by bus/car/train',
                'go to bed', 'go to school',
                'have breakfast/lunch/dinner'
            ]
        },
        
        commonMistakes: [
            {
                wrong: 'I have a apple.',
                correct: 'I have an apple.',
                explanation: 'apple 以元音音素开头，用 an'
            },
            {
                wrong: 'He is teacher.',
                correct: 'He is a teacher.',
                explanation: '可数名词单数前需要冠词'
            },
            {
                wrong: 'The Chinese is difficult.',
                correct: 'Chinese is difficult.',
                explanation: '学科名词前不用冠词'
            }
        ],
        
        tips: [
            '💡 a/an 看发音，不看拼写',
            '💡 第一次提到用 a/an，第二次用 the',
            '💡 三餐、球类、学科前一般不用冠词',
            '💡 世界上独一无二的事物用 the'
        ]
    },
    
    'prepositions-time': {
        title: 'Prepositions of Time (时间介词)',
        level: 'Elementary',
        category: '介词',
        
        overview: '时间介词用于表示时间关系，主要包括 in, on, at, for, since, during 等。',
        
        rules: [
            {
                title: '1. In, On, At 的基本用法',
                content: [
                    'in：用于较长时间（月份、季节、年份、世纪、早中晚）',
                    'on：用于具体某一天（日期、星期、具体某天的早中晚）',
                    'at：用于具体时刻（钟点、节日、固定短语）'
                ]
            },
            {
                title: '2. For 和 Since',
                content: [
                    'for + 时间段：表示动作持续多长时间（for 3 years）',
                    'since + 时间点：表示从某时开始（since 2020）',
                    '常与现在完成时连用'
                ]
            },
            {
                title: '3. During 和 While',
                content: [
                    'during + 名词：在...期间（during the holiday）',
                    'while + 句子：当...的时候（while I was sleeping）'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'In 的用法',
                sentences: [
                    { en: 'in January (月份)', zh: '在一月' },
                    { en: 'in summer (季节)', zh: '在夏天' },
                    { en: 'in 2023 (年份)', zh: '在2023年' },
                    { en: 'in the morning (早上)', zh: '在早上' },
                    { en: 'in the 21st century (世纪)', zh: '在21世纪' }
                ]
            },
            {
                situation: 'On 的用法',
                sentences: [
                    { en: 'on Monday (星期)', zh: '在周一' },
                    { en: 'on May 1st (日期)', zh: '在5月1日' },
                    { en: 'on Christmas Day (具体某天)', zh: '在圣诞节那天' },
                    { en: 'on the morning of June 1st (具体某天的早上)', zh: '在6月1日早上' },
                    { en: 'on my birthday (具体某天)', zh: '在我生日那天' }
                ]
            },
            {
                situation: 'At 的用法',
                sentences: [
                    { en: 'at 8 o\'clock (钟点)', zh: '在8点' },
                    { en: 'at noon (中午)', zh: '在中午' },
                    { en: 'at midnight (午夜)', zh: '在午夜' },
                    { en: 'at Christmas (节日)', zh: '在圣诞节' },
                    { en: 'at the moment (此刻)', zh: '此刻' }
                ]
            },
            {
                situation: 'For vs Since',
                sentences: [
                    { en: 'I have lived here for 5 years. (时间段)', zh: '我在这住了5年。' },
                    { en: 'I have lived here since 2019. (时间点)', zh: '我从2019年开始住在这。' },
                    { en: 'She has worked there for a long time.', zh: '她在那工作很久了。' },
                    { en: 'He has known her since childhood.', zh: '他从小就认识她。' }
                ]
            }
        ],
        
        inOnAt: {
            title: 'In / On / At 记忆口诀',
            memory: [
                '年月季节周，in 里面放',
                '具体某一天，on 上面站',
                '时刻在前面，at 来担当',
                'in the morning, on Monday morning'
            ]
        },
        
        specialCases: {
            title: '特殊用法',
            cases: [
                { phrase: 'in the morning', note: '泛指早上' },
                { phrase: 'on Sunday morning', note: '具体某天的早上' },
                { phrase: 'at night', note: '固定搭配' },
                { phrase: 'in time', note: '及时（赶得上）' },
                { phrase: 'on time', note: '准时（不早不晚）' }
            ]
        },
        
        commonMistakes: [
            {
                wrong: 'I was born in Monday.',
                correct: 'I was born on Monday.',
                explanation: '具体某天用 on，不用 in'
            },
            {
                wrong: 'He arrived at 2020.',
                correct: 'He arrived in 2020.',
                explanation: '年份用 in，不用 at'
            },
            {
                wrong: 'I have lived here since 5 years.',
                correct: 'I have lived here for 5 years.',
                explanation: '时间段用 for，时间点用 since'
            }
        ],
        
        tips: [
            '💡 记住口诀：大in小on最小at',
            '💡 for + 一段时间，since + 时间点',
            '💡 on time = 准时；in time = 及时',
            '💡 at night 是固定搭配'
        ]
    },
    
    'conditionals-type1': {
        title: 'First Conditional (第一条件句)',
        level: 'Intermediate',
        category: '条件句',
        
        overview: '第一条件句用于谈论真实可能发生的事情，表达对未来的预测或给出建议、警告等。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    'If + 现在时，主句 will + 动词原形',
                    '也可以：主句 will + 动词原形 + if + 现在时',
                    '主句还可以用：may, might, can, could, should等'
                ]
            },
            {
                title: '2. 用法',
                content: [
                    '① 预测未来可能发生的事',
                    '② 给出建议或警告',
                    '③ 谈论因果关系',
                    '④ 表达条件和结果'
                ]
            },
            {
                title: '3. 注意事项',
                content: [
                    'if 从句用现在时，不用将来时',
                    '主句用将来时（will/may/can等）',
                    '逗号：if在前面要逗号，在后面不用逗号'
                ]
            }
        ],
        
        examples: [
            {
                situation: '预测未来',
                sentences: [
                    { en: 'If it rains tomorrow, I will stay at home.', zh: '如果明天下雨，我会待在家里。' },
                    { en: 'If you study hard, you will pass the exam.', zh: '如果你努力学习，你会通过考试。' },
                    { en: 'She will be happy if you come to the party.', zh: '如果你来参加聚会，她会很开心。' }
                ]
            },
            {
                situation: '给出建议/警告',
                sentences: [
                    { en: 'If you don\'t hurry, you will miss the bus.', zh: '如果你不快点，会赶不上公交车。' },
                    { en: 'If you feel tired, you should rest.', zh: '如果你觉得累，应该休息。' },
                    { en: 'You will get sick if you don\'t wear a coat.', zh: '如果你不穿外套，会生病的。' }
                ]
            },
            {
                situation: '可能性',
                sentences: [
                    { en: 'If I have time, I may visit you.', zh: '如果我有时间，可能会去看你。' },
                    { en: 'If it\'s sunny, we can go to the beach.', zh: '如果天晴，我们可以去海滩。' },
                    { en: 'She might call you if she finishes early.', zh: '如果她早完成，可能会打电话给你。' }
                ]
            }
        ],
        
        structure: {
            title: '结构图解',
            pattern: 'If + 现在时 (条件), will + 动词原形 (结果)',
            examples: [
                'If I see him, I will tell him.',
                'If she calls, I will answer.',
                'If they come early, we will start.'
            ]
        },
        
        variations: {
            title: '主句的不同情态动词',
            cases: [
                { modal: 'will', usage: '肯定会', example: 'If it rains, I will stay home.' },
                { modal: 'may/might', usage: '可能', example: 'If it rains, I may stay home.' },
                { modal: 'can', usage: '可以、能够', example: 'If you finish early, you can leave.' },
                { modal: 'should', usage: '应该', example: 'If you feel sick, you should see a doctor.' }
            ]
        },
        
        commonMistakes: [
            {
                wrong: 'If it will rain, I will stay home.',
                correct: 'If it rains, I will stay home.',
                explanation: 'if 从句用现在时，不用 will'
            },
            {
                wrong: 'If I have time, I visit you.',
                correct: 'If I have time, I will visit you.',
                explanation: '主句要用将来时'
            },
            {
                wrong: 'I will stay home, if it rains.',
                correct: 'I will stay home if it rains. (or) If it rains, I will stay home.',
                explanation: 'if 从句在后面不需要逗号'
            }
        ],
        
        tips: [
            '💡 记住：If现在时，主句will',
            '💡 if 从句永远不用 will',
            '💡 主句可以用 may, might, can, should',
            '💡 if 在前要逗号，if 在后不要逗号'
        ]
    },
    
    'passive-voice': {
        title: 'Passive Voice (被动语态)',
        level: 'Intermediate',
        category: '被动语态',
        
        overview: '被动语态用于强调动作的承受者，而不是执行者。结构：be + 过去分词',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '主动语态：主语 + 动词 + 宾语',
                    '被动语态：主语 + be + 过去分词 + (by + 动作执行者)',
                    'be 动词根据时态变化',
                    '执行者用 by 引出（可省略）'
                ]
            },
            {
                title: '2. 不同时态的被动语态',
                content: [
                    '一般现在时：am/is/are + 过去分词',
                    '一般过去时：was/were + 过去分词',
                    '一般将来时：will be + 过去分词',
                    '现在进行时：am/is/are being + 过去分词',
                    '现在完成时：have/has been + 过去分词'
                ]
            },
            {
                title: '3. 何时使用被动语态',
                content: [
                    '① 不知道或不需要说明动作的执行者',
                    '② 强调动作的承受者',
                    '③ 动作的执行者是泛指',
                    '④ 出于礼貌不指出动作执行者'
                ]
            }
        ],
        
        examples: [
            {
                situation: '一般现在时被动',
                sentences: [
                    { en: 'English is spoken all over the world.', zh: '英语在世界各地被使用。' },
                    { en: 'This room is cleaned every day.', zh: '这个房间每天都被打扫。' },
                    { en: 'The letters are delivered at 9am.', zh: '信件在上午9点送达。' }
                ]
            },
            {
                situation: '一般过去时被动',
                sentences: [
                    { en: 'The book was written in 1990.', zh: '这本书写于1990年。' },
                    { en: 'The house was built last year.', zh: '这房子去年建的。' },
                    { en: 'He was invited to the party.', zh: '他被邀请参加聚会。' }
                ]
            },
            {
                situation: '一般将来时被动',
                sentences: [
                    { en: 'The meeting will be held tomorrow.', zh: '会议将于明天举行。' },
                    { en: 'A new school will be built here.', zh: '这里将建一所新学校。' },
                    { en: 'The results will be announced next week.', zh: '结果将于下周公布。' }
                ]
            }
        ],
        
        activeToPassive: {
            title: '主动变被动的步骤',
            steps: [
                '1. 主动语态的宾语 → 被动语态的主语',
                '2. 谓语动词变为 be + 过去分词（时态保持一致）',
                '3. 主动语态的主语 → by + 宾格（可省略）'
            ],
            example: {
                active: 'Tom writes the letter. (Tom 写信)',
                passive: 'The letter is written by Tom. (信被Tom写)',
                steps_detail: [
                    'the letter (宾语) → 主语',
                    'writes → is written (一般现在时)',
                    'Tom → by Tom (可省略)'
                ]
            }
        },
        
        tenses: {
            title: '各时态被动语态对照表',
            list: [
                { tense: '一般现在时', active: 'He cleans the room.', passive: 'The room is cleaned (by him).' },
                { tense: '一般过去时', active: 'He cleaned the room.', passive: 'The room was cleaned (by him).' },
                { tense: '一般将来时', active: 'He will clean the room.', passive: 'The room will be cleaned (by him).' },
                { tense: '现在进行时', active: 'He is cleaning the room.', passive: 'The room is being cleaned (by him).' },
                { tense: '现在完成时', active: 'He has cleaned the room.', passive: 'The room has been cleaned (by him).' }
            ]
        },
        
        commonMistakes: [
            {
                wrong: 'The book written in 1990.',
                correct: 'The book was written in 1990.',
                explanation: '被动语态需要 be 动词'
            },
            {
                wrong: 'The room is clean every day.',
                correct: 'The room is cleaned every day.',
                explanation: '需要过去分词，不是形容词'
            },
            {
                wrong: 'English is speak here.',
                correct: 'English is spoken here.',
                explanation: '需要过去分词 spoken，不是原形'
            }
        ],
        
        tips: [
            '💡 被动语态 = be + 过去分词',
            '💡 be 动词要根据时态变化',
            '💡 不强调执行者时可省略 by...',
            '💡 主动变被动：宾变主，主变宾，谓语变被动，时态不能忘'
        ]
    },
    
    'present-perfect-continuous': {
        title: 'Present Perfect Continuous (现在完成进行时)',
        level: 'Intermediate',
        category: '时态',
        
        overview: '现在完成进行时强调动作从过去开始一直持续到现在，并可能继续下去。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '肯定句：主语 + have/has + been + 动词-ing',
                    '否定句：主语 + have/has + not + been + 动词-ing',
                    '疑问句：Have/Has + 主语 + been + 动词-ing？'
                ]
            },
            {
                title: '2. 主要用法',
                content: [
                    '① 强调动作的持续性和过程',
                    '② 动作刚刚结束，结果仍然明显',
                    '③ 表示重复发生的动作'
                ]
            },
            {
                title: '3. 与现在完成时的区别',
                content: [
                    'Present Perfect：强调结果（I have read the book.）',
                    'Present Perfect Continuous：强调过程（I have been reading the book.）'
                ]
            }
        ],
        
        examples: [
            {
                situation: '强调持续过程',
                sentences: [
                    { en: 'I have been studying English for 3 hours.', zh: '我已经学了3个小时英语了。（还在学）' },
                    { en: 'She has been working here since 2020.', zh: '她从2020年就在这里工作了。' },
                    { en: 'They have been waiting for ages.', zh: '他们已经等了好久了。' }
                ]
            },
            {
                situation: '刚结束的动作',
                sentences: [
                    { en: 'You look tired. Have you been running?', zh: '你看起来很累。你一直在跑步吗？' },
                    { en: 'It has been raining. (The ground is wet.)', zh: '刚下过雨。（地面是湿的）' },
                    { en: 'I have been cooking. (The kitchen smells nice.)', zh: '我一直在做饭。（厨房很香）' }
                ]
            }
        ],
        
        timeMarkers: [
            'for + 时间段', 'since + 时间点', 'how long',
            'all day/week/month', 'recently', 'lately'
        ],
        
        commonMistakes: [
            {
                wrong: 'I have been knowing him for years.',
                correct: 'I have known him for years.',
                explanation: 'know 是状态动词，不用进行时'
            },
            {
                wrong: 'She has been went there.',
                correct: 'She has been going there.',
                explanation: 'been 后面用 -ing 形式'
            }
        ],
        
        tips: [
            '💡 结构：have/has + been + 动词-ing',
            '💡 强调动作的持续性和过程',
            '💡 状态动词不用于完成进行时',
            '💡 常与 for, since, how long 连用'
        ]
    },
    
    'past-continuous': {
        title: 'Past Continuous (过去进行时)',
        level: 'Elementary',
        category: '时态',
        
        overview: '过去进行时用于描述过去某一时刻或某一段时间正在进行的动作。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '肯定句：主语 + was/were + 动词-ing',
                    '否定句：主语 + was/were + not + 动词-ing',
                    '疑问句：Was/Were + 主语 + 动词-ing？'
                ]
            },
            {
                title: '2. 主要用法',
                content: [
                    '① 过去某一时刻正在进行的动作',
                    '② 过去某一段时间内持续进行的动作',
                    '③ 两个过去动作同时进行',
                    '④ 为过去的动作提供背景'
                ]
            }
        ],
        
        examples: [
            {
                situation: '过去某时刻正在进行',
                sentences: [
                    { en: 'I was watching TV at 8 o\'clock last night.', zh: '昨晚8点我在看电视。' },
                    { en: 'She was cooking when I arrived.', zh: '我到的时候她正在做饭。' },
                    { en: 'What were you doing at 10am?', zh: '上午10点你在做什么？' }
                ]
            },
            {
                situation: '两个动作同时进行',
                sentences: [
                    { en: 'While I was reading, he was sleeping.', zh: '我在看书的时候，他在睡觉。' },
                    { en: 'They were talking while we were eating.', zh: '我们吃饭的时候他们在说话。' }
                ]
            },
            {
                situation: '提供背景',
                sentences: [
                    { en: 'It was raining when I left home.', zh: '我离开家的时候正在下雨。' },
                    { en: 'The sun was shining and birds were singing.', zh: '阳光灿烂，鸟儿歌唱。' }
                ]
            }
        ],
        
        timeMarkers: [
            'at 8 o\'clock yesterday', 'at that time', 'at this time yesterday',
            'when...', 'while...', 'all day yesterday'
        ],
        
        commonMistakes: [
            {
                wrong: 'I was watch TV yesterday.',
                correct: 'I was watching TV yesterday.',
                explanation: 'was/were 后面用 -ing 形式'
            },
            {
                wrong: 'They was playing football.',
                correct: 'They were playing football.',
                explanation: 'They 用 were，不用 was'
            }
        ],
        
        tips: [
            '💡 结构：was/were + 动词-ing',
            '💡 I/He/She/It 用 was，We/You/They 用 were',
            '💡 常与 when, while 连用',
            '💡 可以表示两个动作同时进行'
        ]
    },
    
    'past-perfect': {
        title: 'Past Perfect (过去完成时)',
        level: 'Intermediate',
        category: '时态',
        
        overview: '过去完成时表示过去某一时刻之前已经完成的动作，即"过去的过去"。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '肯定句：主语 + had + 过去分词',
                    '否定句：主语 + had + not + 过去分词',
                    '疑问句：Had + 主语 + 过去分词？'
                ]
            },
            {
                title: '2. 主要用法',
                content: [
                    '① 表示"过去的过去"（一个动作发生在另一个过去动作之前）',
                    '② 与过去时间连用，表示到过去某时为止已经完成的动作'
                ]
            }
        ],
        
        examples: [
            {
                situation: '"过去的过去"',
                sentences: [
                    { en: 'When I arrived, she had already left.', zh: '我到的时候，她已经离开了。' },
                    { en: 'He had finished his work before I came.', zh: '我来之前他已经完成了工作。' },
                    { en: 'The movie had started when we got there.', zh: '我们到那里的时候电影已经开始了。' }
                ]
            },
            {
                situation: '到过去某时为止',
                sentences: [
                    { en: 'By 2020, he had lived there for 10 years.', zh: '到2020年，他在那里住了10年。' },
                    { en: 'I had never seen such a beautiful place before.', zh: '我以前从未见过如此美丽的地方。' }
                ]
            }
        ],
        
        timeMarkers: [
            'by the time...', 'before...', 'after...',
            'by + 过去时间', 'already', 'just', 'never...before'
        ],
        
        commonMistakes: [
            {
                wrong: 'When I arrived, she already left.',
                correct: 'When I arrived, she had already left.',
                explanation: '先发生的动作用过去完成时'
            },
            {
                wrong: 'He had went home.',
                correct: 'He had gone home.',
                explanation: 'had 后面用过去分词 gone'
            }
        ],
        
        tips: [
            '💡 结构：had + 过去分词',
            '💡 表示"过去的过去"',
            '💡 所有人称都用 had',
            '💡 常与另一个过去时间对比使用'
        ]
    },
    
    'future-simple': {
        title: 'Future Simple (一般将来时)',
        level: 'Elementary',
        category: '时态',
        
        overview: '一般将来时用于表示将来某个时间要发生的动作或存在的状态。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '肯定句：主语 + will + 动词原形',
                    '否定句：主语 + will + not (won\'t) + 动词原形',
                    '疑问句：Will + 主语 + 动词原形？'
                ]
            },
            {
                title: '2. 主要用法',
                content: [
                    '① 对未来的预测',
                    '② 临时决定做某事',
                    '③ 承诺、提议、威胁'
                ]
            }
        ],
        
        examples: [
            {
                situation: '预测未来',
                sentences: [
                    { en: 'It will rain tomorrow.', zh: '明天会下雨。' },
                    { en: 'She will be 20 years old next year.', zh: '她明年20岁。' },
                    { en: 'I think he will pass the exam.', zh: '我认为他会通过考试。' }
                ]
            },
            {
                situation: '临时决定',
                sentences: [
                    { en: 'I\'m hungry. I\'ll make a sandwich.', zh: '我饿了。我要做个三明治。' },
                    { en: 'It\'s cold. I\'ll close the window.', zh: '很冷。我去关窗户。' }
                ]
            },
            {
                situation: '承诺/提议',
                sentences: [
                    { en: 'I will help you. (promise)', zh: '我会帮你。（承诺）' },
                    { en: 'Will you marry me? (proposal)', zh: '你愿意嫁给我吗？（提议）' },
                    { en: 'I\'ll call you tomorrow. (promise)', zh: '我明天给你打电话。（承诺）' }
                ]
            }
        ],
        
        timeMarkers: [
            'tomorrow', 'next week/month/year', 'in the future',
            'soon', 'later', 'in + 时间段 (in 3 days)'
        ],
        
        commonMistakes: [
            {
                wrong: 'I will to go there.',
                correct: 'I will go there.',
                explanation: 'will 后面直接加动词原形，不加 to'
            },
            {
                wrong: 'He will goes there.',
                correct: 'He will go there.',
                explanation: 'will 后面用动词原形，不加 s'
            }
        ],
        
        tips: [
            '💡 结构：will + 动词原形',
            '💡 所有人称都用 will',
            '💡 will not 缩写为 won\'t',
            '💡 表示临时决定或预测'
        ]
    },
    
    'going-to': {
        title: 'Going to (be going to)',
        level: 'Elementary',
        category: '时态',
        
        overview: 'be going to 用于表示计划、打算或根据现在迹象判断将要发生的事。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '肯定句：主语 + am/is/are + going to + 动词原形',
                    '否定句：主语 + am/is/are + not + going to + 动词原形',
                    '疑问句：Am/Is/Are + 主语 + going to + 动词原形？'
                ]
            },
            {
                title: '2. 主要用法',
                content: [
                    '① 表示事先计划好的打算',
                    '② 根据现在迹象预测即将发生的事'
                ]
            },
            {
                title: '3. be going to vs will',
                content: [
                    'be going to：事先计划（I\'m going to visit London.）',
                    'will：临时决定（I\'ll visit London.）'
                ]
            }
        ],
        
        examples: [
            {
                situation: '计划打算',
                sentences: [
                    { en: 'I\'m going to study abroad next year.', zh: '我打算明年出国留学。' },
                    { en: 'She is going to buy a new car.', zh: '她打算买辆新车。' },
                    { en: 'What are you going to do this weekend?', zh: '你这周末打算做什么？' }
                ]
            },
            {
                situation: '根据迹象预测',
                sentences: [
                    { en: 'Look at those clouds! It\'s going to rain.', zh: '看那些云！要下雨了。' },
                    { en: 'Be careful! You\'re going to fall!', zh: '小心！你要摔倒了！' },
                    { en: 'I feel terrible. I think I\'m going to be sick.', zh: '我感觉很糟。我想我要生病了。' }
                ]
            }
        ],
        
        timeMarkers: [
            'tomorrow', 'next week/month/year', 'tonight',
            'this weekend', 'soon', 'in the future'
        ],
        
        commonMistakes: [
            {
                wrong: 'I going to study.',
                correct: 'I am going to study.',
                explanation: '缺少 be 动词'
            },
            {
                wrong: 'She is going study.',
                correct: 'She is going to study.',
                explanation: 'going 后面要加 to'
            }
        ],
        
        tips: [
            '💡 结构：be + going to + 动词原形',
            '💡 表示事先计划或根据迹象预测',
            '💡 be 动词要随主语变化',
            '💡 不要忘记 to'
        ]
    },
    
    'modal-may-might': {
        title: 'May / Might (可能性)',
        level: 'Intermediate',
        category: '情态动词',
        
        overview: 'May 和 Might 用于表示可能性和请求许可。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '肯定句：主语 + may/might + 动词原形',
                    '否定句：主语 + may/might + not + 动词原形',
                    '疑问句：May + 主语 + 动词原形？'
                ]
            },
            {
                title: '2. 主要用法',
                content: [
                    '① 表示可能性（可能、也许）',
                    '② 表示请求许可（可以）',
                    '③ might 表示更小的可能性'
                ]
            }
        ],
        
        examples: [
            {
                situation: '表示可能性',
                sentences: [
                    { en: 'It may rain later.', zh: '待会儿可能会下雨。' },
                    { en: 'She might be at home.', zh: '她可能在家。' },
                    { en: 'I may go to the party.', zh: '我可能会去聚会。' }
                ]
            },
            {
                situation: '请求许可',
                sentences: [
                    { en: 'May I come in?', zh: '我可以进来吗？' },
                    { en: 'May I ask a question?', zh: '我可以问个问题吗？' },
                    { en: 'Might I make a suggestion?', zh: '我能提个建议吗？（非常正式）' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'He mays come.',
                correct: 'He may come.',
                explanation: 'may 没有第三人称单数形式'
            },
            {
                wrong: 'She may to go.',
                correct: 'She may go.',
                explanation: 'may 后面直接加动词原形'
            }
        ],
        
        tips: [
            '💡 may/might + 动词原形',
            '💡 might 比 may 可能性更小',
            '💡 May I...? 用于礼貌请求',
            '💡 没有人称和数的变化'
        ]
    },
    
    'modal-should': {
        title: 'Should (建议)',
        level: 'Elementary',
        category: '情态动词',
        
        overview: 'Should 用于提出建议、表示应该做某事。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '肯定句：主语 + should + 动词原形',
                    '否定句：主语 + should + not (shouldn\'t) + 动词原形',
                    '疑问句：Should + 主语 + 动词原形？'
                ]
            },
            {
                title: '2. 主要用法',
                content: [
                    '① 提出建议（应该）',
                    '② 表示责任或义务',
                    '③ 表示期望或可能性'
                ]
            }
        ],
        
        examples: [
            {
                situation: '提建议',
                sentences: [
                    { en: 'You should see a doctor.', zh: '你应该去看医生。' },
                    { en: 'We should leave now.', zh: '我们现在应该走了。' },
                    { en: 'Should I call him?', zh: '我应该给他打电话吗？' }
                ]
            },
            {
                situation: '表示责任',
                sentences: [
                    { en: 'Students should do their homework.', zh: '学生应该做作业。' },
                    { en: 'You shouldn\'t lie.', zh: '你不应该撒谎。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'He shoulds go.',
                correct: 'He should go.',
                explanation: 'should 不加 s'
            },
            {
                wrong: 'You should to study.',
                correct: 'You should study.',
                explanation: 'should 后面直接加动词原形'
            }
        ],
        
        tips: [
            '💡 should + 动词原形',
            '💡 用于提建议和表示应该',
            '💡 shouldn\'t = should not',
            '💡 所有人称都用 should'
        ]
    },
    
    'modal-would': {
        title: 'Would (过去习惯/礼貌)',
        level: 'Intermediate',
        category: '情态动词',
        
        overview: 'Would 用于表示过去的习惯、礼貌请求和虚拟语气。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '主语 + would + 动词原形'
                ]
            },
            {
                title: '2. 主要用法',
                content: [
                    '① 表示过去的习惯（used to的替代）',
                    '② 礼貌的请求或提议',
                    '③ 虚拟语气（条件句）',
                    '④ would like = want（更礼貌）'
                ]
            }
        ],
        
        examples: [
            {
                situation: '过去习惯',
                sentences: [
                    { en: 'When I was young, I would play here every day.', zh: '我小时候每天都会在这里玩。' },
                    { en: 'She would always help me.', zh: '她总是会帮我。' }
                ]
            },
            {
                situation: '礼貌请求',
                sentences: [
                    { en: 'Would you help me?', zh: '你能帮我吗？' },
                    { en: 'I would like a coffee.', zh: '我想要一杯咖啡。' },
                    { en: 'Would you mind closing the door?', zh: '你介意关一下门吗？' }
                ]
            }
        ],
        
        tips: [
            '💡 would + 动词原形',
            '💡 Would you...? 比 Can you...? 更礼貌',
            '💡 would like = want（更礼貌）',
            '💡 用于过去习惯和礼貌请求'
        ]
    },
    
    'conditional-type2': {
        title: 'Second Conditional (第二条件句)',
        level: 'Intermediate',
        category: '条件句',
        
        overview: '第二条件句用于谈论现在或将来不太可能发生的假设情况。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    'If + 过去时，主句 would + 动词原形',
                    '注意：if 从句用过去时，但不表示过去，表示与现在事实相反的假设'
                ]
            },
            {
                title: '2. 用法',
                content: [
                    '① 想象的情况（与现在事实相反）',
                    '② 不太可能发生的事情',
                    '③ 给建议（If I were you...）'
                ]
            },
            {
                title: '3. 特殊用法',
                content: [
                    'If I were you... （虚拟语气，用 were 不用 was）',
                    'I wish I were/had... （愿望，与事实相反）'
                ]
            }
        ],
        
        examples: [
            {
                situation: '与现在事实相反',
                sentences: [
                    { en: 'If I had a million dollars, I would buy a house. (But I don\'t have it.)', zh: '如果我有一百万，我会买房子。（但我没有）' },
                    { en: 'If I were taller, I would play basketball. (But I\'m not tall.)', zh: '如果我更高，我会打篮球。（但我不高）' },
                    { en: 'If she knew the answer, she would tell you. (But she doesn\'t know.)', zh: '如果她知道答案，她会告诉你。（但她不知道）' }
                ]
            },
            {
                situation: '给建议',
                sentences: [
                    { en: 'If I were you, I would study harder.', zh: '如果我是你，我会更努力学习。' },
                    { en: 'If I were you, I wouldn\'t do that.', zh: '如果我是你，我不会那样做。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'If I will have money, I would buy it.',
                correct: 'If I had money, I would buy it.',
                explanation: 'if 从句用过去时，不用 will'
            },
            {
                wrong: 'If I was you...',
                correct: 'If I were you...',
                explanation: '虚拟语气用 were，不用 was'
            }
        ],
        
        tips: [
            '💡 结构：If + 过去时，would + 动词原形',
            '💡 表示不太可能或与现在事实相反',
            '💡 If I were you... 固定搭配（用 were）',
            '💡 与第一条件句的区别：可能性更小'
        ]
    },
    
    'conditional-type3': {
        title: 'Third Conditional (第三条件句)',
        level: 'Advanced',
        category: '条件句',
        
        overview: '第三条件句用于谈论过去没有发生的事情，表示对过去的假设和遗憾。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    'If + had + 过去分词，主句 would have + 过去分词',
                    '表示与过去事实完全相反的假设'
                ]
            },
            {
                title: '2. 用法',
                content: [
                    '① 对过去的假设（与过去事实相反）',
                    '② 表示遗憾或后悔',
                    '③ 批评过去的行为'
                ]
            }
        ],
        
        examples: [
            {
                situation: '与过去事实相反',
                sentences: [
                    { en: 'If I had studied harder, I would have passed the exam. (But I didn\'t study hard, so I failed.)', zh: '如果我更努力学习，我就会通过考试了。（但我没有努力，所以失败了）' },
                    { en: 'If she had left earlier, she wouldn\'t have missed the train. (But she didn\'t leave early.)', zh: '如果她早点离开，就不会错过火车了。（但她没有早离开）' },
                    { en: 'If they had known, they would have helped us.', zh: '如果他们知道，他们会帮我们的。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'If I studied, I would have passed.',
                correct: 'If I had studied, I would have passed.',
                explanation: 'if 从句要用过去完成时'
            },
            {
                wrong: 'If I had known, I would tell you.',
                correct: 'If I had known, I would have told you.',
                explanation: '主句也要用 would have + 过去分词'
            }
        ],
        
        tips: [
            '💡 结构：If + had + 过去分词，would have + 过去分词',
            '💡 表示对过去的假设和遗憾',
            '💡 与过去事实完全相反',
            '💡 常用于表达后悔'
        ]
    },
    
    'comparatives': {
        title: 'Comparatives (比较级)',
        level: 'Elementary',
        category: '比较',
        
        overview: '比较级用于比较两个人或事物之间的差异。',
        
        rules: [
            {
                title: '1. 变化规则',
                content: [
                    '单音节词：加 -er (tall → taller)',
                    '以 e 结尾：加 -r (nice → nicer)',
                    '重读闭音节：双写末尾辅音加 -er (big → bigger)',
                    '辅音+y：变y为i加 -er (happy → happier)',
                    '多音节词：more + 原级 (beautiful → more beautiful)'
                ]
            },
            {
                title: '2. 基本结构',
                content: [
                    'A + be + 比较级 + than + B',
                    'The + 比较级, the + 比较级 (越...越...)'
                ]
            },
            {
                title: '3. 不规则变化',
                content: [
                    'good → better', 'bad → worse',
                    'many/much → more', 'little → less',
                    'far → farther/further'
                ]
            }
        ],
        
        examples: [
            {
                situation: '基本比较',
                sentences: [
                    { en: 'Tom is taller than John.', zh: 'Tom比John高。' },
                    { en: 'This book is more interesting than that one.', zh: '这本书比那本更有趣。' },
                    { en: 'She runs faster than me.', zh: '她跑得比我快。' }
                ]
            },
            {
                situation: '越来越...',
                sentences: [
                    { en: 'The weather is getting colder and colder.', zh: '天气越来越冷了。' },
                    { en: 'He is becoming more and more confident.', zh: '他变得越来越自信了。' }
                ]
            },
            {
                situation: '越...越...',
                sentences: [
                    { en: 'The more you practice, the better you get.', zh: '你练得越多，就越好。' },
                    { en: 'The harder you work, the luckier you get.', zh: '你越努力，越幸运。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'He is more tall than me.',
                correct: 'He is taller than me.',
                explanation: '单音节词用 -er，不用 more'
            },
            {
                wrong: 'She is more good than him.',
                correct: 'She is better than him.',
                explanation: 'good 的比较级是 better'
            }
        ],
        
        tips: [
            '💡 单音节词：-er；多音节词：more',
            '💡 than 用于比较两者',
            '💡 注意不规则变化（good→better, bad→worse）',
            '💡 The more..., the more... (越...越...)'
        ]
    },
    
    'superlatives': {
        title: 'Superlatives (最高级)',
        level: 'Elementary',
        category: '比较',
        
        overview: '最高级用于比较三个或三个以上的人或事物，表示"最..."。',
        
        rules: [
            {
                title: '1. 变化规则',
                content: [
                    '单音节词：the + 原级 + -est (tall → the tallest)',
                    '以 e 结尾：the + 原级 + -st (nice → the nicest)',
                    '重读闭音节：双写末尾辅音加 -est (big → the biggest)',
                    '辅音+y：变y为i加 -est (happy → the happiest)',
                    '多音节词：the most + 原级 (beautiful → the most beautiful)'
                ]
            },
            {
                title: '2. 基本结构',
                content: [
                    'A + be + the + 最高级 + in/of...',
                    'in + 地点/范围',
                    'of + 复数名词/all'
                ]
            },
            {
                title: '3. 不规则变化',
                content: [
                    'good → the best', 'bad → the worst',
                    'many/much → the most', 'little → the least'
                ]
            }
        ],
        
        examples: [
            {
                situation: '基本用法',
                sentences: [
                    { en: 'He is the tallest student in our class.', zh: '他是我们班最高的学生。' },
                    { en: 'This is the most beautiful place in the world.', zh: '这是世界上最美的地方。' },
                    { en: 'She is the best teacher of all.', zh: '她是所有老师中最好的。' }
                ]
            },
            {
                situation: 'one of the + 最高级 + 复数',
                sentences: [
                    { en: 'He is one of the richest men in the country.', zh: '他是这个国家最富有的人之一。' },
                    { en: 'It\'s one of the most popular books.', zh: '这是最受欢迎的书之一。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'He is most tall in our class.',
                correct: 'He is the tallest in our class.',
                explanation: '最高级前要加 the'
            },
            {
                wrong: 'She is the most good student.',
                correct: 'She is the best student.',
                explanation: 'good 的最高级是 the best'
            }
        ],
        
        tips: [
            '💡 最高级前一定要加 the',
            '💡 单音节：-est；多音节：the most',
            '💡 in + 地点/范围；of + 复数',
            '💡 one of the + 最高级 + 复数名词'
        ]
    },
    
    'prepositions-place': {
        title: 'Prepositions of Place (地点介词)',
        level: 'Elementary',
        category: '介词',
        
        overview: '地点介词用于表示位置关系，主要包括 in, on, at, by, near, between 等。',
        
        rules: [
            {
                title: '1. In, On, At 的用法',
                content: [
                    'in：在...里面（大空间）',
                    'on：在...上面（表面接触）',
                    'at：在...地点（具体位置）'
                ]
            },
            {
                title: '2. 其他常用介词',
                content: [
                    'by/beside：在...旁边',
                    'near：在...附近',
                    'between：在两者之间',
                    'among：在三者或以上之间',
                    'in front of：在...前面',
                    'behind：在...后面',
                    'under：在...下面',
                    'above/over：在...上方'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'in/on/at',
                sentences: [
                    { en: 'in the room', zh: '在房间里' },
                    { en: 'in London', zh: '在伦敦' },
                    { en: 'on the table', zh: '在桌子上' },
                    { en: 'on the wall', zh: '在墙上' },
                    { en: 'at the bus stop', zh: '在公交站' },
                    { en: 'at home', zh: '在家' }
                ]
            },
            {
                situation: '其他位置',
                sentences: [
                    { en: 'The book is on the desk.', zh: '书在桌子上。' },
                    { en: 'The cat is under the chair.', zh: '猫在椅子下面。' },
                    { en: 'The bank is between the school and the hospital.', zh: '银行在学校和医院之间。' },
                    { en: 'He is standing in front of me.', zh: '他站在我前面。' }
                ]
            }
        ],
        
        tips: [
            '💡 in：大空间（in the room, in London）',
            '💡 on：表面接触（on the table, on the wall）',
            '💡 at：具体地点（at home, at school）',
            '💡 between 用于两者，among 用于三者以上'
        ]
    },
    
    'some-any': {
        title: 'Some / Any (不定代词)',
        level: 'Elementary',
        category: '代词',
        
        overview: 'Some 和 Any 用于表示不确定的数量，"一些"的意思。',
        
        rules: [
            {
                title: '1. Some 的用法',
                content: [
                    '用于肯定句：I have some books.',
                    '用于表示请求或建议的疑问句：Would you like some tea?',
                    'some + 可数名词复数 或 不可数名词'
                ]
            },
            {
                title: '2. Any 的用法',
                content: [
                    '用于否定句：I don\'t have any money.',
                    '用于疑问句：Do you have any questions?',
                    '用于条件句：If you have any problems...',
                    'any + 可数名词复数 或 不可数名词'
                ]
            },
            {
                title: '3. 复合词',
                content: [
                    'someone/somebody, something, somewhere (肯定句)',
                    'anyone/anybody, anything, anywhere (否定句/疑问句)',
                    'no one/nobody, nothing, nowhere (否定意义)'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'Some 的使用',
                sentences: [
                    { en: 'I have some friends in London.', zh: '我在伦敦有一些朋友。' },
                    { en: 'There is some milk in the fridge.', zh: '冰箱里有一些牛奶。' },
                    { en: 'Would you like some coffee?', zh: '你想要点咖啡吗？（提议）' }
                ]
            },
            {
                situation: 'Any 的使用',
                sentences: [
                    { en: 'I don\'t have any money.', zh: '我没有钱。' },
                    { en: 'Do you have any questions?', zh: '你有问题吗？' },
                    { en: 'If you need any help, call me.', zh: '如果你需要帮助，给我打电话。' }
                ]
            },
            {
                situation: '复合词',
                sentences: [
                    { en: 'Someone is at the door.', zh: '有人在门口。' },
                    { en: 'I didn\'t see anyone.', zh: '我没看见任何人。' },
                    { en: 'There is nothing in the box.', zh: '盒子里什么都没有。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'I don\'t have some money.',
                correct: 'I don\'t have any money.',
                explanation: '否定句用 any，不用 some'
            },
            {
                wrong: 'Do you have some questions?',
                correct: 'Do you have any questions?',
                explanation: '一般疑问句用 any'
            }
        ],
        
        tips: [
            '💡 肯定句用 some，否定句/疑问句用 any',
            '💡 例外：表示请求或建议的疑问句用 some',
            '💡 someone, anyone, no one 是单数',
            '💡 any 可以表示"任何一个"'
        ]
    },
    
    'question-words': {
        title: 'Question Words (疑问词)',
        level: 'Elementary',
        category: '疑问句',
        
        overview: '疑问词用于提出特殊疑问句，询问具体信息。',
        
        rules: [
            {
                title: '1. 基本疑问词',
                content: [
                    'What：什么（事物、职业等）',
                    'Where：哪里（地点）',
                    'When：何时（时间）',
                    'Who：谁（人）',
                    'Why：为什么（原因）',
                    'How：怎样（方式、程度）',
                    'Which：哪一个（选择）'
                ]
            },
            {
                title: '2. How 的复合形式',
                content: [
                    'How old：多大年纪',
                    'How much：多少（不可数）/多少钱',
                    'How many：多少（可数）',
                    'How long：多长/多久',
                    'How far：多远',
                    'How often：多频繁'
                ]
            }
        ],
        
        examples: [
            {
                situation: '基本疑问词',
                sentences: [
                    { en: 'What is your name?', zh: '你叫什么名字？' },
                    { en: 'Where do you live?', zh: '你住在哪里？' },
                    { en: 'When is your birthday?', zh: '你的生日是什么时候？' },
                    { en: 'Who is that man?', zh: '那个人是谁？' },
                    { en: 'Why are you late?', zh: '你为什么迟到？' },
                    { en: 'How do you go to school?', zh: '你怎么去学校？' }
                ]
            },
            {
                situation: 'How 复合形式',
                sentences: [
                    { en: 'How old are you?', zh: '你多大了？' },
                    { en: 'How much is it?', zh: '这个多少钱？' },
                    { en: 'How many books do you have?', zh: '你有多少本书？' },
                    { en: 'How long have you been here?', zh: '你来这里多久了？' },
                    { en: 'How often do you exercise?', zh: '你多久锻炼一次？' }
                ]
            }
        ],
        
        tips: [
            '💡 疑问词 + 一般疑问句语序',
            '💡 How much + 不可数；How many + 可数复数',
            '💡 Why 的回答用 Because...',
            '💡 注意疑问词的准确含义'
        ]
    },
    
    'passive-present': {
        title: 'Passive Voice - Present (现在时被动语态)',
        level: 'Intermediate',
        category: '被动语态',
        
        overview: '现在时被动语态用于强调现在动作的承受者。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '肯定句：主语 + am/is/are + 过去分词',
                    '否定句：主语 + am/is/are + not + 过去分词',
                    '疑问句：Am/Is/Are + 主语 + 过去分词？'
                ]
            },
            {
                title: '2. 用法',
                content: [
                    '① 不知道动作的执行者',
                    '② 强调动作的承受者',
                    '③ 执行者显而易见或不重要'
                ]
            }
        ],
        
        examples: [
            {
                situation: '一般现在时被动',
                sentences: [
                    { en: 'English is spoken here.', zh: '这里说英语。' },
                    { en: 'The classroom is cleaned every day.', zh: '教室每天都打扫。' },
                    { en: 'These cars are made in Japan.', zh: '这些车是日本制造的。' }
                ]
            },
            {
                situation: '疑问和否定',
                sentences: [
                    { en: 'Is English taught in your school?', zh: '你们学校教英语吗？' },
                    { en: 'The windows aren\'t cleaned often.', zh: '窗户不经常擦。' }
                ]
            }
        ],
        
        tips: [
            '💡 结构：am/is/are + 过去分词',
            '💡 强调动作承受者，而非执行者',
            '💡 by + 执行者可以省略',
            '💡 常用于说明书、规章制度等'
        ]
    },
    
    'passive-past': {
        title: 'Passive Voice - Past (过去时被动语态)',
        level: 'Intermediate',
        category: '被动语态',
        
        overview: '过去时被动语态用于描述过去发生的被动动作。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '肯定句：主语 + was/were + 过去分词',
                    '否定句：主语 + was/were + not + 过去分词',
                    '疑问句：Was/Were + 主语 + 过去分词？'
                ]
            },
            {
                title: '2. 用法',
                content: [
                    '描述过去的被动动作',
                    '强调过去动作的承受者'
                ]
            }
        ],
        
        examples: [
            {
                situation: '一般过去时被动',
                sentences: [
                    { en: 'The book was written in 1998.', zh: '这本书写于1998年。' },
                    { en: 'The house was built 100 years ago.', zh: '这房子建于100年前。' },
                    { en: 'Many trees were planted last year.', zh: '去年种了很多树。' }
                ]
            },
            {
                situation: '疑问和否定',
                sentences: [
                    { en: 'Was the letter sent yesterday?', zh: '信昨天寄出去了吗？' },
                    { en: 'The problem wasn\'t solved.', zh: '问题没有被解决。' }
                ]
            }
        ],
        
        tips: [
            '💡 结构：was/were + 过去分词',
            '💡 I/He/She/It 用 was',
            '💡 We/You/They 用 were',
            '💡 常用于历史、新闻报道'
        ]
    },
    
    'questions-present': {
        title: 'Present Simple Questions (一般现在时疑问句)',
        level: 'Elementary',
        category: '疑问句',
        
        overview: '一般现在时疑问句用于询问现在的习惯、状态或真理。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    'Do/Does + 主语 + 动词原形？',
                    'Do：I/We/You/They',
                    'Does：He/She/It'
                ]
            },
            {
                title: '2. Be动词疑问句',
                content: [
                    'Am/Is/Are + 主语...？',
                    'Am：I',
                    'Is：He/She/It',
                    'Are：We/You/They'
                ]
            },
            {
                title: '3. 回答方式',
                content: [
                    'Yes, I do. / No, I don\'t.',
                    'Yes, he does. / No, he doesn\'t.',
                    'Yes, I am. / No, I\'m not.'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'Do/Does 疑问句',
                sentences: [
                    { en: 'Do you like coffee?', zh: '你喜欢咖啡吗？' },
                    { en: 'Does she speak English?', zh: '她说英语吗？' },
                    { en: 'Do they live in London?', zh: '他们住在伦敦吗？' }
                ]
            },
            {
                situation: 'Be动词疑问句',
                sentences: [
                    { en: 'Are you a student?', zh: '你是学生吗？' },
                    { en: 'Is he at home?', zh: '他在家吗？' },
                    { en: 'Are they happy?', zh: '他们开心吗？' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'Does you like it?',
                correct: 'Do you like it?',
                explanation: 'you 用 do，不用 does'
            },
            {
                wrong: 'Do he likes it?',
                correct: 'Does he like it?',
                explanation: 'does 后面用动词原形'
            }
        ],
        
        tips: [
            '💡 Do/Does + 主语 + 动词原形',
            '💡 Does 后面动词不加 s',
            '💡 Be动词疑问句直接提前',
            '💡 回答要用相同的助动词'
        ]
    },
    
    'questions-past': {
        title: 'Past Simple Questions (一般过去时疑问句)',
        level: 'Elementary',
        category: '疑问句',
        
        overview: '一般过去时疑问句用于询问过去发生的事情。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    'Did + 主语 + 动词原形？',
                    '所有人称都用 did'
                ]
            },
            {
                title: '2. Be动词疑问句',
                content: [
                    'Was/Were + 主语...？',
                    'Was：I/He/She/It',
                    'Were：We/You/They'
                ]
            },
            {
                title: '3. 回答方式',
                content: [
                    'Yes, I did. / No, I didn\'t.',
                    'Yes, he was. / No, he wasn\'t.'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'Did 疑问句',
                sentences: [
                    { en: 'Did you go to school yesterday?', zh: '你昨天去学校了吗？' },
                    { en: 'Did she call you?', zh: '她给你打电话了吗？' },
                    { en: 'Did they finish their homework?', zh: '他们完成作业了吗？' }
                ]
            },
            {
                situation: 'Was/Were 疑问句',
                sentences: [
                    { en: 'Was he at home last night?', zh: '他昨晚在家吗？' },
                    { en: 'Were you busy yesterday?', zh: '你昨天忙吗？' },
                    { en: 'Was the test difficult?', zh: '考试难吗？' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'Did you went there?',
                correct: 'Did you go there?',
                explanation: 'did 后面用动词原形'
            },
            {
                wrong: 'Was you at home?',
                correct: 'Were you at home?',
                explanation: 'you 用 were，不用 was'
            }
        ],
        
        tips: [
            '💡 Did + 主语 + 动词原形',
            '💡 所有人称都用 did',
            '💡 did 后面一定是动词原形',
            '💡 回答用 did 或 was/were'
        ]
    },
    
    'pronouns-personal': {
        title: 'Personal Pronouns (人称代词)',
        level: 'Elementary',
        category: '代词',
        
        overview: '人称代词用于代替人或事物的名称，避免重复。',
        
        rules: [
            {
                title: '1. 主格人称代词',
                content: [
                    'I, you, he, she, it, we, they',
                    '用作句子主语',
                    '位于动词前面'
                ]
            },
            {
                title: '2. 宾格人称代词',
                content: [
                    'me, you, him, her, it, us, them',
                    '用作宾语',
                    '位于动词或介词后面'
                ]
            },
            {
                title: '3. 物主代词',
                content: [
                    '形容词性：my, your, his, her, its, our, their（后面接名词）',
                    '名词性：mine, yours, his, hers, its, ours, theirs（独立使用）'
                ]
            }
        ],
        
        examples: [
            {
                situation: '主格 vs 宾格',
                sentences: [
                    { en: 'I love you. (I=主格, you=宾格)', zh: '我爱你。' },
                    { en: 'She likes him. (She=主格, him=宾格)', zh: '她喜欢他。' },
                    { en: 'They help us. (They=主格, us=宾格)', zh: '他们帮助我们。' }
                ]
            },
            {
                situation: '物主代词',
                sentences: [
                    { en: 'This is my book. / This book is mine.', zh: '这是我的书。' },
                    { en: 'That is her car. / That car is hers.', zh: '那是她的车。' },
                    { en: 'These are our seats. / These seats are ours.', zh: '这些是我们的座位。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'Me like it.',
                correct: 'I like it.',
                explanation: '主语要用主格 I，不用宾格 me'
            },
            {
                wrong: 'Give it to I.',
                correct: 'Give it to me.',
                explanation: '介词后面用宾格 me'
            }
        ],
        
        tips: [
            '💡 主语位置用主格（I, he, she, they）',
            '💡 宾语位置用宾格（me, him, her, them）',
            '💡 my/your/his + 名词；mine/yours/his 独立用',
            '💡 it 的主格和宾格相同'
        ]
    },
    
    'prepositions-movement': {
        title: 'Prepositions of Movement (运动介词)',
        level: 'Elementary',
        category: '介词',
        
        overview: '运动介词用于描述移动的方向和路径。',
        
        rules: [
            {
                title: '1. 基本运动介词',
                content: [
                    'to：到...（目的地）',
                    'from：从...来',
                    'into：进入...里面',
                    'out of：从...出来',
                    'onto：到...上面',
                    'off：离开...表面'
                ]
            },
            {
                title: '2. 方向介词',
                content: [
                    'up：向上',
                    'down：向下',
                    'across：横过',
                    'through：穿过（内部）',
                    'along：沿着',
                    'past：经过'
                ]
            },
            {
                title: '3. 往返介词',
                content: [
                    'towards：朝向',
                    'away from：远离',
                    'around：围绕'
                ]
            }
        ],
        
        examples: [
            {
                situation: '基本运动',
                sentences: [
                    { en: 'I go to school every day.', zh: '我每天去学校。' },
                    { en: 'She came from London.', zh: '她从伦敦来。' },
                    { en: 'He walked into the room.', zh: '他走进房间。' },
                    { en: 'The cat jumped out of the box.', zh: '猫从盒子里跳出来。' }
                ]
            },
            {
                situation: '方向运动',
                sentences: [
                    { en: 'Go up the stairs.', zh: '上楼。' },
                    { en: 'Walk across the street.', zh: '穿过街道。' },
                    { en: 'Drive through the tunnel.', zh: '开车穿过隧道。' },
                    { en: 'Walk along the river.', zh: '沿着河走。' }
                ]
            }
        ],
        
        tips: [
            '💡 to 表示目的地方向',
            '💡 into 强调进入内部',
            '💡 through 穿过内部，across 穿过表面',
            '💡 注意介词与动词的固定搭配'
        ]
    },
    
    'relative-clauses': {
        title: 'Relative Clauses (定语从句)',
        level: 'Intermediate',
        category: '从句',
        
        overview: '定语从句用于修饰名词，提供更多信息，由关系词引导。',
        
        rules: [
            {
                title: '1. 关系代词',
                content: [
                    'who：指人（主语/宾语）',
                    'whom：指人（宾语，正式）',
                    'which：指物',
                    'that：指人或物',
                    'whose：表示所属关系'
                ]
            },
            {
                title: '2. 限定性 vs 非限定性',
                content: [
                    '限定性：不用逗号，不可省略（The man who called you...）',
                    '非限定性：用逗号，可省略（My brother, who lives in London, ...）'
                ]
            },
            {
                title: '3. 省略规则',
                content: [
                    '关系代词作宾语时可以省略',
                    '例：The book (that) I read was good.'
                ]
            }
        ],
        
        examples: [
            {
                situation: '指人（who/that）',
                sentences: [
                    { en: 'The woman who lives next door is a teacher.', zh: '住在隔壁的女士是老师。' },
                    { en: 'I know the man that you met yesterday.', zh: '我认识你昨天遇到的那个人。' },
                    { en: 'The girl who is singing is my sister.', zh: '正在唱歌的女孩是我妹妹。' }
                ]
            },
            {
                situation: '指物（which/that）',
                sentences: [
                    { en: 'The book which is on the table is mine.', zh: '桌子上的书是我的。' },
                    { en: 'I like the car that he bought.', zh: '我喜欢他买的车。' },
                    { en: 'This is the house which Jack built.', zh: '这是杰克建的房子。' }
                ]
            },
            {
                situation: '所属关系（whose）',
                sentences: [
                    { en: 'The man whose car was stolen called the police.', zh: '车被偷的那个人报了警。' },
                    { en: 'I know a girl whose brother is famous.', zh: '我认识一个女孩，她哥哥很有名。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'The man which called you...',
                correct: 'The man who called you...',
                explanation: '指人用 who，不用 which'
            },
            {
                wrong: 'The book who I read...',
                correct: 'The book which/that I read...',
                explanation: '指物用 which 或 that'
            }
        ],
        
        tips: [
            '💡 who/whom 指人，which 指物，that 都可以',
            '💡 whose 表示"...的"',
            '💡 关系词作宾语可以省略',
            '💡 非限定性从句用逗号隔开'
        ]
    },
    
    'reported-speech': {
        title: 'Reported Speech (间接引语)',
        level: 'Intermediate',
        category: '从句',
        
        overview: '间接引语用于转述别人说的话，需要改变时态、代词和时间状语。',
        
        rules: [
            {
                title: '1. 时态变化',
                content: [
                    '一般现在时 → 一般过去时',
                    '现在进行时 → 过去进行时',
                    '一般将来时 → 过去将来时（would）',
                    '现在完成时 → 过去完成时',
                    '一般过去时 → 过去完成时'
                ]
            },
            {
                title: '2. 代词变化',
                content: [
                    'I → he/she',
                    'we → they',
                    'you → I/we（根据情况）',
                    'my → his/her'
                ]
            },
            {
                title: '3. 时间状语变化',
                content: [
                    'today → that day',
                    'yesterday → the day before',
                    'tomorrow → the next day',
                    'now → then',
                    'this → that'
                ]
            }
        ],
        
        examples: [
            {
                situation: '陈述句转述',
                sentences: [
                    { en: 'Direct: "I am tired." → Reported: He said (that) he was tired.', zh: '他说他累了。' },
                    { en: 'Direct: "I will come." → Reported: She said she would come.', zh: '她说她会来。' },
                    { en: 'Direct: "I have finished." → Reported: He said he had finished.', zh: '他说他已经完成了。' }
                ]
            },
            {
                situation: '疑问句转述',
                sentences: [
                    { en: 'Direct: "Where do you live?" → Reported: He asked where I lived.', zh: '他问我住在哪里。' },
                    { en: 'Direct: "Are you OK?" → Reported: She asked if I was OK.', zh: '她问我是否还好。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'He said that he is tired.',
                correct: 'He said that he was tired.',
                explanation: '转述时要改变时态'
            },
            {
                wrong: 'She said, "I will go" → She said she will go.',
                correct: 'She said she would go.',
                explanation: 'will 要改为 would'
            }
        ],
        
        tips: [
            '💡 转述时态要后退一步',
            '💡 代词要根据说话人改变',
            '💡 时间状语要相应改变',
            '💡 that 可以省略'
        ]
    },
    
    'time-clauses': {
        title: 'Time Clauses (时间状语从句)',
        level: 'Intermediate',
        category: '从句',
        
        overview: '时间状语从句说明动作发生的时间，由时间连词引导。',
        
        rules: [
            {
                title: '1. 常用时间连词',
                content: [
                    'when：当...时候',
                    'while：在...期间',
                    'before：在...之前',
                    'after：在...之后',
                    'until/till：直到',
                    'since：自从',
                    'as soon as：一...就...'
                ]
            },
            {
                title: '2. 重要规则',
                content: [
                    '时间从句中不用将来时，用现在时代替',
                    '例：When I see him, I will tell him. (不用 will see)'
                ]
            }
        ],
        
        examples: [
            {
                situation: '基本用法',
                sentences: [
                    { en: 'When I arrived, he was cooking.', zh: '我到的时候，他正在做饭。' },
                    { en: 'I will call you when I get home.', zh: '我到家后给你打电话。' },
                    { en: 'Wait here until I come back.', zh: '在这等到我回来。' }
                ]
            },
            {
                situation: 'while vs when',
                sentences: [
                    { en: 'While I was reading, he was sleeping.', zh: '我看书的时候，他在睡觉。（同时进行）' },
                    { en: 'When I saw him, I smiled.', zh: '我看到他时，笑了。（先后发生）' }
                ]
            }
        ],
        
        tips: [
            '💡 时间从句中用现在时表将来',
            '💡 while 强调同时进行',
            '💡 when 可以表示先后或同时',
            '💡 as soon as 表示"一...就..."'
        ]
    },
    
    'if-when': {
        title: 'If and When (条件与时间)',
        level: 'Intermediate',
        category: '从句',
        
        overview: 'If 和 When 都可以引导从句，但用法不同。',
        
        rules: [
            {
                title: '1. If（条件）',
                content: [
                    '表示不确定的条件',
                    '可能发生，也可能不发生',
                    '例：If it rains... (可能下雨，也可能不下)'
                ]
            },
            {
                title: '2. When（时间）',
                content: [
                    '表示确定会发生的事',
                    '只是时间问题',
                    '例：When I graduate... (肯定会毕业)'
                ]
            },
            {
                title: '3. 共同点',
                content: [
                    '从句中都用现在时表将来',
                    '都可以引导条件或时间'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'If（不确定）',
                sentences: [
                    { en: 'If I have time, I will visit you. (可能有时间，可能没有)', zh: '如果我有时间，会去看你。' },
                    { en: 'If it rains, take an umbrella. (可能下雨)', zh: '如果下雨，带伞。' }
                ]
            },
            {
                situation: 'When（确定）',
                sentences: [
                    { en: 'When I graduate, I will get a job. (肯定会毕业)', zh: '我毕业后会找工作。' },
                    { en: 'When summer comes, we will go swimming. (夏天肯定会来)', zh: '夏天来了我们去游泳。' }
                ]
            }
        ],
        
        tips: [
            '💡 If = 不确定的条件',
            '💡 When = 确定会发生的时间',
            '💡 两者都用现在时表将来',
            '💡 根据语境选择合适的词'
        ]
    },
    
    'gerunds-infinitives': {
        title: 'Gerunds and Infinitives (动名词与不定式)',
        level: 'Intermediate',
        category: '非谓语动词',
        
        overview: '动名词（-ing）和不定式（to + 动词）都可以作为名词使用。',
        
        rules: [
            {
                title: '1. 只接动名词的动词',
                content: [
                    'enjoy, finish, mind, avoid, suggest',
                    'practice, keep, stop, give up',
                    '例：I enjoy reading. (不能说 enjoy to read)'
                ]
            },
            {
                title: '2. 只接不定式的动词',
                content: [
                    'want, hope, decide, plan, promise',
                    'agree, refuse, manage, learn',
                    '例：I want to go. (不能说 want going)'
                ]
            },
            {
                title: '3. 两者都可以的动词',
                content: [
                    'like, love, hate, prefer, start, begin',
                    '意思基本相同',
                    '例：I like reading. = I like to read.'
                ]
            },
            {
                title: '4. 意思不同的情况',
                content: [
                    'stop doing：停止做某事',
                    'stop to do：停下来去做另一件事',
                    'remember doing：记得做过',
                    'remember to do：记得要做'
                ]
            }
        ],
        
        examples: [
            {
                situation: '只接动名词',
                sentences: [
                    { en: 'I enjoy swimming.', zh: '我喜欢游泳。' },
                    { en: 'She finished reading the book.', zh: '她看完了那本书。' },
                    { en: 'Do you mind opening the window?', zh: '你介意开窗吗？' }
                ]
            },
            {
                situation: '只接不定式',
                sentences: [
                    { en: 'I want to learn English.', zh: '我想学英语。' },
                    { en: 'She decided to leave.', zh: '她决定离开。' },
                    { en: 'They agreed to help us.', zh: '他们同意帮我们。' }
                ]
            },
            {
                situation: '意思不同',
                sentences: [
                    { en: 'I stopped smoking. (戒烟了)', zh: '我戒烟了。' },
                    { en: 'I stopped to smoke. (停下来抽烟)', zh: '我停下来抽烟。' },
                    { en: 'I remember seeing him. (记得见过)', zh: '我记得见过他。' },
                    { en: 'Remember to see him. (记得要去见)', zh: '记得去见他。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'I enjoy to read.',
                correct: 'I enjoy reading.',
                explanation: 'enjoy 后面只能接动名词'
            },
            {
                wrong: 'I want going there.',
                correct: 'I want to go there.',
                explanation: 'want 后面只能接不定式'
            }
        ],
        
        tips: [
            '💡 enjoy, finish, mind 后接 -ing',
            '💡 want, hope, decide 后接 to do',
            '💡 stop/remember 后面接什么，意思不同',
            '💡 需要多记多练固定搭配'
        ]
    },
    
    'subject-verb-agreement': {
        title: 'Subject-Verb Agreement (主谓一致)',
        level: 'Elementary',
        category: '主谓一致',
        
        overview: '主语和谓语动词在人称和数上必须保持一致。',
        
        rules: [
            {
                title: '1. 基本规则',
                content: [
                    '单数主语 → 单数动词',
                    '复数主语 → 复数动词',
                    '第三人称单数现在时动词加 -s/-es'
                ]
            },
            {
                title: '2. 特殊情况',
                content: [
                    'each, every, everyone, everybody → 单数动词',
                    'some, any, all, most → 看后面的名词',
                    '两个名词用 and 连接 → 复数动词',
                    'A or B, either A or B → 就近原则'
                ]
            },
            {
                title: '3. 集体名词',
                content: [
                    'family, team, class 等',
                    '作为整体 → 单数',
                    '强调个体 → 复数'
                ]
            }
        ],
        
        examples: [
            {
                situation: '基本用法',
                sentences: [
                    { en: 'He works hard. (单数)', zh: '他努力工作。' },
                    { en: 'They work hard. (复数)', zh: '他们努力工作。' },
                    { en: 'The book is interesting.', zh: '这本书很有趣。' },
                    { en: 'The books are interesting.', zh: '这些书很有趣。' }
                ]
            },
            {
                situation: '特殊情况',
                sentences: [
                    { en: 'Everyone is here. (单数)', zh: '大家都在这儿。' },
                    { en: 'Tom and Jerry are friends. (复数)', zh: 'Tom和Jerry是朋友。' },
                    { en: 'Either you or I am wrong. (就近原则)', zh: '要么你错了，要么我错了。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'He work hard.',
                correct: 'He works hard.',
                explanation: '第三人称单数要加 -s'
            },
            {
                wrong: 'Everyone are here.',
                correct: 'Everyone is here.',
                explanation: 'everyone 是单数'
            }
        ],
        
        tips: [
            '💡 第三人称单数动词加 -s',
            '💡 everyone, everybody 是单数',
            '💡 A and B 是复数',
            '💡 A or B 看最靠近动词的主语'
        ]
    },
    
    'used-to': {
        title: 'Used to (过去习惯)',
        level: 'Intermediate',
        category: '时态',
        
        overview: 'Used to 用于描述过去的习惯或状态，但现在已经不再这样了。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    '肯定句：主语 + used to + 动词原形',
                    '否定句：主语 + didn\'t use to + 动词原形',
                    '疑问句：Did + 主语 + use to + 动词原形？'
                ]
            },
            {
                title: '2. 用法',
                content: [
                    '① 过去的习惯（但现在不再）',
                    '② 过去的状态（但现在不再）'
                ]
            },
            {
                title: '3. 与 would 的区别',
                content: [
                    'used to：可以表示状态和习惯',
                    'would：只能表示过去的习惯动作'
                ]
            }
        ],
        
        examples: [
            {
                situation: '过去的习惯',
                sentences: [
                    { en: 'I used to play football. (But I don\'t play now.)', zh: '我过去常踢足球。（但现在不踢了）' },
                    { en: 'She used to smoke. (But she quit.)', zh: '她过去抽烟。（但戒了）' },
                    { en: 'We used to go there every Sunday.', zh: '我们过去每周日都去那里。' }
                ]
            },
            {
                situation: '过去的状态',
                sentences: [
                    { en: 'There used to be a cinema here. (But it\'s closed now.)', zh: '这里过去有家电影院。（但现在关了）' },
                    { en: 'I used to live in London. (But I moved.)', zh: '我过去住在伦敦。（但搬走了）' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'I used to playing football.',
                correct: 'I used to play football.',
                explanation: 'used to 后面接动词原形'
            },
            {
                wrong: 'I use to go there.',
                correct: 'I used to go there.',
                explanation: '是 used to，不是 use to'
            }
        ],
        
        tips: [
            '💡 used to + 动词原形',
            '💡 表示过去的习惯或状态（现在不再）',
            '💡 否定用 didn\'t use to',
            '💡 不要与 be used to doing 混淆'
        ]
    },
    
    'phrasal-verbs': {
        title: 'Phrasal Verbs (短语动词)',
        level: 'Intermediate',
        category: '介词',
        
        overview: '短语动词由动词+介词/副词构成，意思与原动词不同。',
        
        rules: [
            {
                title: '1. 可分离型',
                content: [
                    '宾语可以放在动词和介词之间',
                    '代词必须放中间',
                    '例：turn on the TV / turn the TV on / turn it on（不能 turn on it）'
                ]
            },
            {
                title: '2. 不可分离型',
                content: [
                    '宾语只能放在介词后面',
                    '例：look after my sister (不能 look my sister after)'
                ]
            },
            {
                title: '3. 常用短语动词',
                content: [
                    'get up (起床), give up (放弃), look for (寻找)',
                    'turn on/off (开/关), put on/off (穿上/推迟)',
                    'look after (照顾), look for (寻找), look forward to (期待)'
                ]
            }
        ],
        
        examples: [
            {
                situation: '可分离型',
                sentences: [
                    { en: 'Turn on the light. / Turn the light on.', zh: '打开灯。' },
                    { en: 'Put on your coat. / Put your coat on.', zh: '穿上你的外套。' },
                    { en: 'Turn it on. (不能 Turn on it)', zh: '把它打开。' }
                ]
            },
            {
                situation: '不可分离型',
                sentences: [
                    { en: 'I\'m looking for my keys.', zh: '我在找我的钥匙。' },
                    { en: 'She looks after her grandmother.', zh: '她照顾她奶奶。' },
                    { en: 'I look forward to seeing you.', zh: '我期待见到你。' }
                ]
            }
        ],
        
        tips: [
            '💡 代词宾语必须放中间（turn it on）',
            '💡 有些短语动词不可分离',
            '💡 意思往往与原动词不同',
            '💡 需要记忆常用搭配'
        ]
    },
    
    'yes-no-questions': {
        title: 'Yes/No Questions (一般疑问句)',
        level: 'Elementary',
        category: '疑问句',
        
        overview: '一般疑问句用于询问是非问题，答案通常是 Yes 或 No。',
        
        rules: [
            {
                title: '1. Be 动词疑问句',
                content: [
                    '将 be 动词提到句首',
                    'Be + 主语 + ...?',
                    '例：Are you a student? Is he happy?'
                ]
            },
            {
                title: '2. 助动词疑问句',
                content: [
                    'Do/Does/Did + 主语 + 动词原形?',
                    'Do you like...? Does she work...? Did they go...?',
                    '注意：主语后的动词用原形'
                ]
            },
            {
                title: '3. 情态动词疑问句',
                content: [
                    '情态动词 + 主语 + 动词原形?',
                    'Can you...? Should I...? Will they...?',
                    '情态动词直接提前'
                ]
            },
            {
                title: '4. 完成时疑问句',
                content: [
                    'Have/Has + 主语 + 过去分词?',
                    'Have you finished? Has she arrived?'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'Be 动词疑问句',
                sentences: [
                    { en: 'Are you ready?', zh: '你准备好了吗？' },
                    { en: 'Is she your sister?', zh: '她是你妹妹吗？' },
                    { en: 'Were they at home yesterday?', zh: '他们昨天在家吗？' },
                    { en: 'Am I late?', zh: '我迟到了吗？' }
                ]
            },
            {
                situation: 'Do/Does/Did 疑问句',
                sentences: [
                    { en: 'Do you like coffee?', zh: '你喜欢咖啡吗？' },
                    { en: 'Does he work here?', zh: '他在这工作吗？' },
                    { en: 'Did they arrive on time?', zh: '他们准时到达了吗？' },
                    { en: 'Do we need tickets?', zh: '我们需要票吗？' }
                ]
            },
            {
                situation: '情态动词疑问句',
                sentences: [
                    { en: 'Can you swim?', zh: '你会游泳吗？' },
                    { en: 'Should I call her?', zh: '我应该给她打电话吗？' },
                    { en: 'Will you come tomorrow?', zh: '你明天会来吗？' },
                    { en: 'Must I finish today?', zh: '我必须今天完成吗？' }
                ]
            },
            {
                situation: '完成时疑问句',
                sentences: [
                    { en: 'Have you seen this movie?', zh: '你看过这部电影吗？' },
                    { en: 'Has she finished her homework?', zh: '她完成作业了吗？' },
                    { en: 'Have they left yet?', zh: '他们已经离开了吗？' }
                ]
            }
        ],
        
        responsePatterns: {
            title: '回答方式',
            patterns: [
                { question: 'Are you...?', yesAnswer: 'Yes, I am.', noAnswer: 'No, I\'m not.' },
                { question: 'Is he...?', yesAnswer: 'Yes, he is.', noAnswer: 'No, he isn\'t.' },
                { question: 'Do you...?', yesAnswer: 'Yes, I do.', noAnswer: 'No, I don\'t.' },
                { question: 'Does she...?', yesAnswer: 'Yes, she does.', noAnswer: 'No, she doesn\'t.' },
                { question: 'Did they...?', yesAnswer: 'Yes, they did.', noAnswer: 'No, they didn\'t.' },
                { question: 'Can you...?', yesAnswer: 'Yes, I can.', noAnswer: 'No, I can\'t.' },
                { question: 'Have you...?', yesAnswer: 'Yes, I have.', noAnswer: 'No, I haven\'t.' }
            ]
        },
        
        commonMistakes: [
            {
                wrong: 'Do you are a student?',
                correct: 'Are you a student?',
                explanation: 'be 动词不需要助动词 do'
            },
            {
                wrong: 'Does he goes to school?',
                correct: 'Does he go to school?',
                explanation: '助动词后用动词原形'
            },
            {
                wrong: 'Can you to swim?',
                correct: 'Can you swim?',
                explanation: '情态动词后直接加动词原形，不加 to'
            },
            {
                wrong: 'Did you went there?',
                correct: 'Did you go there?',
                explanation: 'Did 后用动词原形，不用过去式'
            }
        ],
        
        tips: [
            '💡 be 动词直接提前，不需要 do',
            '💡 助动词后的动词一定用原形',
            '💡 情态动词疑问句最简单，直接提前即可',
            '💡 回答时注意用相同的助动词'
        ]
    },
    
    'wh-questions': {
        title: 'Wh- Questions (特殊疑问句)',
        level: 'Elementary',
        category: '疑问句',
        
        overview: '特殊疑问句以疑问词（Wh- words）开头，用于询问具体信息。',
        
        rules: [
            {
                title: '1. 基本疑问词',
                content: [
                    'What - 什么（问事物）',
                    'Who - 谁（问人）',
                    'Where - 哪里（问地点）',
                    'When - 何时（问时间）',
                    'Why - 为什么（问原因）',
                    'How - 如何（问方式）',
                    'Which - 哪个（问选择）',
                    'Whose - 谁的（问所属）'
                ]
            },
            {
                title: '2. 基本结构',
                content: [
                    'Wh- 词 + be 动词 + 主语?',
                    'Wh- 词 + 助动词 + 主语 + 动词原形?',
                    'Wh- 词 + 情态动词 + 主语 + 动词原形?'
                ]
            },
            {
                title: '3. How 的扩展用法',
                content: [
                    'How many + 可数名词复数（多少）',
                    'How much + 不可数名词（多少）',
                    'How old（多大年龄）',
                    'How long（多长/多久）',
                    'How often（多久一次）',
                    'How far（多远）',
                    'How tall（多高）'
                ]
            }
        ],
        
        examples: [
            {
                situation: '基本疑问词用法',
                sentences: [
                    { en: 'What is your name?', zh: '你叫什么名字？' },
                    { en: 'Who is that man?', zh: '那个男人是谁？' },
                    { en: 'Where do you live?', zh: '你住在哪里？' },
                    { en: 'When did you arrive?', zh: '你什么时候到的？' },
                    { en: 'Why are you sad?', zh: '你为什么难过？' },
                    { en: 'How do you go to work?', zh: '你怎么去上班？' },
                    { en: 'Which book do you want?', zh: '你想要哪本书？' },
                    { en: 'Whose pen is this?', zh: '这是谁的笔？' }
                ]
            },
            {
                situation: 'How 的扩展用法',
                sentences: [
                    { en: 'How many students are there?', zh: '有多少学生？' },
                    { en: 'How much does it cost?', zh: '这多少钱？' },
                    { en: 'How old are you?', zh: '你多大了？' },
                    { en: 'How long have you lived here?', zh: '你在这住多久了？' },
                    { en: 'How often do you exercise?', zh: '你多久锻炼一次？' },
                    { en: 'How far is it from here?', zh: '离这里多远？' },
                    { en: 'How tall is he?', zh: '他多高？' }
                ]
            },
            {
                situation: '询问职业和身份',
                sentences: [
                    { en: 'What do you do? / What\'s your job?', zh: '你做什么工作？' },
                    { en: 'What does your father do?', zh: '你爸爸做什么工作？' },
                    { en: 'Who is he?', zh: '他是谁？' }
                ]
            },
            {
                situation: '询问时间和频率',
                sentences: [
                    { en: 'When is your birthday?', zh: '你的生日是什么时候？' },
                    { en: 'What time do you get up?', zh: '你几点起床？' },
                    { en: 'How often do you visit your parents?', zh: '你多久看望父母一次？' }
                ]
            }
        ],
        
        whyBecause: {
            title: 'Why 和 Because 的配对',
            examples: [
                { 
                    question: 'Why are you learning English?', 
                    answer: 'Because I need it for work.',
                    zh_q: '你为什么学英语？',
                    zh_a: '因为工作需要。'
                },
                { 
                    question: 'Why didn\'t you come?', 
                    answer: 'Because I was sick.',
                    zh_q: '你为什么没来？',
                    zh_a: '因为我生病了。'
                }
            ]
        },
        
        commonMistakes: [
            {
                wrong: 'What you are doing?',
                correct: 'What are you doing?',
                explanation: '疑问词后要用疑问句语序'
            },
            {
                wrong: 'Where do you come from?',
                correct: 'Where are you from? / Where do you come from?',
                explanation: '两种说法都对，但 Where are you from? 更常用'
            },
            {
                wrong: 'How much students are there?',
                correct: 'How many students are there?',
                explanation: '可数名词用 how many，不可数名词用 how much'
            },
            {
                wrong: 'Why you are late?',
                correct: 'Why are you late?',
                explanation: '疑问词后用疑问句语序'
            }
        ],
        
        tips: [
            '💡 记住每个疑问词的具体用途',
            '💡 疑问词后要用疑问句语序（倒装）',
            '💡 How many + 可数，How much + 不可数',
            '💡 Why 的回答常用 Because',
            '💡 注意 What 和 Which 的区别：What 选择范围大，Which 选择范围小'
        ]
    },
    
    'zero-article': {
        title: 'Zero Article (零冠词)',
        level: 'Elementary',
        category: '冠词',
        
        overview: '零冠词指的是名词前不使用任何冠词（a/an/the）的情况。',
        
        rules: [
            {
                title: '1. 不用冠词的情况',
                content: [
                    '复数名词表示泛指：Dogs are loyal. (狗是忠诚的)',
                    '不可数名词表示泛指：Water is important. (水很重要)',
                    '专有名词：China, Tom, Christmas',
                    '三餐：have breakfast/lunch/dinner',
                    '球类运动：play football/basketball',
                    '学科：study English/math',
                    '某些固定搭配：by bus, at home, go to school'
                ]
            },
            {
                title: '2. 地点名词的零冠词',
                content: [
                    'go to school/church/bed/work',
                    'at home/school/work',
                    'in hospital/prison/bed'
                ]
            },
            {
                title: '3. 时间表达的零冠词',
                content: [
                    '星期：on Monday',
                    '月份：in January',
                    '季节：in summer',
                    '年份：in 2023',
                    'last/next/this + 时间：last week, next year'
                ]
            }
        ],
        
        examples: [
            {
                situation: '泛指复数名词和不可数名词',
                sentences: [
                    { en: 'Books are expensive. (泛指所有书)', zh: '书很贵。' },
                    { en: 'Cats are cute animals. (泛指猫这种动物)', zh: '猫是可爱的动物。' },
                    { en: 'Water is essential for life. (泛指水)', zh: '水对生命至关重要。' },
                    { en: 'Love makes people happy. (抽象名词)', zh: '爱让人快乐。' }
                ]
            },
            {
                situation: '三餐和运动',
                sentences: [
                    { en: 'I have breakfast at 7. (不加冠词)', zh: '我7点吃早餐。' },
                    { en: 'We had lunch together. (不加冠词)', zh: '我们一起吃了午饭。' },
                    { en: 'He plays football every day. (球类不加冠词)', zh: '他每天踢足球。' },
                    { en: 'She plays the piano well. (乐器加 the)', zh: '她钢琴弹得好。' }
                ]
            },
            {
                situation: '地点和固定搭配',
                sentences: [
                    { en: 'I go to school by bus. (交通方式)', zh: '我坐公交车去学校。' },
                    { en: 'He is at work. (工作中)', zh: '他在上班。' },
                    { en: 'She goes to bed early. (上床睡觉)', zh: '她早睡。' },
                    { en: 'They are in hospital. (住院)', zh: '他们在住院。' }
                ]
            },
            {
                situation: '专有名词',
                sentences: [
                    { en: 'I live in China. (国家名)', zh: '我住在中国。' },
                    { en: 'Tom is my friend. (人名)', zh: '汤姆是我朋友。' },
                    { en: 'Christmas is in December. (节日)', zh: '圣诞节在12月。' }
                ]
            }
        ],
        
        contrast: {
            title: '加冠词 vs 不加冠词的区别',
            pairs: [
                { 
                    withArticle: 'go to the school (去学校，不一定是去上学)',
                    withoutArticle: 'go to school (去上学)',
                    note: '有 the 强调地点，无 the 强调目的'
                },
                { 
                    withArticle: 'in the hospital (在医院里，可能探望)',
                    withoutArticle: 'in hospital (住院治疗)',
                    note: '有 the 表示在医院这个地方，无 the 表示状态'
                },
                { 
                    withArticle: 'I had a nice breakfast. (加形容词时可用 a)',
                    withoutArticle: 'I had breakfast. (三餐不加冠词)',
                    note: '有形容词修饰三餐时可加 a/an'
                }
            ]
        },
        
        commonMistakes: [
            {
                wrong: 'I play the football.',
                correct: 'I play football.',
                explanation: '球类运动前不加冠词'
            },
            {
                wrong: 'I had the breakfast at 7.',
                correct: 'I had breakfast at 7.',
                explanation: '三餐前不加冠词'
            },
            {
                wrong: 'I go to the school every day.',
                correct: 'I go to school every day.',
                explanation: '表示上学时不加 the'
            },
            {
                wrong: 'I study the English.',
                correct: 'I study English.',
                explanation: '学科名称不加冠词'
            }
        ],
        
        tips: [
            '💡 球类运动不加冠词，乐器要加 the',
            '💡 三餐不加冠词，但有形容词修饰可加 a/an',
            '💡 go to school (上学) vs go to the school (去学校)',
            '💡 by + 交通工具不加冠词：by bus, by car',
            '💡 专有名词一般不加冠词'
        ]
    },
    
    'countable-uncountable': {
        title: 'Countable & Uncountable Nouns (可数与不可数名词)',
        level: 'Elementary',
        category: '名词',
        
        overview: '可数名词有单复数形式，可以用数字计数；不可数名词没有复数形式，不能直接用数字计数。',
        
        rules: [
            {
                title: '1. 可数名词',
                content: [
                    '有单数和复数形式',
                    '单数前要加 a/an 或 the',
                    '可以用数字计数：one book, two books',
                    '复数规则：加 -s, -es, -ies, 不规则变化'
                ]
            },
            {
                title: '2. 不可数名词',
                content: [
                    '没有复数形式',
                    '前面不能加 a/an',
                    '不能用数字直接计数',
                    '常见类别：液体(water)、材料(wood)、抽象概念(love)、集合名词(furniture)'
                ]
            },
            {
                title: '3. 不可数名词的计量',
                content: [
                    '用容器/单位：a glass of water, a piece of cake',
                    '用 some/any：some water, any milk',
                    '用 much/little：much money, little time'
                ]
            },
            {
                title: '4. 既可数又不可数的名词',
                content: [
                    'chicken (可数：鸡 / 不可数：鸡肉)',
                    'paper (可数：报纸/文件 / 不可数：纸)',
                    'glass (可数：玻璃杯 / 不可数：玻璃)',
                    'room (可数：房间 / 不可数：空间)',
                    'time (可数：次数 / 不可数：时间)'
                ]
            }
        ],
        
        examples: [
            {
                situation: '可数名词的用法',
                sentences: [
                    { en: 'I have a book. (单数加 a/an)', zh: '我有一本书。' },
                    { en: 'I have three books. (复数)', zh: '我有三本书。' },
                    { en: 'There are many students here. (many + 可数复数)', zh: '这里有很多学生。' },
                    { en: 'How many apples do you want? (how many + 可数)', zh: '你想要几个苹果？' }
                ]
            },
            {
                situation: '不可数名词的用法',
                sentences: [
                    { en: 'I need some water. (不能说 a water)', zh: '我需要一些水。' },
                    { en: 'She has much money. (much + 不可数)', zh: '她有很多钱。' },
                    { en: 'There is little milk left. (little + 不可数)', zh: '剩下的牛奶不多了。' },
                    { en: 'How much sugar do you need? (how much + 不可数)', zh: '你需要多少糖？' }
                ]
            },
            {
                situation: '不可数名词的计量',
                sentences: [
                    { en: 'a glass of water (一杯水)', zh: '一杯水' },
                    { en: 'two pieces of bread (两片面包)', zh: '两片面包' },
                    { en: 'a cup of coffee (一杯咖啡)', zh: '一杯咖啡' },
                    { en: 'three bottles of milk (三瓶牛奶)', zh: '三瓶牛奶' },
                    { en: 'a piece of advice (一条建议)', zh: '一条建议' }
                ]
            },
            {
                situation: '既可数又不可数',
                sentences: [
                    { en: 'I saw a chicken. (一只鸡 - 可数)', zh: '我看到一只鸡。' },
                    { en: 'I ate some chicken. (鸡肉 - 不可数)', zh: '我吃了一些鸡肉。' },
                    { en: 'I need a paper. (一份报纸 - 可数)', zh: '我需要一份报纸。' },
                    { en: 'I need some paper. (纸 - 不可数)', zh: '我需要一些纸。' }
                ]
            }
        ],
        
        commonUncountable: {
            title: '常见不可数名词',
            categories: [
                { 
                    type: '液体', 
                    words: 'water, milk, coffee, tea, juice, oil, blood' 
                },
                { 
                    type: '食物', 
                    words: 'bread, rice, meat, cheese, butter, sugar, salt' 
                },
                { 
                    type: '材料', 
                    words: 'wood, paper, glass, plastic, metal, gold, silver' 
                },
                { 
                    type: '抽象概念', 
                    words: 'love, happiness, information, advice, knowledge, music' 
                },
                { 
                    type: '自然现象', 
                    words: 'weather, rain, snow, air, smoke, fire' 
                },
                { 
                    type: '其他', 
                    words: 'money, furniture, luggage, equipment, homework' 
                }
            ]
        },
        
        commonMistakes: [
            {
                wrong: 'I need some informations.',
                correct: 'I need some information.',
                explanation: 'information 是不可数名词'
            },
            {
                wrong: 'She gave me many advices.',
                correct: 'She gave me much advice. / some advice / pieces of advice.',
                explanation: 'advice 是不可数名词'
            },
            {
                wrong: 'I bought two breads.',
                correct: 'I bought two loaves of bread. / some bread.',
                explanation: 'bread 是不可数名词，要用 loaves 计量'
            },
            {
                wrong: 'How many money do you have?',
                correct: 'How much money do you have?',
                explanation: 'money 是不可数名词，用 how much'
            }
        ],
        
        tips: [
            '💡 可数名词用 many/few，不可数名词用 much/little',
            '💡 可数名词用 how many，不可数名词用 how much',
            '💡 不可数名词要计量，用 a piece of / a glass of 等',
            '💡 记住常见不可数名词：information, advice, furniture, luggage',
            '💡 有些名词既可数又不可数，意思不同'
        ]
    },
    
    'reflexive-pronouns': {
        title: 'Reflexive Pronouns (反身代词)',
        level: 'Elementary',
        category: '代词',
        
        overview: '反身代词表示动作反射到主语自身，中文意思是"自己"。',
        
        rules: [
            {
                title: '1. 反身代词的形式',
                content: [
                    '单数：myself, yourself, himself, herself, itself',
                    '复数：ourselves, yourselves, themselves',
                    '构成规律：-self (单数) / -selves (复数)'
                ]
            },
            {
                title: '2. 反身代词的用法',
                content: [
                    '作宾语：强调动作反射到主语（I hurt myself.）',
                    '作表语：表示"本人"（She is not herself today.）',
                    '作同位语：强调主语（I myself did it.）',
                    '固定搭配：by oneself, enjoy oneself, help oneself'
                ]
            },
            {
                title: '3. 常见固定搭配',
                content: [
                    'enjoy oneself = have a good time (玩得开心)',
                    'help yourself = 请自便',
                    'by oneself = alone (独自)',
                    'teach oneself = 自学',
                    'look after oneself = 照顾自己',
                    'behave oneself = 举止得体'
                ]
            }
        ],
        
        pronounTable: {
            title: '反身代词对照表',
            rows: [
                { subject: 'I', reflexive: 'myself', example: 'I hurt myself.' },
                { subject: 'you (单数)', reflexive: 'yourself', example: 'You enjoyed yourself.' },
                { subject: 'he', reflexive: 'himself', example: 'He cut himself.' },
                { subject: 'she', reflexive: 'herself', example: 'She taught herself.' },
                { subject: 'it', reflexive: 'itself', example: 'The cat washed itself.' },
                { subject: 'we', reflexive: 'ourselves', example: 'We enjoyed ourselves.' },
                { subject: 'you (复数)', reflexive: 'yourselves', example: 'You should help yourselves.' },
                { subject: 'they', reflexive: 'themselves', example: 'They hurt themselves.' }
            ]
        },
        
        examples: [
            {
                situation: '作宾语 - 强调自己',
                sentences: [
                    { en: 'I hurt myself while cooking. (我伤到了自己)', zh: '我做饭时伤到自己了。' },
                    { en: 'She looked at herself in the mirror. (她看着镜中的自己)', zh: '她看着镜子里的自己。' },
                    { en: 'They enjoyed themselves at the party. (他们玩得很开心)', zh: '他们在派对上玩得很开心。' },
                    { en: 'Be careful! Don\'t burn yourself! (别烫到自己)', zh: '小心！别烫到自己！' }
                ]
            },
            {
                situation: '常见固定搭配',
                sentences: [
                    { en: 'I taught myself English. (我自学英语)', zh: '我自学了英语。' },
                    { en: 'Help yourself to some cake. (请自便吃蛋糕)', zh: '请随便吃些蛋糕。' },
                    { en: 'I live by myself. (我独自生活)', zh: '我一个人住。' },
                    { en: 'Make yourself at home. (别拘束)', zh: '请随便，别拘束。' },
                    { en: 'She can take care of herself. (她能照顾自己)', zh: '她能照顾好自己。' }
                ]
            },
            {
                situation: '作同位语 - 强调',
                sentences: [
                    { en: 'I myself saw it. / I saw it myself. (我亲自看到的)', zh: '我亲眼看到的。' },
                    { en: 'The president himself came. (总统本人来了)', zh: '总统本人来了。' },
                    { en: 'You yourself told me. (是你自己告诉我的)', zh: '是你自己告诉我的。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'I hurt meself.',
                correct: 'I hurt myself.',
                explanation: '反身代词是 myself，不是 meself'
            },
            {
                wrong: 'They enjoyed theirselves.',
                correct: 'They enjoyed themselves.',
                explanation: '是 themselves，不是 theirselves'
            },
            {
                wrong: 'He washed hisself.',
                correct: 'He washed himself.',
                explanation: '是 himself，不是 hisself'
            },
            {
                wrong: 'I did it by my own.',
                correct: 'I did it by myself. / on my own.',
                explanation: 'by oneself 或 on one\'s own，不混用'
            }
        ],
        
        tips: [
            '💡 单数用 -self，复数用 -selves',
            '💡 myself, yourself, himself, herself (注意拼写)',
            '💡 by oneself = 独自，alone 的意思',
            '💡 enjoy oneself = have a good time',
            '💡 Help yourself! 是"请自便"的意思'
        ]
    },
    
    'this-that-these-those': {
        title: 'This/That/These/Those (指示代词)',
        level: 'Elementary',
        category: '代词',
        
        overview: '指示代词用于指明特定的人或物，有单复数和远近之分。',
        
        rules: [
            {
                title: '1. 基本区别',
                content: [
                    'This (单数，近) - 这个',
                    'That (单数，远) - 那个',
                    'These (复数，近) - 这些',
                    'Those (复数，远) - 那些'
                ]
            },
            {
                title: '2. 用法规则',
                content: [
                    '作主语：This is my book. That is yours.',
                    '作定语：修饰名词 (this book, those people)',
                    '指代上文：避免重复 (I like this. That sounds good.)',
                    '打电话：介绍自己用 this，询问对方用 that'
                ]
            },
            {
                title: '3. 时间表达',
                content: [
                    'this morning/afternoon/evening (今天早上/下午/晚上)',
                    'this week/month/year (这周/这个月/今年)',
                    'these days (最近)',
                    'that day/time (那天/那时候)',
                    'those days (那些日子)'
                ]
            }
        ],
        
        distanceTable: {
            title: '远近距离对照',
            comparison: [
                { near: 'this book (这本书 - 近)', far: 'that book (那本书 - 远)' },
                { near: 'these pens (这些笔 - 近)', far: 'those pens (那些笔 - 远)' },
                { near: 'This is mine. (这是我的)', far: 'That is yours. (那是你的)' },
                { near: 'these people here (这边的人)', far: 'those people there (那边的人)' }
            ]
        },
        
        examples: [
            {
                situation: '指物 - 远近区别',
                sentences: [
                    { en: 'This is my pen. (手里拿着)', zh: '这是我的笔。' },
                    { en: 'That is her bag. (指远处)', zh: '那是她的包。' },
                    { en: 'These are my books. (近处复数)', zh: '这些是我的书。' },
                    { en: 'Those are his shoes. (远处复数)', zh: '那些是他的鞋。' }
                ]
            },
            {
                situation: '指人',
                sentences: [
                    { en: 'This is my friend, Tom. (介绍人)', zh: '这是我的朋友汤姆。' },
                    { en: 'Who is that man? (远处的人)', zh: '那个男人是谁？' },
                    { en: 'These are my classmates. (近处复数)', zh: '这些是我的同学。' },
                    { en: 'Those people are tourists. (远处一群人)', zh: '那些人是游客。' }
                ]
            },
            {
                situation: '打电话用语',
                sentences: [
                    { en: 'Hello, this is Tom speaking. (介绍自己)', zh: '你好，我是汤姆。' },
                    { en: 'Is that Mary? (询问对方)', zh: '你是玛丽吗？' },
                    { en: 'Who is that? (询问对方是谁)', zh: '你是谁？' }
                ]
            },
            {
                situation: '时间表达',
                sentences: [
                    { en: 'I\'m busy this week. (这周)', zh: '我这周很忙。' },
                    { en: 'The weather is nice these days. (最近)', zh: '最近天气不错。' },
                    { en: 'I was happy that day. (那天)', zh: '我那天很开心。' },
                    { en: 'I miss those days. (过去的日子)', zh: '我怀念那些日子。' }
                ]
            },
            {
                situation: '避免重复',
                sentences: [
                    { en: 'I like this. (指代前面提到的事物)', zh: '我喜欢这个。' },
                    { en: 'That sounds good. (指代前面说的话)', zh: '那听起来不错。' },
                    { en: 'These are beautiful! (指代看到的东西)', zh: '这些真漂亮！' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'This are my books.',
                correct: 'These are my books.',
                explanation: '复数用 these/those，不用 this/that'
            },
            {
                wrong: 'That books are old.',
                correct: 'Those books are old.',
                explanation: 'books 是复数，用 those'
            },
            {
                wrong: 'These book is new.',
                correct: 'This book is new.',
                explanation: '单数用 this/that，复数用 these/those'
            },
            {
                wrong: 'Is this Mary? (打电话)',
                correct: 'Is that Mary?',
                explanation: '打电话问对方用 that，不用 this'
            }
        ],
        
        tips: [
            '💡 记住：this/these 近，that/those 远',
            '💡 单数 this/that，复数 these/those',
            '💡 打电话：介绍自己 this，询问对方 that',
            '💡 these days = 最近，in those days = 在那些日子',
            '💡 注意主谓一致：This is... / These are...'
        ]
    },
    
    'conjunctions-and-but-or': {
        title: 'And/But/Or (并列连词)',
        level: 'Elementary',
        category: '连词',
        
        overview: 'And, But, Or 是最基本的并列连词，用于连接单词、短语或句子。',
        
        rules: [
            {
                title: '1. And - 和、并且',
                content: [
                    '表示并列关系，连接相同或相似的内容',
                    '连接两个肯定句',
                    '例：I like tea and coffee. (我喜欢茶和咖啡)',
                    '例：She is smart and beautiful. (她聪明又漂亮)'
                ]
            },
            {
                title: '2. But - 但是、然而',
                content: [
                    '表示转折关系，前后意思相反或对比',
                    '例：It\'s hot but I feel cold. (天很热但我觉得冷)',
                    '例：He is rich but unhappy. (他有钱但不快乐)'
                ]
            },
            {
                title: '3. Or - 或者、否则',
                content: [
                    '表示选择关系：A or B (A 或 B)',
                    '表示否则：...or... (否则)',
                    '例：Tea or coffee? (茶还是咖啡？)',
                    '例：Hurry up or you\'ll be late. (快点，否则你会迟到)'
                ]
            },
            {
                title: '4. 连接多个项目',
                content: [
                    '2个项目：A and B',
                    '3个及以上：A, B, and C (最后一个前加 and)',
                    '例：I like apples, bananas, and oranges.'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'And - 并列',
                sentences: [
                    { en: 'I have a pen and a pencil. (连接名词)', zh: '我有一支笔和一支铅笔。' },
                    { en: 'She is young and pretty. (连接形容词)', zh: '她年轻漂亮。' },
                    { en: 'He works hard and plays hard. (连接动词短语)', zh: '他工作努力，玩得也尽兴。' },
                    { en: 'I woke up and went to school. (连接句子)', zh: '我起床后去了学校。' }
                ]
            },
            {
                situation: 'But - 转折',
                sentences: [
                    { en: 'I\'m tired but happy. (对比)', zh: '我累但开心。' },
                    { en: 'It\'s expensive but worth it. (转折)', zh: '贵是贵但值得。' },
                    { en: 'She tried but failed. (意外结果)', zh: '她尝试了但失败了。' },
                    { en: 'He is smart but lazy. (对比)', zh: '他聪明但懒。' }
                ]
            },
            {
                situation: 'Or - 选择',
                sentences: [
                    { en: 'Tea or coffee? (选择问句)', zh: '茶还是咖啡？' },
                    { en: 'Is he Chinese or Japanese? (选择)', zh: '他是中国人还是日本人？' },
                    { en: 'You can stay or leave. (两种选择)', zh: '你可以留下或离开。' },
                    { en: 'Come with me or stay here. (选择)', zh: '跟我来或者待在这。' }
                ]
            },
            {
                situation: 'Or - 否则',
                sentences: [
                    { en: 'Hurry up or you\'ll miss the bus. (否则)', zh: '快点，否则你会错过公交车。' },
                    { en: 'Study hard or you\'ll fail. (否则)', zh: '努力学习，否则你会不及格。' },
                    { en: 'Be quiet or leave! (否则)', zh: '安静点，否则就出去！' }
                ]
            },
            {
                situation: '连接多个项目',
                sentences: [
                    { en: 'I like apples, oranges, and bananas. (3个)', zh: '我喜欢苹果、橙子和香蕉。' },
                    { en: 'He is tall, strong, and handsome. (3个形容词)', zh: '他又高又壮又帅。' },
                    { en: 'She can sing, dance, and act. (3个动词)', zh: '她会唱歌、跳舞和表演。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'I like tea, coffee, or juice. (误用 or)',
                correct: 'I like tea, coffee, and juice.',
                explanation: '列举喜欢的东西用 and，不用 or'
            },
            {
                wrong: 'It\'s hot and I feel cold.',
                correct: 'It\'s hot but I feel cold.',
                explanation: '前后转折用 but，不用 and'
            },
            {
                wrong: 'He is smart and lazy. (误用 and)',
                correct: 'He is smart but lazy.',
                explanation: '聪明和懒形成对比，用 but'
            }
        ],
        
        tips: [
            '💡 And = 和（并列），But = 但是（转折），Or = 或（选择/否则）',
            '💡 列举多个用：A, B, and C',
            '💡 or 在选择问句中：Tea or coffee?',
            '💡 or 表否则：...or you\'ll... (否则你会...)',
            '💡 注意：前后意思相反用 but，不用 and'
        ]
    },
    
    'because-so': {
        title: 'Because/So (因果连词)',
        level: 'Elementary',
        category: '连词',
        
        overview: 'Because 表示原因，So 表示结果。注意：两者不能同时使用。',
        
        rules: [
            {
                title: '1. Because - 因为',
                content: [
                    '引导原因，回答 Why 问句',
                    '位置：可在句首或句中',
                    '句首：Because I was sick, I stayed home.',
                    '句中：I stayed home because I was sick.'
                ]
            },
            {
                title: '2. So - 所以、因此',
                content: [
                    '引导结果，连接两个句子',
                    '只能放在句中，不能句首',
                    '例：I was sick, so I stayed home.'
                ]
            },
            {
                title: '3. 重要规则',
                content: [
                    '❌ 不能同时用 because 和 so',
                    '✅ Because..., 主句.',
                    '✅ 主句 because...',
                    '✅ ..., so...',
                    '❌ Because..., so... (错误！)'
                ]
            },
            {
                title: '4. Because of vs Because',
                content: [
                    'because + 句子 (主语+动词)',
                    'because of + 名词/名词短语',
                    '例：because I was sick (句子)',
                    '例：because of the rain (名词短语)'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'Because 的用法',
                sentences: [
                    { en: 'I stayed home because I was sick. (原因在后)', zh: '我待在家因为我生病了。' },
                    { en: 'Because it was raining, I took a taxi. (原因在前)', zh: '因为下雨，我打了出租车。' },
                    { en: 'She is happy because she passed the exam. (原因)', zh: '她很开心因为她考试通过了。' },
                    { en: 'Why are you late? - Because I missed the bus. (回答 why)', zh: '你为什么迟到？- 因为我错过了公交车。' }
                ]
            },
            {
                situation: 'So 的用法',
                sentences: [
                    { en: 'I was sick, so I stayed home. (结果)', zh: '我生病了，所以待在家。' },
                    { en: 'It was raining, so I took a taxi. (结果)', zh: '在下雨，所以我打了出租车。' },
                    { en: 'She studied hard, so she passed. (结果)', zh: '她努力学习，所以通过了。' },
                    { en: 'I was tired, so I went to bed early. (结果)', zh: '我累了，所以早睡了。' }
                ]
            },
            {
                situation: 'Because of 的用法',
                sentences: [
                    { en: 'I stayed home because of the rain. (because of + 名词)', zh: '我因为下雨待在家。' },
                    { en: 'Because of the traffic, I was late. (because of + 名词)', zh: '因为交通堵塞，我迟到了。' },
                    { en: 'She is famous because of her talent. (because of + 名词)', zh: '她因为才华而出名。' }
                ]
            },
            {
                situation: '对比：Because vs So',
                sentences: [
                    { en: 'I was tired because I worked too much. (强调原因)', zh: '我累了因为我工作太多。' },
                    { en: 'I worked too much, so I was tired. (强调结果)', zh: '我工作太多，所以我累了。' }
                ]
            }
        ],
        
        structure: {
            title: '句子结构对比',
            patterns: [
                { 
                    pattern: 'Because + 原因, 结果.',
                    example: 'Because I was sick, I stayed home.',
                    note: 'because 可以放句首，后面加逗号'
                },
                { 
                    pattern: '结果 because + 原因.',
                    example: 'I stayed home because I was sick.',
                    note: 'because 在句中，前面不需要逗号'
                },
                { 
                    pattern: '原因, so + 结果.',
                    example: 'I was sick, so I stayed home.',
                    note: 'so 只能放句中，前面加逗号'
                },
                { 
                    pattern: 'because of + 名词',
                    example: 'I stayed home because of the rain.',
                    note: 'because of 后接名词，不接句子'
                }
            ]
        },
        
        commonMistakes: [
            {
                wrong: 'Because I was sick, so I stayed home.',
                correct: 'Because I was sick, I stayed home. / I was sick, so I stayed home.',
                explanation: 'because 和 so 不能同时使用'
            },
            {
                wrong: 'So I was sick, I stayed home.',
                correct: 'I was sick, so I stayed home.',
                explanation: 'so 不能放句首'
            },
            {
                wrong: 'I stayed home because of I was sick.',
                correct: 'I stayed home because I was sick. / because of my illness.',
                explanation: 'because of 后面接名词，不接句子'
            },
            {
                wrong: 'Because the rain, I stayed home.',
                correct: 'Because of the rain, I stayed home. / Because it was raining, I stayed home.',
                explanation: 'because 后接句子，because of 后接名词'
            }
        ],
        
        tips: [
            '💡 Why 的回答用 Because，不用 So',
            '💡 Because 和 So 不能同时使用！',
            '💡 Because + 句子，Because of + 名词',
            '💡 So 不能放句首',
            '💡 记住：原因用 because，结果用 so'
        ]
    },
    
    'although-though': {
        title: 'Although/Though (让步连词)',
        level: 'Intermediate',
        category: '连词',
        
        overview: 'Although 和 Though 表示"虽然、尽管"，引导让步状语从句，强调对比或出乎意料的情况。',
        
        rules: [
            {
                title: '1. Although/Though 的用法',
                content: [
                    '两者意思相同，可互换',
                    'Although 更正式，Though 更口语化',
                    '位置：可放句首或句中',
                    '例：Although it was cold, we went out.',
                    '例：We went out although it was cold.'
                ]
            },
            {
                title: '2. 重要规则',
                content: [
                    '❌ 不能与 but 连用',
                    '✅ Although..., 主句. (正确)',
                    '✅ 主句 although... (正确)',
                    '❌ Although..., but... (错误)',
                    'but 要么用 but 代替 although，要么单独使用'
                ]
            },
            {
                title: '3. Even though',
                content: [
                    'even though = 更强调，"即使、尽管"',
                    '比 although/though 语气更强',
                    '例：Even though he is rich, he is not happy.',
                    '(即使他很有钱，他也不快乐)'
                ]
            },
            {
                title: '4. Though 作副词',
                content: [
                    'though 可放句尾作副词，意思是"不过、然而"',
                    '相当于 however',
                    '例：It\'s hard. I like it, though. (不过我喜欢)'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'Although/Though 引导从句',
                sentences: [
                    { en: 'Although I was tired, I kept working. (虽然...但是...)', zh: '虽然我累了，但我继续工作。' },
                    { en: 'Though it was expensive, I bought it. (尽管...)', zh: '尽管贵，我还是买了。' },
                    { en: 'Although she is young, she is very mature. (虽然...)', zh: '虽然她年轻，但她很成熟。' },
                    { en: 'He came, though he was sick. (尽管...)', zh: '尽管他生病了，他还是来了。' }
                ]
            },
            {
                situation: 'Even though 强调',
                sentences: [
                    { en: 'Even though he studied hard, he failed. (即使...)', zh: '即使他努力学习了，他还是没通过。' },
                    { en: 'I will go even though it rains. (即使...)', zh: '即使下雨我也会去。' },
                    { en: 'Even though I know it\'s wrong, I did it. (即使...)', zh: '即使我知道这是错的，我还是做了。' }
                ]
            },
            {
                situation: 'Though 作副词（句尾）',
                sentences: [
                    { en: 'It\'s difficult. I\'ll try, though. (不过...)', zh: '很难。不过我会试试。' },
                    { en: 'He is busy. He will help you, though. (不过...)', zh: '他很忙。不过他会帮你。' },
                    { en: 'I don\'t like it. It\'s useful, though. (不过...)', zh: '我不喜欢它。不过它有用。' }
                ]
            },
            {
                situation: '对比转折',
                sentences: [
                    { en: 'Although he is rich, he is not happy. (虽富但不快乐)', zh: '虽然他有钱，但他不快乐。' },
                    { en: 'Though she is small, she is strong. (虽小但强壮)', zh: '虽然她个子小，但她很强壮。' },
                    { en: 'Although I like him, I won\'t marry him. (喜欢但不嫁)', zh: '虽然我喜欢他，但我不会嫁给他。' }
                ]
            }
        ],
        
        vsComparison: {
            title: 'Although vs But',
            comparison: [
                {
                    although: 'Although it was cold, we went out.',
                    but: 'It was cold, but we went out.',
                    note: 'although 连接从句，but 连接并列句'
                },
                {
                    although: 'Although I was tired, I continued.',
                    but: 'I was tired, but I continued.',
                    note: '意思相同，结构不同'
                }
            ],
            warning: '❌ 不能说：Although it was cold, but we went out. (错误)'
        },
        
        commonMistakes: [
            {
                wrong: 'Although he is rich, but he is not happy.',
                correct: 'Although he is rich, he is not happy. / He is rich, but he is not happy.',
                explanation: 'although 和 but 不能同时使用'
            },
            {
                wrong: 'Despite he is rich, he is unhappy.',
                correct: 'Although/Though he is rich, he is unhappy. / Despite being rich, he is unhappy.',
                explanation: 'despite 后接名词/动名词，不接句子'
            },
            {
                wrong: 'Though but it was hard, I did it.',
                correct: 'Though it was hard, I did it. / It was hard, but I did it.',
                explanation: 'though 和 but 不能同时使用'
            }
        ],
        
        tips: [
            '💡 Although 和 But 不能同时使用',
            '💡 Although = Though (可互换)，Though 更口语',
            '💡 Even though 语气更强，"即使"',
            '💡 Though 可放句尾，作副词"不过"',
            '💡 记住：although + 从句，despite + 名词'
        ]
    },
    
    'wish-clauses': {
        title: 'Wish Clauses (愿望从句)',
        level: 'Advanced',
        category: '从句',
        
        overview: 'Wish 从句用于表达与事实相反的愿望。',
        
        rules: [
            {
                title: '1. 对现在的愿望',
                content: [
                    'I wish + 过去时',
                    '表示与现在事实相反的愿望',
                    '例：I wish I were rich. (But I\'m not.)'
                ]
            },
            {
                title: '2. 对过去的愿望',
                content: [
                    'I wish + 过去完成时',
                    '表示对过去的遗憾',
                    '例：I wish I had studied harder. (But I didn\'t.)'
                ]
            },
            {
                title: '3. 对将来的愿望',
                content: [
                    'I wish + would + 动词原形',
                    '希望将来的改变',
                    '例：I wish it would stop raining.'
                ]
            }
        ],
        
        examples: [
            {
                situation: '对现在的愿望',
                sentences: [
                    { en: 'I wish I were taller. (But I\'m not.)', zh: '我希望我更高。（但我不高）' },
                    { en: 'I wish I had more time. (But I don\'t.)', zh: '我希望我有更多时间。（但我没有）' },
                    { en: 'She wishes she could fly. (But she can\'t.)', zh: '她希望她能飞。（但她不能）' }
                ]
            },
            {
                situation: '对过去的愿望',
                sentences: [
                    { en: 'I wish I had gone to the party. (But I didn\'t go.)', zh: '我希望我去了聚会。（但我没去）' },
                    { en: 'He wishes he had studied harder. (But he didn\'t.)', zh: '他希望他更努力学习。（但他没有）' }
                ]
            },
            {
                situation: '对将来的愿望',
                sentences: [
                    { en: 'I wish it would stop raining.', zh: '我希望雨能停。' },
                    { en: 'I wish you would come with me.', zh: '我希望你能和我一起去。' }
                ]
            }
        ],
        
        tips: [
            '💡 对现在：wish + 过去时',
            '💡 对过去：wish + 过去完成时',
            '💡 对将来：wish + would',
            '💡 表示与事实相反的愿望'
        ]
    },
    
    // ==================== 被动语态类（补充） ====================
    
    'passive-present': {
        title: 'Passive Voice - Present (被动语态：现在时)',
        level: 'Intermediate',
        category: '被动语态',
        
        overview: '被动语态用于强调动作的承受者，而不是执行者。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    'am/is/are + 过去分词',
                    '主语是动作的承受者',
                    '例：The book is read by many people.'
                ]
            },
            {
                title: '2. 使用场景',
                content: [
                    '不知道或不重要谁做的',
                    '强调动作本身或结果',
                    '正式、客观的表达'
                ]
            },
            {
                title: '3. by 的使用',
                content: [
                    '需要说明执行者时用 by',
                    '执行者不重要时可以省略',
                    '例：English is spoken (by people) all over the world.'
                ]
            }
        ],
        
        examples: [
            {
                situation: '日常用法',
                sentences: [
                    { en: 'English is spoken in many countries.', zh: '英语在许多国家被使用。' },
                    { en: 'The letter is written by John.', zh: '这封信是John写的。' },
                    { en: 'This room is cleaned every day.', zh: '这个房间每天都被打扫。' },
                    { en: 'Rice is grown in China.', zh: '中国种植水稻。' }
                ]
            },
            {
                situation: '主动 vs 被动',
                sentences: [
                    { en: 'Active: People speak English here.', zh: '主动：人们在这里说英语。' },
                    { en: 'Passive: English is spoken here.', zh: '被动：这里说英语。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'The book is read by everyone yesterday.',
                correct: 'The book was read by everyone yesterday.',
                explanation: '过去的事情要用过去时被动语态'
            }
        ],
        
        tips: [
            '💡 be + 过去分词 = 被动语态',
            '💡 强调动作承受者，不是执行者',
            '💡 by 后面接动作执行者',
            '💡 可以省略不重要的执行者'
        ]
    },
    
    'passive-past': {
        title: 'Passive Voice - Past (被动语态：过去时)',
        level: 'Intermediate',
        category: '被动语态',
        
        overview: '过去时被动语态，表示过去发生的被动动作。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    'was/were + 过去分词',
                    '表示过去被动的动作',
                    '例：The house was built in 1990.'
                ]
            },
            {
                title: '2. 单复数',
                content: [
                    '单数主语用 was',
                    '复数主语用 were',
                    '例：He was born... / They were invited...'
                ]
            }
        ],
        
        examples: [
            {
                situation: '常见用法',
                sentences: [
                    { en: 'The house was built in 1990.', zh: '这房子建于1990年。' },
                    { en: 'I was born in Beijing.', zh: '我出生在北京。' },
                    { en: 'The letters were sent yesterday.', zh: '信昨天寄出的。' },
                    { en: 'Shakespeare\'s plays were written 400 years ago.', zh: '莎士比亚的戏剧写于400年前。' }
                ]
            }
        ],
        
        tips: [
            '💡 was/were + 过去分词',
            '💡 单数 was，复数 were',
            '💡 表示过去的被动动作'
        ]
    },
    
    // ==================== 疑问句类（补充） ====================
    
    'question-words': {
        title: 'Question Words (疑问词)',
        level: 'Elementary',
        category: '疑问句',
        
        overview: '疑问词用于提出各种类型的问题。',
        
        rules: [
            {
                title: '1. 基本疑问词',
                content: [
                    'What - 什么（事物）',
                    'Who - 谁（人）',
                    'Where - 哪里（地点）',
                    'When - 什么时候（时间）',
                    'Why - 为什么（原因）',
                    'How - 如何（方式）'
                ]
            },
            {
                title: '2. How 的组合',
                content: [
                    'How old - 多大年纪',
                    'How long - 多长时间',
                    'How far - 多远距离',
                    'How much/many - 多少',
                    'How often - 多久一次'
                ]
            },
            {
                title: '3. 疑问词顺序',
                content: [
                    '疑问词 + be动词/助动词 + 主语 + ...?',
                    '例：What is your name?',
                    '例：Where do you live?'
                ]
            }
        ],
        
        examples: [
            {
                situation: '基本疑问词',
                sentences: [
                    { en: 'What is your name?', zh: '你叫什么名字？' },
                    { en: 'Who is that man?', zh: '那个人是谁？' },
                    { en: 'Where do you live?', zh: '你住在哪里？' },
                    { en: 'When does the movie start?', zh: '电影什么时候开始？' },
                    { en: 'Why are you late?', zh: '你为什么迟到？' },
                    { en: 'How do you go to school?', zh: '你怎么去学校？' }
                ]
            },
            {
                situation: 'How 组合',
                sentences: [
                    { en: 'How old are you?', zh: '你多大了？' },
                    { en: 'How long does it take?', zh: '需要多长时间？' },
                    { en: 'How far is it from here?', zh: '离这里多远？' },
                    { en: 'How much is it?', zh: '多少钱？' },
                    { en: 'How often do you exercise?', zh: '你多久锻炼一次？' }
                ]
            }
        ],
        
        tips: [
            '💡 What - 问事物',
            '💡 Who - 问人',
            '💡 Where - 问地点',
            '💡 When - 问时间',
            '💡 Why - 问原因',
            '💡 How - 问方式/程度'
        ]
    },
    
    'yes-no-questions': {
        title: 'Yes/No Questions (一般疑问句)',
        level: 'Elementary',
        category: '疑问句',
        
        overview: '一般疑问句用 Yes 或 No 来回答。',
        
        rules: [
            {
                title: '1. be 动词疑问句',
                content: [
                    'be 动词 + 主语 + ...?',
                    '例：Are you a student?',
                    '回答：Yes, I am. / No, I\'m not.'
                ]
            },
            {
                title: '2. do/does 疑问句',
                content: [
                    'Do/Does + 主语 + 动词原形...?',
                    '例：Do you like coffee?',
                    '回答：Yes, I do. / No, I don\'t.'
                ]
            },
            {
                title: '3. can/will 等疑问句',
                content: [
                    '情态动词 + 主语 + 动词原形...?',
                    '例：Can you swim?',
                    '回答：Yes, I can. / No, I can\'t.'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'be 动词',
                sentences: [
                    { en: 'Are you busy? - Yes, I am. / No, I\'m not.', zh: '你忙吗？- 是的。/不。' },
                    { en: 'Is she a teacher? - Yes, she is. / No, she isn\'t.', zh: '她是老师吗？' }
                ]
            },
            {
                situation: 'do/does',
                sentences: [
                    { en: 'Do you like music? - Yes, I do. / No, I don\'t.', zh: '你喜欢音乐吗？' },
                    { en: 'Does he work here? - Yes, he does. / No, he doesn\'t.', zh: '他在这工作吗？' }
                ]
            },
            {
                situation: '情态动词',
                sentences: [
                    { en: 'Can you help me? - Yes, I can. / No, I can\'t.', zh: '你能帮我吗？' },
                    { en: 'Will you come? - Yes, I will. / No, I won\'t.', zh: '你会来吗？' }
                ]
            }
        ],
        
        tips: [
            '💡 be动词提前：Are you...?',
            '💡 一般动词用 Do/Does',
            '💡 情态动词直接提前',
            '💡 用 Yes/No 回答'
        ]
    },
    
    // ==================== 介词类（补充） ====================
    
    'prepositions-place': {
        title: 'Prepositions of Place (地点介词)',
        level: 'Elementary',
        category: '介词',
        
        overview: '地点介词表示物体的位置关系。',
        
        rules: [
            {
                title: '1. 基本地点介词',
                content: [
                    'in - 在...里面（大空间）',
                    'at - 在...（具体地点）',
                    'on - 在...上面（表面接触）',
                    '例：in the room, at school, on the table'
                ]
            },
            {
                title: '2. 方位介词',
                content: [
                    'above/over - 在...上方',
                    'under/below - 在...下方',
                    'between - 在...之间（两者）',
                    'among - 在...之间（三者以上）',
                    'in front of - 在...前面',
                    'behind - 在...后面',
                    'next to / beside - 在...旁边'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'in/at/on',
                sentences: [
                    { en: 'The book is in the bag.', zh: '书在包里。' },
                    { en: 'I am at school.', zh: '我在学校。' },
                    { en: 'The phone is on the desk.', zh: '手机在桌子上。' },
                    { en: 'She lives in Beijing.', zh: '她住在北京。' }
                ]
            },
            {
                situation: '方位介词',
                sentences: [
                    { en: 'The picture is above the sofa.', zh: '画在沙发上方。' },
                    { en: 'The cat is under the table.', zh: '猫在桌子下面。' },
                    { en: 'The bank is between the hotel and the shop.', zh: '银行在酒店和商店之间。' },
                    { en: 'She is standing in front of the door.', zh: '她站在门前。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'The book is on the bag.',
                correct: 'The book is in the bag.',
                explanation: '在包里面用 in，不是 on'
            }
        ],
        
        tips: [
            '💡 in - 在里面（大空间）',
            '💡 at - 在（具体地点）',
            '💡 on - 在上面（接触表面）',
            '💡 between - 两者之间',
            '💡 among - 多者之间'
        ]
    },
    
    'prepositions-movement': {
        title: 'Prepositions of Movement (运动介词)',
        level: 'Intermediate',
        category: '介词',
        
        overview: '运动介词表示移动的方向和路径。',
        
        rules: [
            {
                title: '1. 基本运动介词',
                content: [
                    'to - 到...去（目的地）',
                    'from - 从...来（起点）',
                    'into - 进入...里面',
                    'out of - 从...出来',
                    'onto - 到...上面',
                    'off - 从...离开/下来'
                ]
            },
            {
                title: '2. 方向介词',
                content: [
                    'through - 穿过（空间）',
                    'across - 横穿（表面）',
                    'along - 沿着',
                    'up - 向上',
                    'down - 向下',
                    'towards - 朝向'
                ]
            }
        ],
        
        examples: [
            {
                situation: '基本运动',
                sentences: [
                    { en: 'I go to school every day.', zh: '我每天去学校。' },
                    { en: 'She came from London.', zh: '她从伦敦来。' },
                    { en: 'He walked into the room.', zh: '他走进房间。' },
                    { en: 'The cat jumped out of the box.', zh: '猫从盒子里跳出来。' },
                    { en: 'She got onto the bus.', zh: '她上了公交车。' },
                    { en: 'He fell off the bike.', zh: '他从自行车上摔下来。' }
                ]
            },
            {
                situation: '方向介词',
                sentences: [
                    { en: 'Walk through the park.', zh: '穿过公园。' },
                    { en: 'She swam across the river.', zh: '她游过了河。' },
                    { en: 'Walk along this street.', zh: '沿着这条街走。' },
                    { en: 'Go up the stairs.', zh: '上楼梯。' },
                    { en: 'Come down the hill.', zh: '下山。' }
                ]
            }
        ],
        
        tips: [
            '💡 to - 去某地',
            '💡 into - 进入里面',
            '💡 through - 穿过空间',
            '💡 across - 横穿表面',
            '💡 along - 沿着'
        ]
    },
    
    // ==================== 代词类（补充） ====================
    
    'personal-pronouns': {
        title: 'Personal Pronouns (人称代词)',
        level: 'Elementary',
        category: '代词',
        
        overview: '人称代词用来代替人或事物。',
        
        rules: [
            {
                title: '1. 主格代词',
                content: [
                    'I, you, he, she, it, we, they',
                    '作主语使用',
                    '例：I am a student. / He is tall.'
                ]
            },
            {
                title: '2. 宾格代词',
                content: [
                    'me, you, him, her, it, us, them',
                    '作宾语使用',
                    '例：Give me the book. / I like her.'
                ]
            },
            {
                title: '3. 物主代词',
                content: [
                    '形容词性：my, your, his, her, its, our, their',
                    '名词性：mine, yours, his, hers, ours, theirs',
                    '例：This is my book. / This book is mine.'
                ]
            }
        ],
        
        examples: [
            {
                situation: '主格 vs 宾格',
                sentences: [
                    { en: 'I like him. (I=主格, him=宾格)', zh: '我喜欢他。' },
                    { en: 'She knows me. (She=主格, me=宾格)', zh: '她认识我。' },
                    { en: 'We help them. (We=主格, them=宾格)', zh: '我们帮助他们。' }
                ]
            },
            {
                situation: '物主代词',
                sentences: [
                    { en: 'This is my book. (形容词性)', zh: '这是我的书。' },
                    { en: 'This book is mine. (名词性)', zh: '这本书是我的。' },
                    { en: 'Is that your pen? - Yes, it\'s mine.', zh: '那是你的笔吗？- 是的，是我的。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'Me like she.',
                correct: 'I like her.',
                explanation: '主语用主格（I），宾语用宾格（her）'
            }
        ],
        
        tips: [
            '💡 主格做主语：I, you, he, she...',
            '💡 宾格做宾语：me, you, him, her...',
            '💡 my book (形容词性)',
            '💡 The book is mine (名词性)'
        ]
    },
    
    'reflexive-pronouns': {
        title: 'Reflexive Pronouns (反身代词)',
        level: 'Elementary',
        category: '代词',
        
        overview: '反身代词表示动作返回到主语自己身上。',
        
        rules: [
            {
                title: '1. 反身代词形式',
                content: [
                    'myself, yourself, himself, herself, itself',
                    'ourselves, yourselves, themselves',
                    '单数：-self，复数：-selves'
                ]
            },
            {
                title: '2. 主要用法',
                content: [
                    '动作反射到自己：He hurt himself.',
                    '强调：I did it myself. (我自己做的)',
                    '单独使用：by oneself (独自)'
                ]
            }
        ],
        
        examples: [
            {
                situation: '动作反射',
                sentences: [
                    { en: 'I cut myself.', zh: '我割伤了自己。' },
                    { en: 'She looked at herself in the mirror.', zh: '她照镜子看自己。' },
                    { en: 'We enjoyed ourselves at the party.', zh: '我们在聚会上玩得很开心。' },
                    { en: 'Be careful! Don\'t hurt yourself.', zh: '小心！别伤着自己。' }
                ]
            },
            {
                situation: '强调用法',
                sentences: [
                    { en: 'I did it myself. (没有别人帮忙)', zh: '我自己做的。' },
                    { en: 'She made the cake herself.', zh: '她自己做的蛋糕。' }
                ]
            },
            {
                situation: 'by oneself',
                sentences: [
                    { en: 'I live by myself. (= alone)', zh: '我一个人住。' },
                    { en: 'Can you do it by yourself?', zh: '你能自己做吗？' }
                ]
            }
        ],
        
        tips: [
            '💡 单数 -self，复数 -selves',
            '💡 动作回到自己：hurt myself',
            '💡 强调：I myself did it',
            '💡 by oneself = alone (独自)'
        ]
    },
    
    'some-any': {
        title: 'Some and Any (不定代词)',
        level: 'Elementary',
        category: '代词',
        
        overview: 'Some 和 Any 用于表示不确定的数量。',
        
        rules: [
            {
                title: '1. Some 的使用',
                content: [
                    '肯定句：I have some books.',
                    '请求/建议（期待 Yes）：Would you like some tea?',
                    '表示"一些"'
                ]
            },
            {
                title: '2. Any 的使用',
                content: [
                    '否定句：I don\'t have any money.',
                    '疑问句：Do you have any questions?',
                    '表示"任何"（肯定句）：You can take any book.'
                ]
            },
            {
                title: '3. 组合词',
                content: [
                    'someone/anyone - 某人/任何人',
                    'something/anything - 某物/任何物',
                    'somewhere/anywhere - 某处/任何处'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'Some',
                sentences: [
                    { en: 'I have some friends here.', zh: '我在这里有一些朋友。' },
                    { en: 'Would you like some coffee?', zh: '你想要些咖啡吗？' },
                    { en: 'There is some water in the bottle.', zh: '瓶子里有一些水。' }
                ]
            },
            {
                situation: 'Any',
                sentences: [
                    { en: 'I don\'t have any money.', zh: '我没有钱。' },
                    { en: 'Do you have any questions?', zh: '你有问题吗？' },
                    { en: 'You can come any time. (任何时候)', zh: '你任何时候都可以来。' }
                ]
            },
            {
                situation: '组合词',
                sentences: [
                    { en: 'Someone is at the door.', zh: '有人在门口。' },
                    { en: 'I didn\'t see anyone.', zh: '我没看见任何人。' },
                    { en: 'Is there anything I can do?', zh: '有什么我能做的吗？' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'I don\'t have some money.',
                correct: 'I don\'t have any money.',
                explanation: '否定句用 any，不用 some'
            }
        ],
        
        tips: [
            '💡 肯定句用 some',
            '💡 否定/疑问句用 any',
            '💡 请求建议可以用 some',
            '💡 any 在肯定句中表"任何"'
        ]
    },
    
    'demonstrative-pronouns': {
        title: 'Demonstrative Pronouns (指示代词)',
        level: 'Elementary',
        category: '代词',
        
        overview: '指示代词用于指示特定的人或物。',
        
        rules: [
            {
                title: '1. 四个指示代词',
                content: [
                    'this - 这个（单数，近）',
                    'that - 那个（单数，远）',
                    'these - 这些（复数，近）',
                    'those - 那些（复数，远）'
                ]
            },
            {
                title: '2. 使用场景',
                content: [
                    '指近处的：this/these',
                    '指远处的：that/those',
                    '单数：this/that',
                    '复数：these/those'
                ]
            }
        ],
        
        examples: [
            {
                situation: '基本用法',
                sentences: [
                    { en: 'This is my book. (近处，单数)', zh: '这是我的书。' },
                    { en: 'That is your pen. (远处，单数)', zh: '那是你的笔。' },
                    { en: 'These are my friends. (近处，复数)', zh: '这些是我的朋友。' },
                    { en: 'Those are his shoes. (远处，复数)', zh: '那些是他的鞋子。' }
                ]
            },
            {
                situation: '指代用法',
                sentences: [
                    { en: 'This is John. (介绍)', zh: '这是John。' },
                    { en: 'Who is that?', zh: '那是谁？' },
                    { en: 'What are these?', zh: '这些是什么？' },
                    { en: 'Are those your books?', zh: '那些是你的书吗？' }
                ]
            }
        ],
        
        tips: [
            '💡 this/these - 近处',
            '💡 that/those - 远处',
            '💡 this/that - 单数',
            '💡 these/those - 复数'
        ]
    },
    
    // ==================== 形容词/副词类（补充） ====================
    
    'adjective-order': {
        title: 'Adjective Order (形容词顺序)',
        level: 'Intermediate',
        category: '形容词',
        
        overview: '多个形容词修饰名词时，要按照固定顺序排列。',
        
        rules: [
            {
                title: '1. 形容词顺序口诀',
                content: [
                    '观点 → 大小 → 年龄 → 形状 → 颜色 → 来源 → 材料 → 用途',
                    'Opinion - Size - Age - Shape - Color - Origin - Material - Purpose',
                    '例：a beautiful big old round red Chinese wooden dining table'
                ]
            },
            {
                title: '2. 详细分类',
                content: [
                    'Opinion (观点)：beautiful, ugly, nice, good',
                    'Size (大小)：big, small, large, tiny',
                    'Age (年龄)：old, new, young, ancient',
                    'Shape (形状)：round, square, long, short',
                    'Color (颜色)：red, blue, green, white',
                    'Origin (来源)：Chinese, American, Italian',
                    'Material (材料)：wooden, metal, plastic',
                    'Purpose (用途)：sleeping (bag), dining (table)'
                ]
            }
        ],
        
        examples: [
            {
                situation: '常见组合',
                sentences: [
                    { en: 'a beautiful small old house', zh: '一座美丽的小旧房子' },
                    { en: 'a big new red car', zh: '一辆大的新红色汽车' },
                    { en: 'an expensive Italian sports car', zh: '一辆昂贵的意大利跑车' },
                    { en: 'a lovely little white puppy', zh: '一只可爱的小白狗' }
                ]
            }
        ],
        
        tips: [
            '💡 记住顺序：观点→大小→年龄→形状→颜色→来源→材料→用途',
            '💡 一般不超过3个形容词',
            '💡 观点形容词最先',
            '💡 材料、用途形容词最后'
        ]
    },
    
    'adverbs-frequency': {
        title: 'Adverbs of Frequency (频率副词)',
        level: 'Elementary',
        category: '副词',
        
        overview: '频率副词表示动作发生的频率。',
        
        rules: [
            {
                title: '1. 常见频率副词',
                content: [
                    'always (100%) - 总是',
                    'usually (80%) - 通常',
                    'often (60%) - 经常',
                    'sometimes (40%) - 有时',
                    'seldom/rarely (20%) - 很少',
                    'never (0%) - 从不'
                ]
            },
            {
                title: '2. 位置规则',
                content: [
                    'be 动词后：I am always busy.',
                    '一般动词前：I often go there.',
                    '助动词和主动词之间：I will never forget.'
                ]
            }
        ],
        
        examples: [
            {
                situation: '基本用法',
                sentences: [
                    { en: 'I always get up at 7.', zh: '我总是7点起床。' },
                    { en: 'She usually drinks coffee.', zh: '她通常喝咖啡。' },
                    { en: 'We often go swimming.', zh: '我们经常去游泳。' },
                    { en: 'He sometimes feels tired.', zh: '他有时感到累。' },
                    { en: 'They rarely eat out.', zh: '他们很少外出就餐。' },
                    { en: 'I never smoke.', zh: '我从不抽烟。' }
                ]
            },
            {
                situation: '位置示范',
                sentences: [
                    { en: 'He is always late. (be 动词后)', zh: '他总是迟到。' },
                    { en: 'She often reads. (一般动词前)', zh: '她经常阅读。' },
                    { en: 'I can never remember. (助动词后)', zh: '我总是记不住。' }
                ]
            }
        ],
        
        tips: [
            '💡 always > usually > often > sometimes > rarely > never',
            '💡 be 动词后面',
            '💡 一般动词前面',
            '💡 助动词和主动词中间'
        ]
    },
    
    'adverbs-manner': {
        title: 'Adverbs of Manner (方式副词)',
        level: 'Elementary',
        category: '副词',
        
        overview: '方式副词描述动作是如何进行的。',
        
        rules: [
            {
                title: '1. 构成方式',
                content: [
                    '大部分：形容词 + ly',
                    'quick → quickly',
                    'careful → carefully',
                    'easy → easily (y变i)'
                ]
            },
            {
                title: '2. 不规则变化',
                content: [
                    'good → well (好地)',
                    'fast → fast (快地，不变)',
                    'hard → hard (努力地，不变)',
                    'late → late (晚，不变)'
                ]
            },
            {
                title: '3. 位置',
                content: [
                    '通常放在动词后',
                    '例：He speaks English well.',
                    '有宾语时，放在宾语后',
                    '例：He answered the question correctly.'
                ]
            }
        ],
        
        examples: [
            {
                situation: '常见用法',
                sentences: [
                    { en: 'She sings beautifully.', zh: '她唱得很美。' },
                    { en: 'He drives carefully.', zh: '他开车很小心。' },
                    { en: 'They work hard.', zh: '他们工作很努力。' },
                    { en: 'She speaks English well.', zh: '她英语说得很好。' },
                    { en: 'He runs fast.', zh: '他跑得很快。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'He speaks English good.',
                correct: 'He speaks English well.',
                explanation: 'good 是形容词，修饰动词要用 well'
            }
        ],
        
        tips: [
            '💡 大部分：形容词 + ly',
            '💡 good → well (特殊)',
            '💡 fast, hard 形容词副词同形',
            '💡 通常放动词或宾语后'
        ]
    },
    
    // ==================== 连词类（补充） ====================
    
    'coordinating-conjunctions': {
        title: 'Coordinating Conjunctions (并列连词)',
        level: 'Elementary',
        category: '连词',
        
        overview: '并列连词连接两个平等的词、短语或句子。',
        
        rules: [
            {
                title: '1. 七个并列连词 (FANBOYS)',
                content: [
                    'For (因为)',
                    'And (和)',
                    'Nor (也不)',
                    'But (但是)',
                    'Or (或者)',
                    'Yet (然而)',
                    'So (所以)'
                ]
            },
            {
                title: '2. 使用规则',
                content: [
                    '连接两个独立句子，前面加逗号',
                    '例：I like tea, but she likes coffee.',
                    '连接词或短语，不用逗号',
                    '例：apples and oranges'
                ]
            }
        ],
        
        examples: [
            {
                situation: '常见用法',
                sentences: [
                    { en: 'I studied hard, so I passed the test.', zh: '我努力学习，所以通过了考试。' },
                    { en: 'She is smart and beautiful.', zh: '她又聪明又漂亮。' },
                    { en: 'Do you want tea or coffee?', zh: '你想要茶还是咖啡？' },
                    { en: 'He is poor, but he is happy.', zh: '他很穷，但很快乐。' },
                    { en: 'She is tired, yet she keeps working.', zh: '她很累，但还在继续工作。' }
                ]
            }
        ],
        
        tips: [
            '💡 记住 FANBOYS',
            '💡 连接句子时前面加逗号',
            '💡 and 表并列，but 表转折',
            '💡 so 表结果，or 表选择'
        ]
    },
    
    'subordinating-conjunctions': {
        title: 'Subordinating Conjunctions (从属连词)',
        level: 'Intermediate',
        category: '连词',
        
        overview: '从属连词引导从句，表示时间、原因、条件等关系。',
        
        rules: [
            {
                title: '1. 常见从属连词',
                content: [
                    '时间：when, while, before, after, until, since, as',
                    '原因：because, since, as',
                    '条件：if, unless, provided that',
                    '让步：although, though, even though, while',
                    '目的：so that, in order that',
                    '结果：so...that, such...that'
                ]
            },
            {
                title: '2. 使用规则',
                content: [
                    '从句可以在主句前或后',
                    '从句在前时，后面加逗号',
                    '例：When I arrived, he left.',
                    '从句在后时，不用逗号',
                    '例：He left when I arrived.'
                ]
            }
        ],
        
        examples: [
            {
                situation: '时间',
                sentences: [
                    { en: 'When I was young, I lived in Beijing.', zh: '我小时候住在北京。' },
                    { en: 'Wait here until I come back.', zh: '在这里等到我回来。' },
                    { en: 'While you were sleeping, I was working.', zh: '你睡觉时，我在工作。' }
                ]
            },
            {
                situation: '原因',
                sentences: [
                    { en: 'I stayed home because I was sick.', zh: '我待在家因为我生病了。' },
                    { en: 'Since it\'s raining, let\'s stay inside.', zh: '因为下雨，我们待在里面吧。' }
                ]
            },
            {
                situation: '条件',
                sentences: [
                    { en: 'If you work hard, you will succeed.', zh: '如果你努力工作，你会成功。' },
                    { en: 'Unless you hurry, you\'ll be late.', zh: '除非你快点，否则会迟到。' }
                ]
            }
        ],
        
        tips: [
            '💡 从句在前，逗号隔开',
            '💡 从句在后，不用逗号',
            '💡 because/since 表原因',
            '💡 if/unless 表条件'
        ]
    },
    
    // ==================== 句型结构类 ====================
    
    'sentence-patterns': {
        title: 'Basic Sentence Patterns (基本句型)',
        level: 'Elementary',
        category: '句型',
        
        overview: '英语有五种基本句型结构。',
        
        rules: [
            {
                title: '1. 主 + 谓 (S + V)',
                content: [
                    '主语 + 不及物动词',
                    '例：Birds sing. / He runs.'
                ]
            },
            {
                title: '2. 主 + 谓 + 宾 (S + V + O)',
                content: [
                    '主语 + 及物动词 + 宾语',
                    '例：I like apples. / She reads books.'
                ]
            },
            {
                title: '3. 主 + 系 + 表 (S + V + C)',
                content: [
                    '主语 + 系动词 + 表语',
                    '例：He is tall. / The soup tastes good.'
                ]
            },
            {
                title: '4. 主 + 谓 + 间宾 + 直宾 (S + V + IO + DO)',
                content: [
                    '主语 + 动词 + 间接宾语 + 直接宾语',
                    '例：I gave him a book.'
                ]
            },
            {
                title: '5. 主 + 谓 + 宾 + 宾补 (S + V + O + C)',
                content: [
                    '主语 + 动词 + 宾语 + 宾语补足语',
                    '例：We call him Tom. / They make me happy.'
                ]
            }
        ],
        
        examples: [
            {
                situation: '五种句型',
                sentences: [
                    { en: 'The sun rises. (S+V)', zh: '太阳升起。' },
                    { en: 'I love you. (S+V+O)', zh: '我爱你。' },
                    { en: 'She is beautiful. (S+V+C)', zh: '她很漂亮。' },
                    { en: 'He gave me a gift. (S+V+IO+DO)', zh: '他给了我一个礼物。' },
                    { en: 'We call him Jack. (S+V+O+C)', zh: '我们叫他Jack。' }
                ]
            }
        ],
        
        tips: [
            '💡 S=主语 V=谓语 O=宾语 C=补语',
            '💡 不及物动词后不接宾语',
            '💡 系动词连接主语和表语',
            '💡 间接宾语是"人"，直接宾语是"物"'
        ]
    },
    
    'there-be': {
        title: 'There Be Structure (There Be 结构)',
        level: 'Elementary',
        category: '句型',
        
        overview: 'There be 结构表示"某处有某物"。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    'There is + 单数名词/不可数名词',
                    'There are + 复数名词',
                    '例：There is a book. / There are books.'
                ]
            },
            {
                title: '2. 时态变化',
                content: [
                    '现在时：There is/are',
                    '过去时：There was/were',
                    '将来时：There will be',
                    '现在完成时：There has/have been'
                ]
            },
            {
                title: '3. 否定和疑问',
                content: [
                    '否定：There isn\'t / There aren\'t',
                    '疑问：Is there...? / Are there...?',
                    '例：Is there a pen on the desk?'
                ]
            }
        ],
        
        examples: [
            {
                situation: '基本用法',
                sentences: [
                    { en: 'There is a cat in the garden.', zh: '花园里有一只猫。' },
                    { en: 'There are many people here.', zh: '这里有很多人。' },
                    { en: 'There was a meeting yesterday.', zh: '昨天有个会议。' },
                    { en: 'There will be a party tomorrow.', zh: '明天有个聚会。' }
                ]
            },
            {
                situation: '否定疑问',
                sentences: [
                    { en: 'There isn\'t any milk.', zh: '没有牛奶了。' },
                    { en: 'There aren\'t many students.', zh: '没有很多学生。' },
                    { en: 'Is there a post office nearby?', zh: '附近有邮局吗？' },
                    { en: 'Are there any questions?', zh: '有问题吗？' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'There have a book.',
                correct: 'There is a book.',
                explanation: '用 there be，不用 there have'
            }
        ],
        
        tips: [
            '💡 There be 表"存在"',
            '💡 单数用 is，复数用 are',
            '💡 不能说 there have',
            '💡 主语在 be 动词后面'
        ]
    },
    
    'it-structure': {
        title: 'It Structure (It 句型)',
        level: 'Intermediate',
        category: '句型',
        
        overview: 'It 用作形式主语或形式宾语。',
        
        rules: [
            {
                title: '1. It 作形式主语',
                content: [
                    'It + be + 形容词 + to do / that从句',
                    '例：It is important to study.',
                    '真正主语是 to do 或 that从句'
                ]
            },
            {
                title: '2. It 作形式宾语',
                content: [
                    '动词 + it + 形容词 + to do',
                    '例：I find it difficult to learn English.',
                    'it 代替后面的 to do'
                ]
            },
            {
                title: '3. 强调句型',
                content: [
                    'It is/was ... that/who ...',
                    '例：It was Tom who broke the window.',
                    '强调句子的某个部分'
                ]
            }
        ],
        
        examples: [
            {
                situation: '形式主语',
                sentences: [
                    { en: 'It is important to be honest.', zh: '诚实很重要。' },
                    { en: 'It is clear that he is lying.', zh: '很明显他在撒谎。' },
                    { en: 'It takes 2 hours to get there.', zh: '到那里需要2小时。' },
                    { en: 'It is necessary to work hard.', zh: '努力工作是必要的。' }
                ]
            },
            {
                situation: '形式宾语',
                sentences: [
                    { en: 'I find it hard to understand.', zh: '我发现很难理解。' },
                    { en: 'She made it clear that she disagreed.', zh: '她明确表示不同意。' },
                    { en: 'We think it important to protect environment.', zh: '我们认为保护环境很重要。' }
                ]
            },
            {
                situation: '强调句',
                sentences: [
                    { en: 'It was yesterday that I met him.', zh: '就是昨天我见到他的。' },
                    { en: 'It is you who are wrong.', zh: '是你错了。' }
                ]
            }
        ],
        
        tips: [
            '💡 It + be + adj + to do (形式主语)',
            '💡 find/make/think + it + adj + to do (形式宾语)',
            '💡 It is/was ... that/who ... (强调)',
            '💡 it 代替真正的主语或宾语'
        ]
    },
    
    // ==================== 倒装句类 ====================
    
    'inversion': {
        title: 'Inversion (倒装句)',
        level: 'Advanced',
        category: '特殊句型',
        
        overview: '倒装句是将谓语或助动词提到主语前的句型。',
        
        rules: [
            {
                title: '1. 完全倒装',
                content: [
                    '方位副词开头：Here comes the bus.',
                    'There + be：There goes the bell.',
                    '地点状语前置：On the wall hangs a picture.'
                ]
            },
            {
                title: '2. 部分倒装',
                content: [
                    '否定词开头：Never have I seen...',
                    'Only + 状语：Only then did I realize...',
                    'So/Neither 开头：So do I. / Neither can I.'
                ]
            },
            {
                title: '3. 虚拟语气倒装',
                content: [
                    'Were I you... (= If I were you...)',
                    'Had I known... (= If I had known...)',
                    'Should you need... (= If you should need...)'
                ]
            }
        ],
        
        examples: [
            {
                situation: '完全倒装',
                sentences: [
                    { en: 'Here comes the bus!', zh: '公交车来了！' },
                    { en: 'There goes the bell.', zh: '铃响了。' },
                    { en: 'On the table lies a book.', zh: '桌子上放着一本书。' }
                ]
            },
            {
                situation: '部分倒装',
                sentences: [
                    { en: 'Never have I seen such a beautiful place.', zh: '我从未见过这么美的地方。' },
                    { en: 'Only then did I realize my mistake.', zh: '直到那时我才意识到错误。' },
                    { en: 'I like coffee. - So do I.', zh: '我喜欢咖啡。- 我也是。' },
                    { en: 'Seldom does he go out.', zh: '他很少外出。' }
                ]
            },
            {
                situation: '虚拟倒装',
                sentences: [
                    { en: 'Were I you, I would accept it.', zh: '如果我是你，我会接受。' },
                    { en: 'Had I known, I would have come earlier.', zh: '如果我知道，我会早点来。' }
                ]
            }
        ],
        
        tips: [
            '💡 Here/There 开头完全倒装',
            '💡 否定词开头部分倒装',
            '💡 So/Neither 表"也是/也不"',
            '💡 虚拟语气省略 if 要倒装'
        ]
    },
    
    // ==================== 标点符号类 ====================
    
    'punctuation': {
        title: 'Punctuation (标点符号)',
        level: 'Elementary',
        category: '写作基础',
        
        overview: '正确使用标点符号是英语写作的基础。',
        
        rules: [
            {
                title: '1. 句号 (Period .)',
                content: [
                    '句子结尾',
                    '缩写：Mr. / Dr. / etc.'
                ]
            },
            {
                title: '2. 逗号 (Comma ,)',
                content: [
                    '列举：apples, oranges, and bananas',
                    '从句前：If it rains, we will stay home.',
                    '连接句子：I like tea, but she likes coffee.'
                ]
            },
            {
                title: '3. 问号和感叹号 (? !)',
                content: [
                    '疑问句用 ?',
                    '感叹句用 !',
                    '例：How are you? / What a beautiful day!'
                ]
            },
            {
                title: '4. 引号 (Quotation marks " ")',
                content: [
                    '直接引语："Hello," he said.',
                    '标题、特殊词汇',
                    '注意：英式 \' \' vs 美式 " "'
                ]
            },
            {
                title: '5. 撇号 (Apostrophe \')',
                content: [
                    '所有格：Tom\'s book',
                    '缩写：don\'t, it\'s, I\'m'
                ]
            }
        ],
        
        examples: [
            {
                situation: '常见用法',
                sentences: [
                    { en: 'I like apples, oranges, and bananas.', zh: '我喜欢苹果、橘子和香蕉。' },
                    { en: 'He said, "I\'m tired."', zh: '他说："我累了。"' },
                    { en: 'What\'s your name?', zh: '你叫什么名字？' },
                    { en: 'This is Tom\'s book.', zh: '这是Tom的书。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'Its a beautiful day.',
                correct: 'It\'s a beautiful day.',
                explanation: 'It\'s = It is，需要撇号'
            }
        ],
        
        tips: [
            '💡 句子结尾用句号',
            '💡 列举用逗号隔开',
            '💡 所有格和缩写用撇号',
            '💡 引语用引号'
        ]
    },
    
    // ==================== 常见错误类 ====================
    
    'common-errors': {
        title: 'Common Grammar Errors (常见语法错误)',
        level: 'Intermediate',
        category: '常见错误',
        
        overview: '学习者最容易犯的语法错误及纠正方法。',
        
        rules: [
            {
                title: '1. 主谓一致错误',
                content: [
                    '错误：He go to school.',
                    '正确：He goes to school.',
                    '第三人称单数要加 -s'
                ]
            },
            {
                title: '2. 时态混用',
                content: [
                    '错误：Yesterday, I go to the park.',
                    '正确：Yesterday, I went to the park.',
                    '时间标志词要配合正确时态'
                ]
            },
            {
                title: '3. 介词误用',
                content: [
                    '错误：I arrived at Beijing.',
                    '正确：I arrived in Beijing.',
                    'arrive in + 大地方，arrive at + 小地方'
                ]
            },
            {
                title: '4. 冠词漏用或误用',
                content: [
                    '错误：I am student.',
                    '正确：I am a student.',
                    '单数可数名词前要加冠词'
                ]
            },
            {
                title: '5. 双重否定',
                content: [
                    '错误：I don\'t have no money.',
                    '正确：I don\'t have any money.',
                    '英语中避免双重否定'
                ]
            }
        ],
        
        examples: [
            {
                situation: '正确 vs 错误',
                sentences: [
                    { en: '❌ She don\'t like coffee. ✅ She doesn\'t like coffee.', zh: '她不喜欢咖啡。' },
                    { en: '❌ I have seen him yesterday. ✅ I saw him yesterday.', zh: '我昨天见过他。' },
                    { en: '❌ He is more taller than me. ✅ He is taller than me.', zh: '他比我高。' },
                    { en: '❌ I enjoy to read. ✅ I enjoy reading.', zh: '我喜欢阅读。' }
                ]
            }
        ],
        
        tips: [
            '💡 注意第三人称单数 -s',
            '💡 时态要与时间词对应',
            '💡 介词搭配要记牢',
            '💡 可数名词前别忘冠词',
            '💡 避免双重否定'
        ]
    },
    
    // ==================== 词性转换类 ====================
    
    'word-formation': {
        title: 'Word Formation (构词法)',
        level: 'Intermediate',
        category: '词汇扩展',
        
        overview: '通过前缀、后缀等方式扩展词汇。',
        
        rules: [
            {
                title: '1. 常见后缀',
                content: [
                    '名词：-tion, -ment, -ness, -er, -or',
                    '形容词：-ful, -less, -able, -ive, -ous',
                    '副词：-ly',
                    '动词：-ize, -ify, -en'
                ]
            },
            {
                title: '2. 常见前缀',
                content: [
                    'un-, in-, dis- (否定)',
                    're- (再次)',
                    'pre- (之前)',
                    'mis- (错误)',
                    'over- (过度)',
                    'under- (不足)'
                ]
            },
            {
                title: '3. 复合词',
                content: [
                    '名词+名词：bookshop, classroom',
                    '形容词+名词：blackboard, greenhouse',
                    '动词+名词：swimming pool, washing machine'
                ]
            }
        ],
        
        examples: [
            {
                situation: '后缀变化',
                sentences: [
                    { en: 'happy (adj.) → happiness (n.)', zh: '快乐 → 快乐（名词）' },
                    { en: 'use (v.) → useful (adj.) → useless (adj.)', zh: '使用 → 有用的 → 无用的' },
                    { en: 'quick (adj.) → quickly (adv.)', zh: '快的 → 快速地' },
                    { en: 'modern (adj.) → modernize (v.)', zh: '现代的 → 现代化' }
                ]
            },
            {
                situation: '前缀变化',
                sentences: [
                    { en: 'happy → unhappy', zh: '快乐 → 不快乐' },
                    { en: 'write → rewrite', zh: '写 → 重写' },
                    { en: 'view → preview', zh: '看 → 预览' },
                    { en: 'understand → misunderstand', zh: '理解 → 误解' }
                ]
            }
        ],
        
        tips: [
            '💡 -tion/-ment/-ness 变名词',
            '💡 -ful/-less 变形容词',
            '💡 -ly 变副词',
            '💡 un-/in-/dis- 表否定',
            '💡 re- 表"再次"'
        ]
    },
    
    // ==================== 时态补充 ====================
    
    'future-perfect': {
        title: 'Future Perfect (将来完成时)',
        level: 'Advanced',
        category: '时态',
        
        overview: '将来完成时表示在将来某个时间之前已经完成的动作。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    'will have + 过去分词',
                    '表示将来某时之前已完成',
                    '例：By tomorrow, I will have finished this book.'
                ]
            },
            {
                title: '2. 时间标志',
                content: [
                    'by + 将来时间：by tomorrow, by next week',
                    'by the time + 从句：by the time you arrive',
                    'before + 将来时间'
                ]
            }
        ],
        
        examples: [
            {
                situation: '常见用法',
                sentences: [
                    { en: 'By next month, I will have lived here for 5 years.', zh: '到下个月，我在这里就住了5年了。' },
                    { en: 'She will have finished the project by Friday.', zh: '她将在周五之前完成这个项目。' },
                    { en: 'By the time you arrive, I will have left.', zh: '你到的时候，我就已经走了。' },
                    { en: 'They will have graduated before summer.', zh: '他们将在夏天前毕业。' }
                ]
            }
        ],
        
        tips: [
            '💡 will have + 过去分词',
            '💡 常与 by + 时间连用',
            '💡 表示将来某时之前完成',
            '💡 强调动作的完成性'
        ]
    },
    
    'future-perfect-continuous': {
        title: 'Future Perfect Continuous (将来完成进行时)',
        level: 'Advanced',
        category: '时态',
        
        overview: '将来完成进行时表示持续到将来某时的动作。',
        
        rules: [
            {
                title: '1. 基本结构',
                content: [
                    'will have been + 动词-ing',
                    '表示持续到将来某时的动作',
                    '例：I will have been working for 10 hours by 6 pm.'
                ]
            }
        ],
        
        examples: [
            {
                situation: '常见用法',
                sentences: [
                    { en: 'By next year, I will have been studying English for 3 years.', zh: '到明年，我就学了3年英语了。' },
                    { en: 'He will have been working here for 10 years next month.', zh: '下个月他在这里工作就10年了。' }
                ]
            }
        ],
        
        tips: [
            '💡 will have been + -ing',
            '💡 强调持续性',
            '💡 常与时间段连用'
        ]
    },
    
    // ==================== 名词类 ====================
    
    'countable-uncountable': {
        title: 'Countable & Uncountable Nouns (可数与不可数名词)',
        level: 'Elementary',
        category: '名词',
        
        overview: '名词分为可数名词和不可数名词。',
        
        rules: [
            {
                title: '1. 可数名词',
                content: [
                    '可以数的名词',
                    '有单复数形式',
                    '例：one book, two books'
                ]
            },
            {
                title: '2. 不可数名词',
                content: [
                    '不能直接数的名词',
                    '没有复数形式',
                    '例：water, money, advice',
                    '常见类别：液体、材料、抽象概念'
                ]
            },
            {
                title: '3. 数量表达',
                content: [
                    '可数：many books, a few books, several books',
                    '不可数：much water, a little water, some water',
                    '量词：a piece of, a cup of, a bottle of'
                ]
            }
        ],
        
        examples: [
            {
                situation: '可数名词',
                sentences: [
                    { en: 'I have three books.', zh: '我有三本书。' },
                    { en: 'There are many students.', zh: '有很多学生。' },
                    { en: 'I bought a few apples.', zh: '我买了几个苹果。' }
                ]
            },
            {
                situation: '不可数名词',
                sentences: [
                    { en: 'I need some water.', zh: '我需要一些水。' },
                    { en: 'She has much experience.', zh: '她很有经验。' },
                    { en: 'Can I have a piece of advice?', zh: '能给我一条建议吗？' },
                    { en: 'Two cups of coffee, please.', zh: '请来两杯咖啡。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'I have many informations.',
                correct: 'I have much information.',
                explanation: 'information 是不可数名词，用 much 不用 many'
            },
            {
                wrong: 'He gave me some advices.',
                correct: 'He gave me some advice. / He gave me a piece of advice.',
                explanation: 'advice 是不可数名词，没有复数'
            }
        ],
        
        tips: [
            '💡 可数：many, a few, number',
            '💡 不可数：much, a little, amount',
            '💡 some/any 两者都可用',
            '💡 不可数名词用量词：a piece of, a cup of'
        ]
    },
    
    'zero-article': {
        title: 'Zero Article (零冠词)',
        level: 'Intermediate',
        category: '冠词',
        
        overview: '某些情况下名词前不使用冠词，称为零冠词。',
        
        rules: [
            {
                title: '1. 零冠词的使用',
                content: [
                    '复数名词泛指：Dogs are animals.',
                    '不可数名词泛指：Water is important.',
                    '专有名词：China, Tom, Monday',
                    '三餐、运动、学科：have breakfast, play football, study English',
                    '某些固定搭配：by car, at home, at night'
                ]
            }
        ],
        
        examples: [
            {
                situation: '零冠词',
                sentences: [
                    { en: 'I love music. (泛指音乐)', zh: '我喜欢音乐。' },
                    { en: 'Cats are cute. (泛指猫)', zh: '猫很可爱。' },
                    { en: 'I study English. (学科)', zh: '我学英语。' },
                    { en: 'Let\'s have lunch. (三餐)', zh: '我们吃午饭吧。' },
                    { en: 'I go to school by bus. (交通方式)', zh: '我乘公交去学校。' }
                ]
            }
        ],
        
        tips: [
            '💡 泛指复数/不可数名词',
            '💡 三餐、运动、学科',
            '💡 by + 交通工具',
            '💡 某些固定短语'
        ]
    },
    
    // ==================== 疑问句补充 ====================
    
    'tag-questions': {
        title: 'Tag Questions (反义疑问句)',
        level: 'Intermediate',
        category: '疑问句',
        
        overview: '反义疑问句用于确认信息或寻求同意。',
        
        rules: [
            {
                title: '1. 基本规则',
                content: [
                    '前肯后否：He is tall, isn\'t he?',
                    '前否后肯：She isn\'t here, is she?',
                    '主语用代词：Tom likes it, doesn\'t he?'
                ]
            },
            {
                title: '2. 特殊情况',
                content: [
                    'I am → aren\'t I? (不是 amn\'t I)',
                    'Let\'s → shall we?',
                    '祈使句 → will you?',
                    'There is → isn\'t there?'
                ]
            }
        ],
        
        examples: [
            {
                situation: '基本用法',
                sentences: [
                    { en: 'You like coffee, don\'t you?', zh: '你喜欢咖啡，对吧？' },
                    { en: 'She isn\'t coming, is she?', zh: '她不来了，是吗？' },
                    { en: 'They can swim, can\'t they?', zh: '他们会游泳，对吗？' },
                    { en: 'He won\'t be late, will he?', zh: '他不会迟到，对吗？' }
                ]
            },
            {
                situation: '特殊情况',
                sentences: [
                    { en: 'I am right, aren\'t I?', zh: '我是对的，不是吗？' },
                    { en: 'Let\'s go, shall we?', zh: '我们走吧，好吗？' },
                    { en: 'Open the door, will you?', zh: '开门，好吗？' },
                    { en: 'There is a book, isn\'t there?', zh: '有本书，是吗？' }
                ]
            }
        ],
        
        tips: [
            '💡 前肯后否，前否后肯',
            '💡 主语用代词',
            '💡 I am → aren\'t I',
            '💡 Let\'s → shall we'
        ]
    },
    
    // ==================== 引语类 ====================
    
    'reported-speech': {
        title: 'Reported Speech (间接引语)',
        level: 'Intermediate',
        category: '特殊句型',
        
        overview: '间接引语用于转述别人说的话。',
        
        rules: [
            {
                title: '1. 时态后移',
                content: [
                    '一般现在时 → 一般过去时',
                    '现在进行时 → 过去进行时',
                    '一般过去时 → 过去完成时',
                    '现在完成时 → 过去完成时',
                    'will → would, can → could'
                ]
            },
            {
                title: '2. 人称和时间变化',
                content: [
                    '人称：I → he/she, you → I/we',
                    '时间：today → that day, yesterday → the day before',
                    '地点：here → there'
                ]
            },
            {
                title: '3. 疑问句转述',
                content: [
                    '用 if/whether 引导一般疑问句',
                    '用疑问词引导特殊疑问句',
                    '语序变为陈述句'
                ]
            }
        ],
        
        examples: [
            {
                situation: '陈述句转述',
                sentences: [
                    { en: 'Direct: "I am tired." → Reported: He said (that) he was tired.', zh: '直接引语："我累了。" → 间接引语：他说他累了。' },
                    { en: 'Direct: "I will come." → Reported: She said she would come.', zh: '直接引语："我会来。" → 间接引语：她说她会来。' }
                ]
            },
            {
                situation: '疑问句转述',
                sentences: [
                    { en: 'Direct: "Are you busy?" → Reported: He asked if I was busy.', zh: '直接引语："你忙吗？" → 间接引语：他问我是否忙。' },
                    { en: 'Direct: "Where do you live?" → Reported: She asked where I lived.', zh: '直接引语："你住哪？" → 间接引语：她问我住哪。' }
                ]
            }
        ],
        
        tips: [
            '💡 时态后移一格',
            '💡 人称、时间、地点要变化',
            '💡 疑问句用 if/whether 或疑问词',
            '💡 语序变陈述句'
        ]
    },
    
    // ==================== 定语从句细化 ====================
    
    'defining-relative-clauses': {
        title: 'Defining Relative Clauses (限定性定语从句)',
        level: 'Intermediate',
        category: '从句',
        
        overview: '限定性定语从句用于限定所修饰的名词，不可省略。',
        
        rules: [
            {
                title: '1. 关系代词',
                content: [
                    'who - 指人（主语/宾语）',
                    'whom - 指人（宾语）',
                    'which - 指物',
                    'that - 指人或物',
                    'whose - 所有格'
                ]
            },
            {
                title: '2. 特点',
                content: [
                    '不用逗号隔开',
                    '对主句意思至关重要',
                    '关系词作宾语时可省略',
                    '例：The book (that) I read was good.'
                ]
            }
        ],
        
        examples: [
            {
                situation: '常见用法',
                sentences: [
                    { en: 'The man who lives next door is a doctor.', zh: '住在隔壁的那个人是医生。' },
                    { en: 'The book that I bought yesterday is interesting.', zh: '我昨天买的那本书很有趣。' },
                    { en: 'This is the house where I was born.', zh: '这是我出生的房子。' },
                    { en: 'The girl whose father is a teacher studies hard.', zh: '父亲是老师的那个女孩学习很努力。' }
                ]
            }
        ],
        
        tips: [
            '💡 限定主句所指对象',
            '💡 不用逗号',
            '💡 关系词作宾语可省略',
            '💡 that 可指人或物'
        ]
    },
    
    'non-defining-relative-clauses': {
        title: 'Non-defining Relative Clauses (非限定性定语从句)',
        level: 'Advanced',
        category: '从句',
        
        overview: '非限定性定语从句提供额外信息，可省略。',
        
        rules: [
            {
                title: '1. 特点',
                content: [
                    '用逗号隔开',
                    '提供额外信息',
                    '不能用 that',
                    '关系词不可省略'
                ]
            },
            {
                title: '2. 关系代词',
                content: [
                    'who - 指人',
                    'which - 指物',
                    'whose - 所有格',
                    '不用 that'
                ]
            }
        ],
        
        examples: [
            {
                situation: '常见用法',
                sentences: [
                    { en: 'My brother, who lives in London, is a doctor.', zh: '我哥哥住在伦敦，他是医生。' },
                    { en: 'This book, which I bought yesterday, is very interesting.', zh: '这本书我昨天买的，很有趣。' },
                    { en: 'Tom, whose father is a teacher, studies hard.', zh: 'Tom的父亲是老师，他学习很努力。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'My brother, that lives in London, is a doctor.',
                correct: 'My brother, who lives in London, is a doctor.',
                explanation: '非限定性定语从句不能用 that'
            }
        ],
        
        tips: [
            '💡 用逗号隔开',
            '💡 提供额外信息',
            '💡 不能用 that',
            '💡 关系词不可省略'
        ]
    },
    
    // ==================== 名词性从句 ====================
    
    'noun-clauses': {
        title: 'Noun Clauses (名词性从句)',
        level: 'Advanced',
        category: '从句',
        
        overview: '名词性从句在句中起名词作用，可作主语、宾语、表语等。',
        
        rules: [
            {
                title: '1. 引导词',
                content: [
                    'that - 陈述句',
                    'if/whether - 一般疑问句',
                    '疑问词 - 特殊疑问句',
                    '例：I think that he is right.'
                ]
            },
            {
                title: '2. 从句类型',
                content: [
                    '主语从句：That he is right is clear.',
                    '宾语从句：I think (that) he is right.',
                    '表语从句：The problem is that we have no time.',
                    '同位语从句：The fact that he lied surprised me.'
                ]
            }
        ],
        
        examples: [
            {
                situation: '宾语从句',
                sentences: [
                    { en: 'I think (that) you are right.', zh: '我认为你是对的。' },
                    { en: 'I wonder if/whether he will come.', zh: '我想知道他是否会来。' },
                    { en: 'I don\'t know where he lives.', zh: '我不知道他住哪。' }
                ]
            },
            {
                situation: '主语从句',
                sentences: [
                    { en: 'That he is honest is true.', zh: '他诚实是真的。' },
                    { en: 'Whether he will come is uncertain.', zh: '他是否会来还不确定。' },
                    { en: 'What you said is important.', zh: '你说的很重要。' }
                ]
            }
        ],
        
        tips: [
            '💡 that 引导陈述句',
            '💡 if/whether 引导疑问句',
            '💡 宾语从句 that 常省略',
            '💡 主语从句 that 不可省略'
        ]
    },
    
    // ==================== 状语从句 ====================
    
    'time-clauses': {
        title: 'Time Clauses (时间状语从句)',
        level: 'Intermediate',
        category: '从句',
        
        overview: '时间状语从句表示动作发生的时间。',
        
        rules: [
            {
                title: '1. 常见连词',
                content: [
                    'when - 当...时',
                    'while - 在...期间',
                    'before - 在...之前',
                    'after - 在...之后',
                    'until - 直到',
                    'since - 自从',
                    'as soon as - 一...就'
                ]
            },
            {
                title: '2. 时态规则',
                content: [
                    '从句表将来，用现在时',
                    '例：When I arrive, I will call you.',
                    '（不说 When I will arrive）'
                ]
            }
        ],
        
        examples: [
            {
                situation: '常见用法',
                sentences: [
                    { en: 'When I was young, I lived in Beijing.', zh: '我小时候住在北京。' },
                    { en: 'I will call you when I arrive.', zh: '我到了会给你打电话。' },
                    { en: 'Wait here until I come back.', zh: '在这等到我回来。' },
                    { en: 'As soon as I finish, I will leave.', zh: '我一完成就走。' }
                ]
            }
        ],
        
        tips: [
            '💡 表将来用现在时',
            '💡 when 可用于过去或将来',
            '💡 while 强调"期间"',
            '💡 until 表"直到"'
        ]
    },
    
    'purpose-clauses': {
        title: 'Purpose Clauses (目的状语从句)',
        level: 'Intermediate',
        category: '从句',
        
        overview: '目的状语从句表示动作的目的。',
        
        rules: [
            {
                title: '1. 常见连词',
                content: [
                    'so that - 以便，为了',
                    'in order that - 为了',
                    '从句常用 can/could/will/would',
                    '例：I study hard so that I can pass the exam.'
                ]
            },
            {
                title: '2. 简化形式',
                content: [
                    'to + 动词原形',
                    'in order to + 动词原形',
                    '例：I study hard to pass the exam.'
                ]
            }
        ],
        
        examples: [
            {
                situation: '目的从句',
                sentences: [
                    { en: 'I study hard so that I can pass the exam.', zh: '我努力学习以便能通过考试。' },
                    { en: 'Speak louder so that everyone can hear you.', zh: '大声点说，这样每个人都能听到。' },
                    { en: 'He saved money in order that he could buy a car.', zh: '他存钱为了能买车。' }
                ]
            },
            {
                situation: '简化形式',
                sentences: [
                    { en: 'I came here to see you.', zh: '我来这里看你。' },
                    { en: 'She works hard in order to support her family.', zh: '她努力工作来养家。' }
                ]
            }
        ],
        
        tips: [
            '💡 so that 表目的',
            '💡 从句常用情态动词',
            '💡 可简化为 to do',
            '💡 in order to 更正式'
        ]
    },
    
    'result-clauses': {
        title: 'Result Clauses (结果状语从句)',
        level: 'Intermediate',
        category: '从句',
        
        overview: '结果状语从句表示动作产生的结果。',
        
        rules: [
            {
                title: '1. so...that 结构',
                content: [
                    'so + 形容词/副词 + that',
                    '例：He is so tired that he can\'t walk.',
                    '表示"如此...以至于"'
                ]
            },
            {
                title: '2. such...that 结构',
                content: [
                    'such + (a/an) + 形容词 + 名词 + that',
                    '例：It was such a hot day that we stayed inside.',
                    '名词前用 such'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'so...that',
                sentences: [
                    { en: 'He is so tall that he can touch the ceiling.', zh: '他太高了，能够到天花板。' },
                    { en: 'She speaks so fast that I can\'t understand.', zh: '她说得太快了，我听不懂。' },
                    { en: 'It was so cold that the lake froze.', zh: '太冷了，湖都结冰了。' }
                ]
            },
            {
                situation: 'such...that',
                sentences: [
                    { en: 'It was such a beautiful day that we went to the beach.', zh: '天气太好了，我们去了海滩。' },
                    { en: 'He is such a good teacher that everyone likes him.', zh: '他是个好老师，每个人都喜欢他。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'He is such tall that...',
                correct: 'He is so tall that...',
                explanation: '形容词单独用 so，名词用 such'
            }
        ],
        
        tips: [
            '💡 so + 形容词/副词',
            '💡 such + 名词',
            '💡 表示"如此...以至于"',
            '💡 that 后接结果'
        ]
    },
    
    // ==================== 动词短语 ====================
    
    'phrasal-verbs': {
        title: 'Phrasal Verbs (短语动词)',
        level: 'Intermediate',
        category: '动词',
        
        overview: '短语动词由动词+介词/副词组成，意思往往与原动词不同。',
        
        rules: [
            {
                title: '1. 可分离型',
                content: [
                    '宾语可以放中间或后面',
                    'turn on the TV = turn the TV on',
                    '代词必须放中间：turn it on (不能说 turn on it)'
                ]
            },
            {
                title: '2. 不可分离型',
                content: [
                    '宾语只能放后面',
                    '例：look after the baby (不能说 look the baby after)'
                ]
            },
            {
                title: '3. 常见短语动词',
                content: [
                    'turn on/off - 开/关',
                    'give up - 放弃',
                    'look after - 照顾',
                    'look for - 寻找',
                    'get up - 起床',
                    'take off - 脱下；起飞',
                    'put on - 穿上',
                    'break down - 坏掉'
                ]
            }
        ],
        
        examples: [
            {
                situation: '可分离型',
                sentences: [
                    { en: 'Turn on the light. / Turn the light on.', zh: '开灯。' },
                    { en: 'Turn it on. (代词放中间)', zh: '把它打开。' },
                    { en: 'Put on your coat. / Put your coat on.', zh: '穿上外套。' }
                ]
            },
            {
                situation: '不可分离型',
                sentences: [
                    { en: 'I\'m looking for my keys.', zh: '我在找我的钥匙。' },
                    { en: 'She looks after her children well.', zh: '她把孩子照顾得很好。' },
                    { en: 'I get up at 7 every day.', zh: '我每天7点起床。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'Turn on it.',
                correct: 'Turn it on.',
                explanation: '代词必须放中间'
            }
        ],
        
        tips: [
            '💡 代词必须放中间',
            '💡 look after/look for 不可分离',
            '💡 turn on/put on 可分离',
            '💡 注意一词多义'
        ]
    },
    
    'stative-dynamic-verbs': {
        title: 'Stative vs Dynamic Verbs (状态动词 vs 动态动词)',
        level: 'Intermediate',
        category: '动词',
        
        overview: '状态动词描述状态，通常不用进行时；动态动词描述动作，可用进行时。',
        
        rules: [
            {
                title: '1. 状态动词（不用进行时）',
                content: [
                    '情感：like, love, hate, want',
                    '感官：see, hear, smell, taste',
                    '思维：know, understand, believe, think (认为)',
                    '所属：have (拥有), belong, own',
                    '例：I like coffee. (不说 I am liking)'
                ]
            },
            {
                title: '2. 动态动词（可用进行时）',
                content: [
                    '描述动作',
                    '可以有意识控制',
                    '例：I am eating. / She is running.'
                ]
            },
            {
                title: '3. 一词多义',
                content: [
                    'have：拥有（状态） vs 吃/进行（动作）',
                    'think：认为（状态） vs 思考（动作）',
                    '例：I have a car. (状态) / I\'m having lunch. (动作)'
                ]
            }
        ],
        
        examples: [
            {
                situation: '状态动词',
                sentences: [
                    { en: 'I know the answer. (不说 I am knowing)', zh: '我知道答案。' },
                    { en: 'She loves music. (不说 She is loving)', zh: '她喜欢音乐。' },
                    { en: 'This soup tastes good. (不说 is tasting)', zh: '这汤味道很好。' }
                ]
            },
            {
                situation: '动态动词',
                sentences: [
                    { en: 'I am eating dinner now.', zh: '我正在吃晚饭。' },
                    { en: 'She is thinking about it. (思考的动作)', zh: '她正在考虑这个。' },
                    { en: 'We are having a meeting. (进行中)', zh: '我们正在开会。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'I am knowing him.',
                correct: 'I know him.',
                explanation: 'know 是状态动词，不用进行时'
            }
        ],
        
        tips: [
            '💡 like/love/hate/know 不用进行时',
            '💡 see/hear/smell 感官动词是状态',
            '💡 have/think 要看具体意思',
            '💡 动态动词可用进行时'
        ]
    },
    
    // ==================== 补充高频语法点 ====================
    
    'possessive-case': {
        title: 'Possessive Case (所有格)',
        level: 'Elementary',
        category: '名词',
        
        overview: '所有格表示所属关系。',
        
        rules: [
            {
                title: '1. 名词所有格',
                content: [
                    '单数名词 + \'s：Tom\'s book',
                    '复数名词（-s结尾）+ \'：students\' books',
                    '不规则复数 + \'s：children\'s toys'
                ]
            },
            {
                title: '2. of 所有格',
                content: [
                    '无生命物体：the door of the room',
                    '较长修饰语：the name of the boy in blue',
                    '例：the capital of China'
                ]
            },
            {
                title: '3. 双重所有格',
                content: [
                    'of + 名词\'s：a friend of Tom\'s',
                    'of + 名词性物主代词：a friend of mine',
                    '表示"其中之一"'
                ]
            }
        ],
        
        examples: [
            {
                situation: '名词所有格',
                sentences: [
                    { en: 'This is Tom\'s book.', zh: '这是Tom的书。' },
                    { en: 'The students\' classroom is big.', zh: '学生们的教室很大。' },
                    { en: 'The children\'s toys are everywhere.', zh: '孩子们的玩具到处都是。' }
                ]
            },
            {
                situation: 'of 所有格',
                sentences: [
                    { en: 'The door of the room is open.', zh: '房间的门开着。' },
                    { en: 'The capital of China is Beijing.', zh: '中国的首都是北京。' }
                ]
            },
            {
                situation: '双重所有格',
                sentences: [
                    { en: 'He is a friend of mine.', zh: '他是我的一个朋友。' },
                    { en: 'That book of Tom\'s is interesting.', zh: 'Tom的那本书很有趣。' }
                ]
            }
        ],
        
        tips: [
            '💡 人/动物：\'s 所有格',
            '💡 无生命物：of 所有格',
            '💡 复数-s结尾只加 \'',
            '💡 双重所有格：of + 所有格'
        ]
    },
    
    'imperative-sentences': {
        title: 'Imperative Sentences (祈使句)',
        level: 'Elementary',
        category: '句型',
        
        overview: '祈使句用于表示请求、命令、建议等。',
        
        rules: [
            {
                title: '1. 基本形式',
                content: [
                    '动词原形开头',
                    '省略主语 you',
                    '例：Open the door. / Be quiet.'
                ]
            },
            {
                title: '2. 否定形式',
                content: [
                    'Don\'t + 动词原形',
                    '例：Don\'t be late. / Don\'t worry.'
                ]
            },
            {
                title: '3. 礼貌形式',
                content: [
                    'Please + 祈使句',
                    '祈使句 + please',
                    '例：Please sit down. / Sit down, please.'
                ]
            },
            {
                title: '4. Let\'s 句型',
                content: [
                    'Let\'s + 动词原形（包括说话人）',
                    '例：Let\'s go. / Let\'s have lunch.',
                    '否定：Let\'s not...'
                ]
            }
        ],
        
        examples: [
            {
                situation: '基本用法',
                sentences: [
                    { en: 'Open the window.', zh: '开窗。' },
                    { en: 'Be careful!', zh: '小心！' },
                    { en: 'Come here.', zh: '过来。' },
                    { en: 'Help yourself.', zh: '请随便吃。' }
                ]
            },
            {
                situation: '否定形式',
                sentences: [
                    { en: 'Don\'t be late.', zh: '别迟到。' },
                    { en: 'Don\'t worry.', zh: '别担心。' },
                    { en: 'Don\'t touch that!', zh: '别碰那个！' }
                ]
            },
            {
                situation: 'Let\'s',
                sentences: [
                    { en: 'Let\'s go to the park.', zh: '我们去公园吧。' },
                    { en: 'Let\'s not argue.', zh: '我们别争了。' }
                ]
            }
        ],
        
        tips: [
            '💡 动词原形开头',
            '💡 否定用 Don\'t',
            '💡 Please 表礼貌',
            '💡 Let\'s 包括说话人'
        ]
    },
    
    'exclamatory-sentences': {
        title: 'Exclamatory Sentences (感叹句)',
        level: 'Elementary',
        category: '句型',
        
        overview: '感叹句表达强烈情感，用 What 或 How 引导。',
        
        rules: [
            {
                title: '1. What 感叹句',
                content: [
                    'What + (a/an) + 形容词 + 名词 + 主谓！',
                    '例：What a beautiful day (it is)!',
                    '名词用 What'
                ]
            },
            {
                title: '2. How 感叹句',
                content: [
                    'How + 形容词/副词 + 主谓！',
                    '例：How beautiful (it is)!',
                    '形容词/副词用 How'
                ]
            },
            {
                title: '3. 简化形式',
                content: [
                    '口语中常省略主谓',
                    '例：What a day! / How nice!'
                ]
            }
        ],
        
        examples: [
            {
                situation: 'What 感叹句',
                sentences: [
                    { en: 'What a beautiful day it is!', zh: '多么美好的一天啊！' },
                    { en: 'What a nice car!', zh: '多好的车啊！' },
                    { en: 'What good news!', zh: '多好的消息啊！' },
                    { en: 'What interesting books they are!', zh: '多有趣的书啊！' }
                ]
            },
            {
                situation: 'How 感叹句',
                sentences: [
                    { en: 'How beautiful she is!', zh: '她多漂亮啊！' },
                    { en: 'How fast he runs!', zh: '他跑得多快啊！' },
                    { en: 'How nice!', zh: '多好啊！' },
                    { en: 'How time flies!', zh: '时间过得真快！' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'What beautiful!',
                correct: 'How beautiful! / What a beautiful day!',
                explanation: 'What 后要接名词，单独用形容词要用 How'
            }
        ],
        
        tips: [
            '💡 What + 名词',
            '💡 How + 形容词/副词',
            '💡 口语中常省略主谓',
            '💡 句末用感叹号'
        ]
    },
    
    'conjunctive-adverbs': {
        title: 'Conjunctive Adverbs (连接副词)',
        level: 'Advanced',
        category: '连词',
        
        overview: '连接副词连接两个独立句子，表示逻辑关系。',
        
        rules: [
            {
                title: '1. 常见连接副词',
                content: [
                    '因此：therefore, thus, hence',
                    '然而：however, nevertheless, nonetheless',
                    '此外：moreover, furthermore, besides',
                    '例如：for example, for instance',
                    '换句话说：in other words, that is',
                    '同样：similarly, likewise'
                ]
            },
            {
                title: '2. 使用规则',
                content: [
                    '前句用句号或分号',
                    '连接副词后用逗号',
                    '例：I like tea; however, she likes coffee.',
                    '例：I like tea. However, she likes coffee.'
                ]
            }
        ],
        
        examples: [
            {
                situation: '常见用法',
                sentences: [
                    { en: 'I studied hard; therefore, I passed the exam.', zh: '我努力学习；因此，我通过了考试。' },
                    { en: 'It was raining. However, we went out.', zh: '在下雨。然而，我们还是出去了。' },
                    { en: 'She is smart; moreover, she is hardworking.', zh: '她聪明；而且，她很努力。' },
                    { en: 'I like sports, for example, basketball and tennis.', zh: '我喜欢运动，比如篮球和网球。' }
                ]
            }
        ],
        
        tips: [
            '💡 前面用句号或分号',
            '💡 后面用逗号',
            '💡 表示逻辑关系',
            '💡 比连词更正式'
        ]
    },
    
    'subject-clauses': {
        title: 'Subject Clauses (主语从句)',
        level: 'Advanced',
        category: '从句',
        
        overview: '主语从句在句中作主语。',
        
        rules: [
            {
                title: '1. 引导词',
                content: [
                    'that：That he is right is clear.',
                    'whether：Whether he will come is uncertain.',
                    '疑问词：What you said is true.'
                ]
            },
            {
                title: '2. It 作形式主语',
                content: [
                    'It + be + 形容词 + that从句',
                    '把长主语后移',
                    '例：It is clear that he is right.',
                    '比真正主语前置更常用'
                ]
            },
            {
                title: '3. 常见句型',
                content: [
                    'It is + 形容词 + that...',
                    'It is + 名词 + that...',
                    'It + 不及物动词 + that...',
                    '例：It is important that we study hard.'
                ]
            }
        ],
        
        examples: [
            {
                situation: '真正主语',
                sentences: [
                    { en: 'That he is honest is true.', zh: '他诚实是真的。' },
                    { en: 'What you said makes sense.', zh: '你说的有道理。' },
                    { en: 'Whether he will come is uncertain.', zh: '他是否会来还不确定。' }
                ]
            },
            {
                situation: 'It 作形式主语（更常用）',
                sentences: [
                    { en: 'It is clear that he is right.', zh: '很明显他是对的。' },
                    { en: 'It is important that we arrive on time.', zh: '我们准时到达很重要。' },
                    { en: 'It seems that he is busy.', zh: '似乎他很忙。' },
                    { en: 'It doesn\'t matter what you wear.', zh: '你穿什么不重要。' }
                ]
            }
        ],
        
        commonMistakes: [
            {
                wrong: 'It is important that we will study hard.',
                correct: 'It is important that we study hard.',
                explanation: 'important/necessary 等词后的 that 从句用虚拟语气 (should) + 动词原形'
            }
        ],
        
        tips: [
            '💡 that/whether/疑问词引导',
            '💡 常用 It 作形式主语',
            '💡 that 不可省略',
            '💡 注意虚拟语气'
        ]
    }
};

// 导出到全局
if (typeof window !== 'undefined') {
    window.GrammarPointsContent = GrammarPointsContent;
}
