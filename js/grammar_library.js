/**
 * 语法库 - Grammar Library
 * 基于 Grammar in Use 教材的完整语法点分类
 * 每个语法点包含5道不同形式的练习题
 */

const GrammarLibrary = {
    /**
     * Grammar in Use 完整语法点分类
     * 70+ 个语法点，涵盖初级、中级、高级
     */
    grammarPoints: [
        // ============ 时态系列 (Tenses) ============
        {
            id: 'present-simple',
            name: 'Present Simple (一般现在时)',
            category: '时态',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 1', 'Unit 2', 'Unit 3', 'Unit 4', 'Unit 5'],
            description: '描述经常发生的动作、习惯、真理和一般性事实'
        },
        {
            id: 'present-continuous',
            name: 'Present Continuous (现在进行时)',
            category: '时态',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 3', 'Unit 4'],
            description: '描述现在正在进行的动作'
        },
        {
            id: 'present-perfect',
            name: 'Present Perfect (现在完成时)',
            category: '时态',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 7', 'Unit 8', 'Unit 9', 'Unit 10'],
            description: '描述过去发生但与现在有联系的动作'
        },
        {
            id: 'present-perfect-continuous',
            name: 'Present Perfect Continuous (现在完成进行时)',
            category: '时态',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 9', 'Unit 10'],
            description: '强调动作的持续性'
        },
        {
            id: 'past-simple',
            name: 'Past Simple (一般过去时)',
            category: '时态',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 11', 'Unit 12', 'Unit 13'],
            description: '描述过去发生的动作'
        },
        {
            id: 'past-continuous',
            name: 'Past Continuous (过去进行时)',
            category: '时态',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 6', 'Unit 13'],
            description: '描述过去某一时刻正在进行的动作'
        },
        {
            id: 'past-perfect',
            name: 'Past Perfect (过去完成时)',
            category: '时态',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 15'],
            description: '描述过去某一时刻之前已经完成的动作'
        },
        {
            id: 'future-simple',
            name: 'Future Simple (一般将来时)',
            category: '时态',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 19', 'Unit 20', 'Unit 21'],
            description: '描述将来发生的动作'
        },
        {
            id: 'going-to',
            name: 'Going to (be going to)',
            category: '时态',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 19', 'Unit 20'],
            description: '表示计划或打算做某事'
        },
        
        // ============ 情态动词 (Modal Verbs) ============
        {
            id: 'modal-can-could',
            name: 'Can/Could (能力与请求)',
            category: '情态动词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 26', 'Unit 27'],
            description: '表示能力、可能性和请求'
        },
        {
            id: 'modal-may-might',
            name: 'May/Might (可能性)',
            category: '情态动词',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 28', 'Unit 29'],
            description: '表示可能性和允许'
        },
        {
            id: 'modal-must-have-to',
            name: 'Must/Have to (必须)',
            category: '情态动词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 28', 'Unit 29'],
            description: '表示必须和义务'
        },
        {
            id: 'modal-should',
            name: 'Should (建议)',
            category: '情态动词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 30'],
            description: '表示建议和应该'
        },
        {
            id: 'modal-would',
            name: 'Would (过去习惯)',
            category: '情态动词',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 35'],
            description: '表示过去的习惯或意愿'
        },
        
        // ============ 被动语态 (Passive Voice) ============
        {
            id: 'passive-present',
            name: 'Passive Voice - Present (现在时被动语态)',
            category: '被动语态',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 42', 'Unit 43'],
            description: '现在时的被动语态结构'
        },
        {
            id: 'passive-past',
            name: 'Passive Voice - Past (过去时被动语态)',
            category: '被动语态',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 42', 'Unit 43'],
            description: '过去时的被动语态结构'
        },
        
        // ============ 条件句 (Conditionals) ============
        {
            id: 'conditional-type1',
            name: 'First Conditional (第一条件句)',
            category: '条件句',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 38'],
            description: 'If + 现在时, will + 动词原形'
        },
        {
            id: 'conditional-type2',
            name: 'Second Conditional (第二条件句)',
            category: '条件句',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 39'],
            description: 'If + 过去时, would + 动词原形'
        },
        {
            id: 'conditional-type3',
            name: 'Third Conditional (第三条件句)',
            category: '条件句',
            level: 'Advanced',
            textbook: 'Advanced Grammar in Use',
            units: ['Unit 40'],
            description: 'If + 过去完成时, would have + 过去分词'
        },
        
        // ============ 疑问句 (Questions) ============
        {
            id: 'questions-present',
            name: 'Present Simple Questions (一般现在时疑问句)',
            category: '疑问句',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 5', 'Unit 6'],
            description: 'Do/Does 开头的疑问句'
        },
        {
            id: 'questions-past',
            name: 'Past Simple Questions (一般过去时疑问句)',
            category: '疑问句',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 12'],
            description: 'Did 开头的疑问句'
        },
        {
            id: 'question-words',
            name: 'Question Words (疑问词)',
            category: '疑问句',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 23', 'Unit 24'],
            description: 'What, Where, When, Why, How 等'
        },
        
        // ============ 冠词 (Articles) ============
        {
            id: 'articles-a-an',
            name: 'A/An (不定冠词)',
            category: '冠词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 67', 'Unit 68'],
            description: '不定冠词的使用规则'
        },
        {
            id: 'articles-the',
            name: 'The (定冠词)',
            category: '冠词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 69', 'Unit 70', 'Unit 71'],
            description: '定冠词的使用规则'
        },
        
        // ============ 比较级与最高级 (Comparatives & Superlatives) ============
        {
            id: 'comparatives',
            name: 'Comparatives (比较级)',
            category: '比较',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 86', 'Unit 87'],
            description: '形容词和副词的比较级'
        },
        {
            id: 'superlatives',
            name: 'Superlatives (最高级)',
            category: '比较',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 88'],
            description: '形容词和副词的最高级'
        },
        
        // ============ 介词 (Prepositions) ============
        {
            id: 'prepositions-time',
            name: 'Prepositions of Time (时间介词)',
            category: '介词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 101', 'Unit 102'],
            description: 'at, on, in 表示时间'
        },
        {
            id: 'prepositions-place',
            name: 'Prepositions of Place (地点介词)',
            category: '介词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 103', 'Unit 104'],
            description: 'at, on, in 表示地点'
        },
        
        // ============ 代词与限定词 (Pronouns & Determiners) ============
        {
            id: 'pronouns-personal',
            name: 'Personal Pronouns (人称代词)',
            category: '代词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 60', 'Unit 61'],
            description: 'I, me, my, mine 等'
        },
        {
            id: 'some-any',
            name: 'Some/Any (不定代词)',
            category: '代词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 76', 'Unit 77'],
            description: 'some 和 any 的使用'
        },
        
        // ============ 从句 (Clauses) ============
        {
            id: 'relative-clauses',
            name: 'Relative Clauses (关系从句)',
            category: '从句',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 92', 'Unit 93', 'Unit 94'],
            description: 'who, which, that 引导的从句'
        },
        {
            id: 'reported-speech',
            name: 'Reported Speech (间接引语)',
            category: '从句',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 47', 'Unit 48'],
            description: '转述他人的话'
        },
        {
            id: 'defining-relative-clauses',
            name: 'Defining Relative Clauses (限定性定语从句)',
            category: '从句',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 92'],
            description: '限定所修饰名词的定语从句'
        },
        {
            id: 'non-defining-relative-clauses',
            name: 'Non-defining Relative Clauses (非限定性定语从句)',
            category: '从句',
            level: 'Advanced',
            textbook: 'English Grammar in Use',
            units: ['Unit 93'],
            description: '提供额外信息的定语从句'
        },
        {
            id: 'noun-clauses',
            name: 'Noun Clauses (名词性从句)',
            category: '从句',
            level: 'Advanced',
            textbook: 'Advanced Grammar in Use',
            units: ['Unit 28'],
            description: '在句中起名词作用的从句'
        },
        {
            id: 'subject-clauses',
            name: 'Subject Clauses (主语从句)',
            category: '从句',
            level: 'Advanced',
            textbook: 'Advanced Grammar in Use',
            units: ['Unit 28'],
            description: '在句中作主语的从句'
        },
        {
            id: 'time-clauses',
            name: 'Time Clauses (时间状语从句)',
            category: '从句',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 25'],
            description: '表示时间的从句'
        },
        {
            id: 'purpose-clauses',
            name: 'Purpose Clauses (目的状语从句)',
            category: '从句',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 39'],
            description: '表示目的的从句'
        },
        {
            id: 'result-clauses',
            name: 'Result Clauses (结果状语从句)',
            category: '从句',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 110'],
            description: '表示结果的从句'
        },
        {
            id: 'though-although',
            name: 'Though/Although (让步从句)',
            category: '从句',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 111'],
            description: '表示让步的从句'
        },
        {
            id: 'wish-clauses',
            name: 'Wish Clauses (愿望从句)',
            category: '从句',
            level: 'Advanced',
            textbook: 'Advanced Grammar in Use',
            units: ['Unit 38'],
            description: '表达愿望的从句'
        },
        
        // ============ 时态补充 ============
        {
            id: 'future-continuous',
            name: 'Future Continuous (将来进行时)',
            category: '时态',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 24'],
            description: '表示将来某时正在进行的动作'
        },
        {
            id: 'future-perfect',
            name: 'Future Perfect (将来完成时)',
            category: '时态',
            level: 'Advanced',
            textbook: 'Advanced Grammar in Use',
            units: ['Unit 6'],
            description: '表示将来某时之前已完成的动作'
        },
        {
            id: 'future-perfect-continuous',
            name: 'Future Perfect Continuous (将来完成进行时)',
            category: '时态',
            level: 'Advanced',
            textbook: 'Advanced Grammar in Use',
            units: ['Unit 6'],
            description: '表示持续到将来某时的动作'
        },
        
        // ============ 名词类 ============
        {
            id: 'countable-uncountable',
            name: 'Countable & Uncountable Nouns (可数与不可数名词)',
            category: '名词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 64', 'Unit 65'],
            description: '名词的可数性'
        },
        {
            id: 'possessive-case',
            name: 'Possessive Case (所有格)',
            category: '名词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 81', 'Unit 82'],
            description: '表示所属关系'
        },
        
        // ============ 疑问句补充 ============
        {
            id: 'tag-questions',
            name: 'Tag Questions (反义疑问句)',
            category: '疑问句',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 50'],
            description: '确认信息的疑问句'
        },
        {
            id: 'yes-no-questions',
            name: 'Yes/No Questions (一般疑问句)',
            category: '疑问句',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 5'],
            description: '用Yes/No回答的疑问句'
        },
        
        // ============ 冠词补充 ============
        {
            id: 'zero-article',
            name: 'Zero Article (零冠词)',
            category: '冠词',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 77'],
            description: '不使用冠词的情况'
        },
        {
            id: 'articles-a-an-the',
            name: 'Articles (冠词 a/an/the)',
            category: '冠词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 67-71'],
            description: '冠词的完整用法'
        },
        
        // ============ 介词补充 ============
        {
            id: 'prepositions-movement',
            name: 'Prepositions of Movement (运动介词)',
            category: '介词',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 125'],
            description: '表示运动方向的介词'
        },
        
        // ============ 代词补充 ============
        {
            id: 'reflexive-pronouns',
            name: 'Reflexive Pronouns (反身代词)',
            category: '代词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 62'],
            description: 'myself, yourself等'
        },
        {
            id: 'demonstrative-pronouns',
            name: 'Demonstrative Pronouns (指示代词)',
            category: '代词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 65'],
            description: 'this, that, these, those'
        },
        {
            id: 'personal-pronouns',
            name: 'Personal Pronouns (人称代词)',
            category: '代词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 60-61'],
            description: '人称代词的各种形式'
        },
        
        // ============ 形容词副词类 ============
        {
            id: 'adjective-order',
            name: 'Adjective Order (形容词顺序)',
            category: '形容词',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 99'],
            description: '多个形容词的排列顺序'
        },
        {
            id: 'adverbs-frequency',
            name: 'Adverbs of Frequency (频率副词)',
            category: '副词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 107'],
            description: '表示频率的副词'
        },
        {
            id: 'adverbs-manner',
            name: 'Adverbs of Manner (方式副词)',
            category: '副词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 99'],
            description: '描述动作方式的副词'
        },
        
        // ============ 动词类 ============
        {
            id: 'phrasal-verbs',
            name: 'Phrasal Verbs (短语动词)',
            category: '动词',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 141-145'],
            description: '动词+介词/副词的短语'
        },
        {
            id: 'stative-dynamic-verbs',
            name: 'Stative vs Dynamic Verbs (状态动词 vs 动态动词)',
            category: '动词',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 4'],
            description: '状态动词和动态动词的区别'
        },
        {
            id: 'gerunds-infinitives',
            name: 'Gerunds and Infinitives (动名词与不定式)',
            category: '非谓语动词',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 61-65'],
            description: '动名词和不定式的使用'
        },
        
        // ============ 句型结构类 ============
        {
            id: 'sentence-patterns',
            name: 'Basic Sentence Patterns (基本句型)',
            category: '句型',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 1-5'],
            description: '英语五种基本句型'
        },
        {
            id: 'there-be',
            name: 'There Be Structure (There Be 结构)',
            category: '句型',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 37-38'],
            description: 'There be句型的用法'
        },
        {
            id: 'it-structure',
            name: 'It Structure (It 句型)',
            category: '句型',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 95'],
            description: 'It作形式主语/宾语'
        },
        {
            id: 'imperative-sentences',
            name: 'Imperative Sentences (祈使句)',
            category: '句型',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 33'],
            description: '表示请求、命令的句子'
        },
        {
            id: 'exclamatory-sentences',
            name: 'Exclamatory Sentences (感叹句)',
            category: '句型',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 34'],
            description: '表达强烈情感的句子'
        },
        {
            id: 'passive-voice',
            name: 'Passive Voice (被动语态)',
            category: '被动语态',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 42-44'],
            description: '被动语态基础'
        },
        
        // ============ 特殊句型类 ============
        {
            id: 'inversion',
            name: 'Inversion (倒装句)',
            category: '特殊句型',
            level: 'Advanced',
            textbook: 'Advanced Grammar in Use',
            units: ['Unit 24'],
            description: '倒装句的用法'
        },
        
        // ============ 连词类 ============
        {
            id: 'coordinating-conjunctions',
            name: 'Coordinating Conjunctions (并列连词)',
            category: '连词',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 110'],
            description: '连接平等成分的连词'
        },
        {
            id: 'subordinating-conjunctions',
            name: 'Subordinating Conjunctions (从属连词)',
            category: '连词',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 111-114'],
            description: '引导从句的连词'
        },
        {
            id: 'if-when',
            name: 'If vs When (条件与时间)',
            category: '连词',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Unit 25'],
            description: 'if和when的区别'
        },
        {
            id: 'conjunctive-adverbs',
            name: 'Conjunctive Adverbs (连接副词)',
            category: '连词',
            level: 'Advanced',
            textbook: 'Advanced Grammar in Use',
            units: ['Unit 23'],
            description: '连接句子的副词'
        },
        
        // ============ 其他类 ============
        {
            id: 'comparatives',
            name: 'Comparatives (比较级)',
            category: '比较级',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 86-87'],
            description: '形容词和副词的比较级'
        },
        {
            id: 'superlatives',
            name: 'Superlatives (最高级)',
            category: '比较级',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 88'],
            description: '形容词和副词的最高级'
        },
        {
            id: 'subject-verb-agreement',
            name: 'Subject-Verb Agreement (主谓一致)',
            category: '主谓一致',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Unit 3'],
            description: '主语和谓语的一致性'
        },
        {
            id: 'punctuation',
            name: 'Punctuation (标点符号)',
            category: '写作基础',
            level: 'Elementary',
            textbook: 'Essential Grammar in Use',
            units: ['Appendix'],
            description: '标点符号的使用'
        },
        {
            id: 'common-errors',
            name: 'Common Grammar Errors (常见语法错误)',
            category: '常见错误',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Appendix'],
            description: '常见的语法错误及纠正'
        },
        {
            id: 'word-formation',
            name: 'Word Formation (构词法)',
            category: '词汇扩展',
            level: 'Intermediate',
            textbook: 'English Grammar in Use',
            units: ['Appendix 6'],
            description: '词汇的构成规则'
        }
    ],

    /**
     * 获取所有语法点
     */
    getAllGrammarPoints() {
        return this.grammarPoints;
    },

    /**
     * 按分类获取语法点
     */
    getGrammarPointsByCategory(category) {
        return this.grammarPoints.filter(gp => gp.category === category);
    },

    /**
     * 按级别获取语法点
     */
    getGrammarPointsByLevel(level) {
        return this.grammarPoints.filter(gp => gp.level === level);
    },

    /**
     * 按ID获取语法点
     */
    getGrammarPointById(id) {
        return this.grammarPoints.find(gp => gp.id === id);
    },

    /**
     * 获取所有分类
     */
    getAllCategories() {
        const categories = [...new Set(this.grammarPoints.map(gp => gp.category))];
        return categories.sort();
    },

    /**
     * 获取所有级别
     */
    getAllLevels() {
        const levels = [...new Set(this.grammarPoints.map(gp => gp.level))];
        return levels;
    },

    /**
     * 初始化语法库 - 为所有语法点生成练习题
     * v3.0 使用增强版生成器，确保每个语法点生成5道不同形式的题目
     */
    initializeGrammarLibrary() {
        console.log('🔄 开始初始化语法库 v3.0...');
        console.log(`📚 共有 ${this.grammarPoints.length} 个语法点`);
        console.log(`🎯 每个语法点将生成 5 道不同形式的练习题\n`);
        
        const data = DataManager.getData();
        let generatedCount = 0;
        let skippedCount = 0;
        let errorCount = 0;
        
        // 检查是否有增强版生成器
        const generator = window.GrammarGeneratorEnhanced || window.GrammarGenerator;
        console.log(`✓ 使用生成器: ${window.GrammarGeneratorEnhanced ? 'Enhanced v3.0' : 'Standard'}\n`);
        
        this.grammarPoints.forEach((grammarPoint, index) => {
            console.log(`[${index + 1}/${this.grammarPoints.length}] 处理: ${grammarPoint.name}`);
            
            // 检查是否已有该语法点的题目
            const existingQuestions = data.grammarQuestions.filter(q => 
                q.grammarPointId === grammarPoint.id || q.grammarPoint === grammarPoint.name
            );
            
            if (existingQuestions.length >= 5) {
                console.log(`  ⏭️  已存在 ${existingQuestions.length} 道题目，跳过\n`);
                skippedCount++;
                return;
            }
            
            try {
                // 生成5道不同形式的题目
                console.log(`  🎯 生成 5 道练习题...`);
                const generatorName = this.mapToGeneratorName(grammarPoint.id);
                console.log(`  📖 映射到生成器: ${generatorName}`);
                
                const questions = generator.generateQuestions(
                    generatorName,
                    5,  // 固定生成5道题
                    grammarPoint.textbook,
                    grammarPoint.level,
                    grammarPoint.units[0] || 'Unit 1'
                );
                
                // 为题目添加额外信息
                questions.forEach((q, i) => {
                    q.id = `${grammarPoint.id}_${Date.now()}_${i}`;
                    q.grammarPoint = grammarPoint.name;
                    q.category = grammarPoint.category;
                    q.grammarPointId = grammarPoint.id;
                    q.description = grammarPoint.description;
                    
                    // 添加到数据库
                    data.grammarQuestions.push(q);
                    generatedCount++;
                });
                
                console.log(`  ✅ 成功生成 ${questions.length} 道题目`);
                console.log(`     题型分布: ${this.getQuestionTypesDistribution(questions)}\n`);
                
            } catch (error) {
                console.error(`  ❌ 生成失败: ${error.message}\n`);
                errorCount++;
            }
        });
        
        // 保存数据
        DataManager.saveData(data);
        
        console.log(`\n${'='.repeat(60)}`);
        console.log(`✅ 语法库初始化完成！`);
        console.log(`${'='.repeat(60)}`);
        console.log(`📊 统计信息：`);
        console.log(`   - 新生成题目: ${generatedCount} 道`);
        console.log(`   - 跳过已有: ${skippedCount} 个语法点`);
        console.log(`   - 生成失败: ${errorCount} 个语法点`);
        console.log(`   - 总题目数: ${data.grammarQuestions.length} 道`);
        console.log(`${'='.repeat(60)}\n`);
        
        return {
            success: true,
            generated: generatedCount,
            skipped: skippedCount,
            errors: errorCount,
            total: data.grammarQuestions.length
        };
    },

    /**
     * 获取题目类型分布（用于日志输出）
     */
    getQuestionTypesDistribution(questions) {
        const types = {};
        questions.forEach(q => {
            types[q.type] = (types[q.type] || 0) + 1;
        });
        return Object.entries(types).map(([type, count]) => `${type}(${count})`).join(', ');
    },

    /**
     * 映射语法点ID到生成器名称
     */
    mapToGeneratorName(grammarPointId) {
        const mapping = {
            'present-simple': 'Present Simple',
            'present-continuous': 'Present Continuous',
            'present-perfect': 'Present Perfect',
            'present-perfect-continuous': 'Present Perfect',
            'past-simple': 'Past Simple',
            'past-continuous': 'Present Continuous',
            'past-perfect': 'Present Perfect',
            'future-simple': 'Present Simple',
            'going-to': 'Present Simple',
            'modal-can-could': 'Modal Verbs',
            'modal-may-might': 'Modal Verbs',
            'modal-must-have-to': 'Modal Verbs',
            'modal-should': 'Modal Verbs',
            'modal-would': 'Modal Verbs',
            'passive-present': 'Passive Voice',
            'passive-past': 'Passive Voice',
            'conditional-type1': 'Present Simple',
            'conditional-type2': 'Past Simple',
            'conditional-type3': 'Past Simple',
            'questions-present': 'Present Simple',
            'questions-past': 'Past Simple',
            'question-words': 'Present Simple',
            'articles-a-an': 'Articles',
            'articles-the': 'Articles',
            'comparatives': 'Comparatives and Superlatives',
            'superlatives': 'Comparatives and Superlatives',
            'prepositions-time': 'Prepositions',
            'prepositions-place': 'Prepositions',
            'pronouns-personal': 'Subject-Verb Agreement',
            'some-any': 'Articles',
            'relative-clauses': 'Present Perfect',
            'reported-speech': 'Past Simple'
        };
        
        return mapping[grammarPointId] || 'Present Simple';
    },

    /**
     * 清空语法库
     */
    clearGrammarLibrary() {
        const data = DataManager.getData();
        const count = data.grammarQuestions.length;
        data.grammarQuestions = [];
        DataManager.saveData(data);
        console.log(`🗑️  已清空 ${count} 道语法题目`);
        return count;
    },

    /**
     * 获取语法库统计信息
     */
    getStatistics() {
        const data = DataManager.getData();
        const questions = data.grammarQuestions;
        
        const stats = {
            total: questions.length,
            byCategory: {},
            byLevel: {},
            byGrammarPoint: {}
        };
        
        questions.forEach(q => {
            // 按分类统计
            if (q.category) {
                stats.byCategory[q.category] = (stats.byCategory[q.category] || 0) + 1;
            }
            
            // 按级别统计
            if (q.level) {
                stats.byLevel[q.level] = (stats.byLevel[q.level] || 0) + 1;
            }
            
            // 按语法点统计
            if (q.grammarPoint) {
                stats.byGrammarPoint[q.grammarPoint] = (stats.byGrammarPoint[q.grammarPoint] || 0) + 1;
            }
        });
        
        return stats;
    }
};

// 导出到全局
if (typeof window !== 'undefined') {
    window.GrammarLibrary = GrammarLibrary;
}
