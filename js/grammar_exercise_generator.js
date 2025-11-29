/**
 * 语法练习题生成引擎 v5.0
 * 基于 grammar_points_content.js 的内容自动生成练习题
 */

const GrammarExerciseGenerator = {
    /**
     * 为所有70个语法点生成练习题
     * @param {number} perGrammarPoint - 每个语法点生成的题目数量
     * @returns {Object} 生成结果统计
     */
    generateAllExercises(perGrammarPoint = 25) {
        console.log('🚀 开始生成练习题库...');
        const startTime = Date.now();
        
        const stats = {
            totalGenerated: 0,
            byGrammarPoint: {},
            byType: {
                'fill-in-blank': 0,
                'single-choice': 0,
                'error-correction': 0,
                'sentence-rewrite': 0,
                'translation': 0
            },
            errors: []
        };
        
        // 获取所有语法点
        const grammarLibrary = window.GrammarLibrary;
        if (!grammarLibrary) {
            console.error('❌ GrammarLibrary 未加载');
            return stats;
        }
        
        const allGrammarPoints = grammarLibrary.getAllGrammarPoints();
        console.log(`📚 找到 ${allGrammarPoints.length} 个语法点`);
        
        // 为每个语法点生成练习题
        allGrammarPoints.forEach((gp, index) => {
            try {
                const exercises = this.generateExercisesForGrammarPoint(
                    gp.id, 
                    perGrammarPoint
                );
                
                // 保存到数据库
                const savedCount = GrammarExerciseData.saveExercises(exercises);
                
                stats.totalGenerated += savedCount;
                stats.byGrammarPoint[gp.id] = savedCount;
                
                // 统计题型
                exercises.forEach(ex => {
                    if (stats.byType[ex.type] !== undefined) {
                        stats.byType[ex.type]++;
                    }
                });
                
                console.log(`✅ [${index + 1}/${allGrammarPoints.length}] ${gp.name}: 生成 ${savedCount} 题`);
            } catch (error) {
                console.error(`❌ 生成失败: ${gp.name}`, error);
                stats.errors.push({
                    grammarPoint: gp.id,
                    error: error.message
                });
            }
        });
        
        const endTime = Date.now();
        const duration = ((endTime - startTime) / 1000).toFixed(2);
        
        console.log('🎉 练习题库生成完成！');
        console.log(`📊 总计生成: ${stats.totalGenerated} 题`);
        console.log(`⏱️ 用时: ${duration} 秒`);
        console.log('📈 题型分布:', stats.byType);
        
        if (stats.errors.length > 0) {
            console.warn(`⚠️ ${stats.errors.length} 个语法点生成失败`);
        }
        
        return stats;
    },
    
    /**
     * 为指定语法点生成练习题
     * @param {string} grammarPointId - 语法点ID
     * @param {number} targetCount - 目标题目数量
     * @returns {Array} 练习题数组
     */
    generateExercisesForGrammarPoint(grammarPointId, targetCount = 25) {
        const exercises = [];
        
        // 获取语法点内容
        const grammarPoint = window.GrammarPointsContent[grammarPointId];
        const grammarMeta = window.GrammarLibrary.getGrammarPointById(grammarPointId);
        
        if (!grammarPoint || !grammarMeta) {
            console.warn(`⚠️ 找不到语法点: ${grammarPointId}`);
            return exercises;
        }
        
        // 题型分配比例
        const typeDistribution = {
            'fill-in-blank': Math.ceil(targetCount * 0.35),      // 35%
            'single-choice': Math.ceil(targetCount * 0.30),      // 30%
            'error-correction': Math.ceil(targetCount * 0.15),   // 15%
            'sentence-rewrite': Math.ceil(targetCount * 0.10),   // 10%
            'translation': Math.ceil(targetCount * 0.10)         // 10%
        };
        
        // 生成各种类型的题目
        try {
            // 1. 生成填空题
            const fillInBlanks = this.generateFillInBlankExercises(
                grammarPointId, 
                grammarPoint, 
                grammarMeta, 
                typeDistribution['fill-in-blank']
            );
            exercises.push(...fillInBlanks);
            
            // 2. 生成单选题
            const singleChoices = this.generateSingleChoiceExercises(
                grammarPointId, 
                grammarPoint, 
                grammarMeta, 
                typeDistribution['single-choice']
            );
            exercises.push(...singleChoices);
            
            // 3. 生成改错题
            const errorCorrections = this.generateErrorCorrectionExercises(
                grammarPointId, 
                grammarPoint, 
                grammarMeta, 
                typeDistribution['error-correction']
            );
            exercises.push(...errorCorrections);
            
            // 4. 生成句子改写题
            const sentenceRewrites = this.generateSentenceRewriteExercises(
                grammarPointId, 
                grammarPoint, 
                grammarMeta, 
                typeDistribution['sentence-rewrite']
            );
            exercises.push(...sentenceRewrites);
            
            // 5. 生成翻译题
            const translations = this.generateTranslationExercises(
                grammarPointId, 
                grammarPoint, 
                grammarMeta, 
                typeDistribution['translation']
            );
            exercises.push(...translations);
            
        } catch (error) {
            console.error(`生成 ${grammarPointId} 的练习题时出错:`, error);
        }
        
        return exercises;
    },
    
    /**
     * 生成填空题
     */
    generateFillInBlankExercises(grammarPointId, grammarPoint, grammarMeta, count) {
        const exercises = [];
        const examples = grammarPoint.examples || [];
        
        let generatedCount = 0;
        let exampleIndex = 0;
        
        while (generatedCount < count && examples.length > 0) {
            const exampleGroup = examples[exampleIndex % examples.length];
            const sentences = exampleGroup.sentences || [];
            
            sentences.forEach((sentence, sentenceIndex) => {
                if (generatedCount >= count) return;
                
                const enSentence = sentence.en;
                
                // 提取动词作为填空目标
                const verbMatch = enSentence.match(/\b(am|is|are|was|were|do|does|did|have|has|had|will|would|can|could|may|might|must|shall|should)\b|\b([a-z]+s|[a-z]+ed|[a-z]+ing)\b/i);
                
                if (verbMatch) {
                    const verb = verbMatch[0];
                    const baseForm = this.getBaseForm(verb);
                    const questionText = enSentence.replace(verb, `___ (${baseForm})`);
                    
                    exercises.push({
                        id: `ex_${grammarPointId}_fib_${generatedCount + 1}`,
                        grammarPointId: grammarPointId,
                        grammarPointName: grammarMeta.name,
                        category: grammarMeta.category,
                        level: grammarMeta.level,
                        type: 'fill-in-blank',
                        question: questionText,
                        blanks: [verb],
                        hints: [grammarMeta.category],
                        explanation: `正确答案是 "${verb}"。${sentence.zh}`,
                        relatedRule: grammarPoint.overview || '',
                        difficulty: this.calculateDifficulty(grammarMeta.level),
                        points: 10,
                        generatedFrom: 'example',
                        sourceIndex: exampleIndex * 100 + sentenceIndex,
                        createdAt: Date.now(),
                        tags: [grammarMeta.category, grammarMeta.level]
                    });
                    
                    generatedCount++;
                }
            });
            
            exampleIndex++;
            if (exampleIndex > examples.length * 3) break; // 防止无限循环
        }
        
        return exercises;
    },
    
    /**
     * 生成单选题
     */
    generateSingleChoiceExercises(grammarPointId, grammarPoint, grammarMeta, count) {
        const exercises = [];
        const examples = grammarPoint.examples || [];
        
        let generatedCount = 0;
        let exampleIndex = 0;
        
        while (generatedCount < count && examples.length > 0) {
            const exampleGroup = examples[exampleIndex % examples.length];
            const sentences = exampleGroup.sentences || [];
            
            sentences.forEach((sentence, sentenceIndex) => {
                if (generatedCount >= count) return;
                
                const enSentence = sentence.en;
                
                // 提取动词
                const verbMatch = enSentence.match(/\b(am|is|are|was|were|do|does|did|have|has|had|will|would|can|could|may|might|must|shall|should)\b|\b([a-z]+s|[a-z]+ed|[a-z]+ing)\b/i);
                
                if (verbMatch) {
                    const correctAnswer = verbMatch[0];
                    const questionText = enSentence.replace(correctAnswer, '___');
                    
                    // 生成干扰项
                    const options = this.generateOptions(correctAnswer, grammarPointId);
                    
                    // 随机排列选项
                    const shuffledOptions = this.shuffleArray(options);
                    const correctIndex = shuffledOptions.indexOf(correctAnswer);
                    const answerLetter = String.fromCharCode(65 + correctIndex); // A, B, C, D
                    
                    exercises.push({
                        id: `ex_${grammarPointId}_sc_${generatedCount + 1}`,
                        grammarPointId: grammarPointId,
                        grammarPointName: grammarMeta.name,
                        category: grammarMeta.category,
                        level: grammarMeta.level,
                        type: 'single-choice',
                        question: questionText,
                        options: shuffledOptions,
                        correctAnswer: answerLetter,
                        explanation: `正确答案是 "${correctAnswer}"。${sentence.zh}`,
                        relatedRule: grammarPoint.overview || '',
                        difficulty: this.calculateDifficulty(grammarMeta.level),
                        points: 10,
                        generatedFrom: 'example',
                        sourceIndex: exampleIndex * 100 + sentenceIndex,
                        createdAt: Date.now(),
                        tags: [grammarMeta.category, grammarMeta.level]
                    });
                    
                    generatedCount++;
                }
            });
            
            exampleIndex++;
            if (exampleIndex > examples.length * 3) break;
        }
        
        return exercises;
    },
    
    /**
     * 生成改错题
     */
    generateErrorCorrectionExercises(grammarPointId, grammarPoint, grammarMeta, count) {
        const exercises = [];
        const commonMistakes = grammarPoint.commonMistakes || [];
        
        commonMistakes.forEach((mistake, index) => {
            if (exercises.length >= count) return;
            
            exercises.push({
                id: `ex_${grammarPointId}_ec_${index + 1}`,
                grammarPointId: grammarPointId,
                grammarPointName: grammarMeta.name,
                category: grammarMeta.category,
                level: grammarMeta.level,
                type: 'error-correction',
                question: `找出并改正错误：\n${mistake.wrong}`,
                wrongSentence: mistake.wrong,
                correctSentence: mistake.correct,
                errorType: mistake.explanation || '语法错误',
                explanation: mistake.explanation || '',
                relatedRule: grammarPoint.overview || '',
                difficulty: this.calculateDifficulty(grammarMeta.level) + 1,
                points: 15,
                generatedFrom: 'commonMistake',
                sourceIndex: index,
                createdAt: Date.now(),
                tags: [grammarMeta.category, grammarMeta.level, '改错']
            });
        });
        
        return exercises;
    },
    
    /**
     * 生成句子改写题
     */
    generateSentenceRewriteExercises(grammarPointId, grammarPoint, grammarMeta, count) {
        const exercises = [];
        const examples = grammarPoint.examples || [];
        
        let generatedCount = 0;
        
        examples.forEach((exampleGroup, groupIndex) => {
            if (generatedCount >= count) return;
            
            const sentences = exampleGroup.sentences || [];
            
            sentences.forEach((sentence, sentenceIndex) => {
                if (generatedCount >= count) return;
                
                // 根据语法点类型生成不同的改写指令
                const rewriteTask = this.generateRewriteInstruction(grammarPointId, sentence.en);
                
                if (rewriteTask) {
                    exercises.push({
                        id: `ex_${grammarPointId}_sr_${generatedCount + 1}`,
                        grammarPointId: grammarPointId,
                        grammarPointName: grammarMeta.name,
                        category: grammarMeta.category,
                        level: grammarMeta.level,
                        type: 'sentence-rewrite',
                        question: `${rewriteTask.instruction}\n原句: ${sentence.en}`,
                        originalSentence: sentence.en,
                        rewriteInstruction: rewriteTask.instruction,
                        rewriteAnswer: rewriteTask.answer,
                        explanation: `改写后：${rewriteTask.answer}`,
                        relatedRule: grammarPoint.overview || '',
                        difficulty: this.calculateDifficulty(grammarMeta.level) + 1,
                        points: 15,
                        generatedFrom: 'example',
                        sourceIndex: groupIndex * 100 + sentenceIndex,
                        createdAt: Date.now(),
                        tags: [grammarMeta.category, grammarMeta.level, '改写']
                    });
                    
                    generatedCount++;
                }
            });
        });
        
        return exercises;
    },
    
    /**
     * 生成翻译题
     */
    generateTranslationExercises(grammarPointId, grammarPoint, grammarMeta, count) {
        const exercises = [];
        const examples = grammarPoint.examples || [];
        
        let generatedCount = 0;
        let exampleIndex = 0;
        
        while (generatedCount < count && examples.length > 0) {
            const exampleGroup = examples[exampleIndex % examples.length];
            const sentences = exampleGroup.sentences || [];
            
            sentences.forEach((sentence, sentenceIndex) => {
                if (generatedCount >= count) return;
                
                exercises.push({
                    id: `ex_${grammarPointId}_tr_${generatedCount + 1}`,
                    grammarPointId: grammarPointId,
                    grammarPointName: grammarMeta.name,
                    category: grammarMeta.category,
                    level: grammarMeta.level,
                    type: 'translation',
                    question: `翻译成英文：\n${sentence.zh}`,
                    sourceText: sentence.zh,
                    targetText: sentence.en,
                    sourceLanguage: 'zh',
                    targetLanguage: 'en',
                    explanation: `参考答案：${sentence.en}`,
                    relatedRule: grammarPoint.overview || '',
                    difficulty: this.calculateDifficulty(grammarMeta.level) + 1,
                    points: 15,
                    generatedFrom: 'example',
                    sourceIndex: exampleIndex * 100 + sentenceIndex,
                    createdAt: Date.now(),
                    tags: [grammarMeta.category, grammarMeta.level, '翻译']
                });
                
                generatedCount++;
            });
            
            exampleIndex++;
            if (exampleIndex > examples.length * 3) break;
        }
        
        return exercises;
    },
    
    // ========================================
    // 辅助方法
    // ========================================
    
    /**
     * 获取动词的基本形式
     */
    getBaseForm(verb) {
        // 简化版本，实际可以更复杂
        const irregularVerbs = {
            'am': 'be', 'is': 'be', 'are': 'be',
            'was': 'be', 'were': 'be',
            'does': 'do', 'did': 'do',
            'has': 'have', 'had': 'have',
            'goes': 'go', 'went': 'go'
        };
        
        if (irregularVerbs[verb.toLowerCase()]) {
            return irregularVerbs[verb.toLowerCase()];
        }
        
        // 去掉 -s, -ed, -ing
        let base = verb.toLowerCase();
        if (base.endsWith('s')) base = base.slice(0, -1);
        if (base.endsWith('ed')) base = base.slice(0, -2);
        if (base.endsWith('ing')) base = base.slice(0, -3);
        
        return base;
    },
    
    /**
     * 生成选项（单选题的干扰项）
     */
    generateOptions(correctAnswer, grammarPointId) {
        const options = [correctAnswer];
        
        // 根据语法点生成相关的干扰项
        if (grammarPointId.includes('present-simple')) {
            options.push('go', 'goes', 'going', 'went');
        } else if (grammarPointId.includes('present-continuous')) {
            options.push('doing', 'do', 'does', 'did');
        } else if (grammarPointId.includes('past')) {
            options.push('went', 'go', 'going', 'gone');
        } else {
            // 通用干扰项
            options.push('go', 'goes', 'went', 'going');
        }
        
        // 去重并只保留4个选项
        const uniqueOptions = [...new Set(options)].slice(0, 4);
        
        // 如果不足4个，补充通用选项
        while (uniqueOptions.length < 4) {
            const fillers = ['do', 'be', 'have', 'will', 'can', 'would', 'should'];
            const randomFiller = fillers[Math.floor(Math.random() * fillers.length)];
            if (!uniqueOptions.includes(randomFiller)) {
                uniqueOptions.push(randomFiller);
            }
        }
        
        return uniqueOptions;
    },
    
    /**
     * 随机打乱数组
     */
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    },
    
    /**
     * 生成改写指令
     */
    generateRewriteInstruction(grammarPointId, sentence) {
        // 根据语法点类型生成改写任务
        if (grammarPointId.includes('present-simple')) {
            if (sentence.includes('I ')) {
                return {
                    instruction: '改写为第三人称单数（He/She）',
                    answer: sentence.replace('I ', 'He ').replace('I\'m', 'He is')
                };
            }
        } else if (grammarPointId.includes('present-continuous')) {
            return {
                instruction: '改写为一般现在时',
                answer: sentence.replace(/am\/is\/are \w+ing/g, 'do')
            };
        }
        
        // 通用改写任务
        return {
            instruction: '改写为否定句',
            answer: sentence.replace('.', ' not.')
        };
    },
    
    /**
     * 计算难度系数
     */
    calculateDifficulty(level) {
        const difficultyMap = {
            'Elementary': 1,
            'Intermediate': 3,
            'Advanced': 5
        };
        return difficultyMap[level] || 2;
    }
};

// 暴露到全局作用域
window.GrammarExerciseGenerator = GrammarExerciseGenerator;

// 模块加载确认
console.log('✅ GrammarExerciseGenerator 模块已加载');
console.log('✅ GrammarExerciseGenerator 已暴露到 window 对象');
