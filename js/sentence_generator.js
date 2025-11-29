// 例句生成模块 - Sentence Generator Module

const SentenceGenerator = {
    /**
     * 例句模板库
     * 按词性分类，每个词性有多个模板
     */
    templates: {
        noun: [
            'I have a {word}.',
            'This is a {word}.',
            'The {word} is very important.',
            'I like this {word}.',
            'There is a {word} on the table.',
            'My {word} is new.',
            'I need a {word}.',
            'The {word} is beautiful.',
            'I bought a {word} yesterday.',
            'This {word} belongs to me.',
            'The {word} is useful.',
            'I found a {word}.',
            'Look at this {word}!',
            'I want a new {word}.',
            'The {word} is expensive.',
            'We have many {word}s here.',
            'I see a {word}.',
            'This {word} is mine.',
            'The {word} is ready.',
            'I love my {word}.'
        ],
        verb: [
            'I {word} every day.',
            'She {word}s well.',
            'They {word} together.',
            'We should {word} more.',
            'He likes to {word}.',
            'I can {word} easily.',
            'Let\'s {word} now.',
            'I want to {word}.',
            'We need to {word}.',
            'They {word} quickly.',
            'I will {word} tomorrow.',
            'She will {word} later.',
            'We {word} at school.',
            'He {word}s carefully.',
            'I often {word}.',
            'Do you {word}?',
            'I {word} with my friends.',
            'She {word}s perfectly.',
            'They {word} happily.',
            'We must {word}.'
        ],
        adjective: [
            'It is very {word}.',
            'This looks {word}.',
            'The day is {word}.',
            'I feel {word} today.',
            'The weather is {word}.',
            'That sounds {word}.',
            'Everything seems {word}.',
            'She is {word}.',
            'The room is {word}.',
            'The food tastes {word}.',
            'The movie was {word}.',
            'The result is {word}.',
            'This is {word}.',
            'It feels {word}.',
            'The story is {word}.',
            'The view is {word}.',
            'This book is {word}.',
            'The music sounds {word}.',
            'Your idea is {word}.',
            'The answer is {word}.'
        ],
        adverb: [
            'He works {word}.',
            'She speaks {word}.',
            'They arrived {word}.',
            'I finished {word}.',
            'We walked {word}.',
            'She answered {word}.',
            'He drives {word}.',
            'They study {word}.',
            'I understood {word}.',
            'We moved {word}.',
            'She completed it {word}.',
            'He explained {word}.',
            'They listened {word}.',
            'I responded {word}.',
            'We progressed {word}.',
            'She reacted {word}.',
            'He performed {word}.',
            'They acted {word}.',
            'I solved it {word}.',
            'We changed {word}.'
        ]
    },

    /**
     * 特定单词的自定义模板
     * 针对常见单词提供更自然的例句
     */
    customTemplates: {
        // 常见名词
        'apple': ['I eat an apple every day.', 'Apples are good for health.', 'This apple is red and sweet.'],
        'book': ['I read a book yesterday.', 'This book is very interesting.', 'I bought a new book.'],
        'cat': ['I have a cute cat.', 'The cat is sleeping.', 'My cat likes fish.'],
        'dog': ['The dog is my best friend.', 'Dogs are loyal animals.', 'I walk my dog every morning.'],
        'water': ['I drink water every day.', 'Water is essential for life.', 'The water is clean and fresh.'],
        'food': ['I love Chinese food.', 'This food is delicious.', 'We need healthy food.'],
        
        // 常见动词
        'study': ['I study English every day.', 'She studies hard at school.', 'We study together.'],
        'eat': ['I eat breakfast at 7 AM.', 'She eats healthy food.', 'Let\'s eat dinner together.'],
        'play': ['I play basketball after school.', 'Children love to play games.', 'We play music together.'],
        'read': ['I read books before sleep.', 'She reads the newspaper daily.', 'Reading is a good habit.'],
        'write': ['I write in my diary.', 'She writes beautiful stories.', 'We write letters to friends.'],
        'run': ['I run every morning.', 'He runs very fast.', 'We run in the park.'],
        
        // 常见形容词
        'happy': ['I am very happy today.', 'She looks happy.', 'Happy people live longer.'],
        'beautiful': ['The flower is beautiful.', 'She has a beautiful smile.', 'The sunset is beautiful.'],
        'good': ['This is a good idea.', 'She is a good student.', 'Good morning!'],
        'big': ['This is a big house.', 'The elephant is very big.', 'I have a big dream.'],
        'small': ['The room is small but cozy.', 'I have a small pet.', 'Small things matter.'],
        'important': ['Education is important.', 'This is an important decision.', 'Time is important.']
    },

    /**
     * 根据单词生成例句
     * @param {string} word - 单词
     * @param {string} partOfSpeech - 词性 (noun/verb/adjective/adverb)
     * @param {number} count - 生成例句数量（默认3个）
     * @returns {array} - 例句数组
     */
    generateSentences(word, partOfSpeech, count = 3) {
        // 标准化词性
        const pos = this.normalizePartOfSpeech(partOfSpeech);
        
        // 检查是否有自定义模板
        if (this.customTemplates[word.toLowerCase()]) {
            const custom = this.customTemplates[word.toLowerCase()];
            return custom.slice(0, count);
        }

        // 获取对应词性的模板
        const templates = this.templates[pos] || this.templates['noun'];
        
        // 随机选择模板并生成例句
        const sentences = [];
        const usedIndexes = new Set();
        
        for (let i = 0; i < count; i++) {
            let randomIndex;
            // 确保不重复使用同一个模板
            do {
                randomIndex = Math.floor(Math.random() * templates.length);
            } while (usedIndexes.has(randomIndex) && usedIndexes.size < templates.length);
            
            usedIndexes.add(randomIndex);
            
            const template = templates[randomIndex];
            const sentence = this.fillTemplate(template, word, pos);
            sentences.push(sentence);
        }
        
        return sentences;
    },

    /**
     * 标准化词性
     */
    normalizePartOfSpeech(pos) {
        const mapping = {
            'n': 'noun',
            'noun': 'noun',
            'v': 'verb',
            'verb': 'verb',
            'adj': 'adjective',
            'adjective': 'adjective',
            'adv': 'adverb',
            'adverb': 'adverb'
        };
        
        return mapping[pos.toLowerCase()] || 'noun';
    },

    /**
     * 填充模板
     */
    fillTemplate(template, word, partOfSpeech) {
        let sentence = template;
        
        // 替换 {word}
        if (partOfSpeech === 'verb') {
            // 动词需要处理第三人称单数
            sentence = sentence.replace(/{word}s/g, this.getThirdPersonForm(word));
            sentence = sentence.replace(/{word}/g, word);
        } else if (partOfSpeech === 'noun') {
            // 名词需要处理复数
            sentence = sentence.replace(/{word}s/g, this.getPluralForm(word));
            sentence = sentence.replace(/{word}/g, word);
        } else {
            sentence = sentence.replace(/{word}/g, word);
        }
        
        return sentence;
    },

    /**
     * 获取动词的第三人称单数形式
     */
    getThirdPersonForm(verb) {
        // 简单规则：大部分动词加s
        if (verb.endsWith('s') || verb.endsWith('x') || 
            verb.endsWith('ch') || verb.endsWith('sh') ||
            verb.endsWith('o')) {
            return verb + 'es';
        } else if (verb.endsWith('y') && !'aeiou'.includes(verb[verb.length - 2])) {
            return verb.slice(0, -1) + 'ies';
        } else {
            return verb + 's';
        }
    },

    /**
     * 获取名词的复数形式
     */
    getPluralForm(noun) {
        // 简单规则：大部分名词加s
        if (noun.endsWith('s') || noun.endsWith('x') || 
            noun.endsWith('ch') || noun.endsWith('sh')) {
            return noun + 'es';
        } else if (noun.endsWith('y') && !'aeiou'.includes(noun[noun.length - 2])) {
            return noun.slice(0, -1) + 'ies';
        } else if (noun.endsWith('f')) {
            return noun.slice(0, -1) + 'ves';
        } else if (noun.endsWith('fe')) {
            return noun.slice(0, -2) + 'ves';
        } else {
            return noun + 's';
        }
    },

    /**
     * 批量生成例句
     * @param {array} words - 单词数组
     * @returns {array} - 带例句的单词数组
     */
    generateBatch(words) {
        return words.map(word => {
            if (!word.exampleSentence || word.exampleSentence.trim() === '') {
                // 🔥 v8.0.7: 只有当没有例句时才生成
                const sentences = this.generateSentences(word.word, word.partOfSpeech, 1);
                if (sentences.length > 0) {
                    word.exampleSentence = sentences[0];
                }
            }
            return word;
        });
    },

    /**
     * 为单个单词生成并添加例句
     */
    generateForWord(wordData) {
        if (!wordData.examples || wordData.examples.length === 0) {
            wordData.examples = this.generateSentences(wordData.word, wordData.partOfSpeech, 3);
        } else {
            // 补充缺失的例句
            while (wordData.examples.length < 3) {
                const newSentences = this.generateSentences(wordData.word, wordData.partOfSpeech, 3);
                wordData.examples.push(newSentences[wordData.examples.length]);
            }
        }
        return wordData;
    },

    /**
     * 根据中文释义优化例句（可选功能）
     * 使例句更贴合单词的实际含义
     */
    generateContextualSentences(word, partOfSpeech, meaning, count = 3) {
        // 基础生成
        let sentences = this.generateSentences(word, partOfSpeech, count);
        
        // 根据释义优化（这里可以添加更智能的逻辑）
        // 例如：如果释义包含"快乐"，尽量选择正面的例句
        
        return sentences;
    },

    /**
     * 验证例句质量
     */
    validateSentence(sentence, word) {
        // 检查例句是否包含单词
        const lowerSentence = sentence.toLowerCase();
        const lowerWord = word.toLowerCase();
        
        if (!lowerSentence.includes(lowerWord)) {
            return false;
        }
        
        // 检查例句长度（至少5个单词）
        const wordCount = sentence.split(/\s+/).length;
        if (wordCount < 5) {
            return false;
        }
        
        // 检查是否以句号或感叹号结尾
        if (!sentence.endsWith('.') && !sentence.endsWith('!') && !sentence.endsWith('?')) {
            return false;
        }
        
        return true;
    }
};

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SentenceGenerator;
}
