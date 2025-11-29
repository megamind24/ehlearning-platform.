/**
 * 语法练习逻辑引擎 v5.0
 * 负责答案检查、即时反馈、智能推荐等核心逻辑
 */

const GrammarExerciseEngine = {
    /**
     * 获取推荐练习题
     * @param {string} studentId - 学生ID
     * @param {string} grammarPointId - 语法点ID
     * @param {number} count - 推荐数量
     * @returns {Array} 推荐的练习题数组
     */
    getRecommendedExercises(studentId, grammarPointId, count = 10) {
        // 获取该语法点的所有练习题
        const allExercises = GrammarExerciseData.getExercisesByGrammarPoint(grammarPointId);
        
        if (allExercises.length === 0) {
            return [];
        }
        
        // 获取学生已完成的练习记录
        const records = GrammarExerciseData.getRecordsByStudentAndGrammarPoint(
            studentId, 
            grammarPointId
        );
        
        // 获取已完成的练习题ID
        const completedIds = new Set(records.map(r => r.exerciseId));
        
        // 获取学生进度
        const progress = GrammarExerciseData.getProgress(studentId, grammarPointId);
        
        // 未完成的练习题
        const uncompletedExercises = allExercises.filter(ex => !completedIds.has(ex.id));
        
        // 如果有未完成的，优先推荐
        if (uncompletedExercises.length > 0) {
            return this.selectExercisesByStrategy(
                uncompletedExercises, 
                progress, 
                records,
                count
            );
        }
        
        // 如果全部完成，推荐错题复习
        const wrongExercises = this.getWrongExercises(records, allExercises);
        if (wrongExercises.length > 0) {
            return wrongExercises.slice(0, count);
        }
        
        // 随机推荐
        return this.shuffleArray(allExercises).slice(0, count);
    },
    
    /**
     * 根据策略选择练习题
     * @param {Array} exercises - 可选练习题
     * @param {Object} progress - 学生进度
     * @param {Array} records - 历史记录
     * @param {number} count - 数量
     * @returns {Array} 选中的练习题
     */
    selectExercisesByStrategy(exercises, progress, records, count) {
        let selected = [];
        
        if (!progress || progress.totalExercises === 0) {
            // 首次学习：从简单的题型开始
            const easyTypes = ['fill-in-blank', 'single-choice'];
            const easyExercises = exercises.filter(ex => easyTypes.includes(ex.type));
            
            selected = easyExercises.length > 0 
                ? this.shuffleArray(easyExercises).slice(0, count)
                : this.shuffleArray(exercises).slice(0, count);
        } else if (progress.accuracy < 40) {
            // 正确率低：推荐简单题和已错题的同类型题
            selected = exercises
                .filter(ex => ex.difficulty <= 2)
                .slice(0, count);
        } else if (progress.accuracy < 70) {
            // 正确率中等：平衡各种题型
            const typeBalance = {};
            exercises.forEach(ex => {
                if (!typeBalance[ex.type]) typeBalance[ex.type] = [];
                typeBalance[ex.type].push(ex);
            });
            
            Object.values(typeBalance).forEach(typeExercises => {
                const take = Math.ceil(count / Object.keys(typeBalance).length);
                selected.push(...this.shuffleArray(typeExercises).slice(0, take));
            });
            
            selected = selected.slice(0, count);
        } else {
            // 正确率高：推荐难题和综合题
            selected = exercises
                .filter(ex => ex.difficulty >= 3 || ex.type === 'sentence-rewrite' || ex.type === 'translation')
                .slice(0, count);
            
            // 如果难题不够，补充其他题
            if (selected.length < count) {
                const remaining = exercises.filter(ex => !selected.includes(ex));
                selected.push(...remaining.slice(0, count - selected.length));
            }
        }
        
        return selected;
    },
    
    /**
     * 获取错题
     * @param {Array} records - 历史记录
     * @param {Array} allExercises - 所有练习题
     * @returns {Array} 错题数组
     */
    getWrongExercises(records, allExercises) {
        const wrongIds = records
            .filter(r => !r.isCorrect)
            .map(r => r.exerciseId);
        
        return allExercises.filter(ex => wrongIds.includes(ex.id));
    },
    
    /**
     * 检查答案
     * @param {string} exerciseId - 练习题ID
     * @param {string} studentAnswer - 学生答案
     * @returns {Object} 检查结果 {isCorrect, feedback, correctAnswer}
     */
    checkAnswer(exerciseId, studentAnswer) {
        const exercise = GrammarExerciseData.getExerciseById(exerciseId);
        
        if (!exercise) {
            return {
                isCorrect: false,
                feedback: '练习题不存在',
                correctAnswer: ''
            };
        }
        
        // 标准化答案
        const normalized = this.normalizeAnswer(studentAnswer);
        
        let isCorrect = false;
        let correctAnswer = '';
        
        switch (exercise.type) {
            case 'fill-in-blank':
                correctAnswer = exercise.blanks[0];
                isCorrect = this.checkFillInBlank(normalized, exercise.blanks);
                break;
                
            case 'single-choice':
                correctAnswer = exercise.correctAnswer;
                isCorrect = normalized.toUpperCase() === exercise.correctAnswer.toUpperCase();
                break;
                
            case 'error-correction':
                correctAnswer = exercise.correctSentence;
                isCorrect = this.checkErrorCorrection(normalized, exercise.correctSentence);
                break;
                
            case 'sentence-rewrite':
                correctAnswer = exercise.rewriteAnswer;
                isCorrect = this.checkSentenceRewrite(normalized, exercise.rewriteAnswer);
                break;
                
            case 'translation':
                correctAnswer = exercise.targetText;
                isCorrect = this.checkTranslation(normalized, exercise.targetText);
                break;
        }
        
        const feedback = this.getFeedback(exercise, studentAnswer, isCorrect);
        
        return {
            isCorrect,
            feedback,
            correctAnswer,
            explanation: exercise.explanation
        };
    },
    
    /**
     * 检查填空题答案
     */
    checkFillInBlank(studentAnswer, correctBlanks) {
        const normalized = studentAnswer.toLowerCase().trim();
        return correctBlanks.some(blank => 
            normalized === blank.toLowerCase().trim()
        );
    },
    
    /**
     * 检查改错题答案
     */
    checkErrorCorrection(studentAnswer, correctSentence) {
        const normalizedStudent = studentAnswer.toLowerCase().replace(/[.,!?;:]/g, '').trim();
        const normalizedCorrect = correctSentence.toLowerCase().replace(/[.,!?;:]/g, '').trim();
        
        // 计算相似度
        const similarity = this.calculateSimilarity(normalizedStudent, normalizedCorrect);
        return similarity >= 0.8; // 80% 相似度即可
    },
    
    /**
     * 检查句子改写答案
     */
    checkSentenceRewrite(studentAnswer, correctAnswer) {
        const normalizedStudent = studentAnswer.toLowerCase().replace(/[.,!?;:]/g, '').trim();
        const normalizedCorrect = correctAnswer.toLowerCase().replace(/[.,!?;:]/g, '').trim();
        
        const similarity = this.calculateSimilarity(normalizedStudent, normalizedCorrect);
        return similarity >= 0.75; // 75% 相似度
    },
    
    /**
     * 检查翻译题答案
     */
    checkTranslation(studentAnswer, correctAnswer) {
        const normalizedStudent = studentAnswer.toLowerCase().replace(/[.,!?;:]/g, '').trim();
        const normalizedCorrect = correctAnswer.toLowerCase().replace(/[.,!?;:]/g, '').trim();
        
        const similarity = this.calculateSimilarity(normalizedStudent, normalizedCorrect);
        return similarity >= 0.7; // 70% 相似度
    },
    
    /**
     * 计算字符串相似度（简化版Levenshtein距离）
     */
    calculateSimilarity(str1, str2) {
        if (str1 === str2) return 1.0;
        if (str1.length === 0 || str2.length === 0) return 0.0;
        
        const longer = str1.length > str2.length ? str1 : str2;
        const shorter = str1.length > str2.length ? str2 : str1;
        
        // 计算包含关系
        if (longer.includes(shorter)) {
            return shorter.length / longer.length;
        }
        
        // 计算单词匹配度
        const words1 = str1.split(/\s+/);
        const words2 = str2.split(/\s+/);
        const matchedWords = words1.filter(w => words2.includes(w)).length;
        
        return matchedWords / Math.max(words1.length, words2.length);
    },
    
    /**
     * 标准化答案
     */
    normalizeAnswer(answer) {
        if (typeof answer !== 'string') return '';
        
        return answer
            .trim()
            .replace(/\s+/g, ' ')  // 多个空格替换为单个
            .replace(/['']/g, "'")  // 统一引号
            .replace(/[""]/g, '"');
    },
    
    /**
     * 获取即时反馈
     * @param {Object} exercise - 练习题
     * @param {string} studentAnswer - 学生答案
     * @param {boolean} isCorrect - 是否正确
     * @returns {string} 反馈信息
     */
    getFeedback(exercise, studentAnswer, isCorrect) {
        if (isCorrect) {
            const praises = [
                '✅ 回答正确！',
                '🎉 太棒了！',
                '👏 很好！',
                '💯 完全正确！',
                '⭐ 优秀！'
            ];
            return praises[Math.floor(Math.random() * praises.length)];
        } else {
            let feedback = '❌ 回答错误。';
            
            // 根据题型提供具体建议
            if (exercise.type === 'fill-in-blank') {
                feedback += '\n💡 提示：注意动词的时态和主谓一致。';
            } else if (exercise.type === 'error-correction') {
                feedback += '\n💡 提示：仔细检查语法规则和单词形式。';
            } else if (exercise.type === 'translation') {
                feedback += '\n💡 提示：注意句子结构和关键词的表达。';
            }
            
            return feedback;
        }
    },
    
    /**
     * 提交练习记录
     * @param {string} studentId - 学生ID
     * @param {string} exerciseId - 练习题ID
     * @param {string} studentAnswer - 学生答案
     * @param {number} timeSpent - 用时(秒)
     * @returns {Object} 提交结果
     */
    submitExerciseRecord(studentId, exerciseId, studentAnswer, timeSpent = 0) {
        // 检查答案
        const checkResult = this.checkAnswer(exerciseId, studentAnswer);
        
        // 获取练习题信息
        const exercise = GrammarExerciseData.getExerciseById(exerciseId);
        
        if (!exercise) {
            return {
                success: false,
                message: '练习题不存在'
            };
        }
        
        // 创建记录
        const record = {
            id: GrammarExerciseData.generateId('rec'),
            studentId: studentId,
            exerciseId: exerciseId,
            grammarPointId: exercise.grammarPointId,
            studentAnswer: studentAnswer,
            isCorrect: checkResult.isCorrect,
            score: checkResult.isCorrect ? exercise.points : 0,
            timeSpent: timeSpent,
            attemptNumber: this.getAttemptNumber(studentId, exerciseId),
            hintsUsed: 0,
            submittedAt: Date.now(),
            feedback: checkResult.feedback,
            mistakeAnalysis: checkResult.isCorrect ? null : this.analyzeMistake(exercise, studentAnswer)
        };
        
        // 保存记录
        const saved = GrammarExerciseData.saveRecord(record);
        
        if (saved) {
            // 更新学习进度
            this.updateProgress(studentId, exercise.grammarPointId);
        }
        
        return {
            success: saved,
            record: record,
            checkResult: checkResult
        };
    },
    
    /**
     * 获取尝试次数
     */
    getAttemptNumber(studentId, exerciseId) {
        const records = GrammarExerciseData.getAllRecords();
        const attempts = records.filter(r => 
            r.studentId === studentId && r.exerciseId === exerciseId
        );
        return attempts.length + 1;
    },
    
    /**
     * 错误分析
     * @param {Object} exercise - 练习题
     * @param {string} studentAnswer - 学生答案
     * @returns {string} 错误分析
     */
    analyzeMistake(exercise, studentAnswer) {
        let analysis = '';
        
        if (exercise.type === 'fill-in-blank') {
            analysis = `您填写的是 "${studentAnswer}"，正确答案是 "${exercise.blanks[0]}"。`;
            analysis += `\n💡 建议：复习 ${exercise.relatedRule}`;
        } else if (exercise.type === 'single-choice') {
            const correctOption = exercise.options[exercise.correctAnswer.charCodeAt(0) - 65];
            analysis = `您选择的是 ${studentAnswer}，正确答案是 ${exercise.correctAnswer} (${correctOption})。`;
        } else if (exercise.type === 'error-correction') {
            analysis = `正确的句子应该是：${exercise.correctSentence}`;
            analysis += `\n错误类型：${exercise.errorType}`;
        }
        
        return analysis;
    },
    
    /**
     * 更新学习进度
     * @param {string} studentId - 学生ID
     * @param {string} grammarPointId - 语法点ID
     */
    updateProgress(studentId, grammarPointId) {
        // 获取该学生在该语法点的所有记录
        const records = GrammarExerciseData.getRecordsByStudentAndGrammarPoint(
            studentId, 
            grammarPointId
        );
        
        if (records.length === 0) return;
        
        // 统计数据
        const totalExercises = new Set(records.map(r => r.exerciseId)).size;
        const correctCount = records.filter(r => r.isCorrect).length;
        const wrongCount = records.filter(r => !r.isCorrect).length;
        const accuracy = records.length > 0 ? (correctCount / records.length * 100).toFixed(1) : 0;
        
        // 计算掌握程度
        const masteryLevel = this.calculateMasteryLevel(parseFloat(accuracy), totalExercises);
        
        // 计算总用时
        const totalTimeSpent = records.reduce((sum, r) => sum + (r.timeSpent || 0), 0);
        const averageTimePerExercise = records.length > 0 ? totalTimeSpent / records.length : 0;
        
        // 识别薄弱点
        const weakPoints = this.identifyWeakPoints(records);
        
        // 生成推荐练习
        const recommendedExercises = this.generateRecommendations(
            studentId, 
            grammarPointId, 
            records
        );
        
        // 创建或更新进度
        const progress = {
            studentId: studentId,
            grammarPointId: grammarPointId,
            totalExercises: totalExercises,
            completedExercises: totalExercises,
            correctCount: correctCount,
            wrongCount: wrongCount,
            accuracy: parseFloat(accuracy),
            masteryLevel: masteryLevel,
            lastPracticeAt: Date.now(),
            totalTimeSpent: totalTimeSpent,
            averageTimePerExercise: averageTimePerExercise,
            weakPoints: weakPoints,
            recommendedExercises: recommendedExercises
        };
        
        GrammarExerciseData.saveProgress(progress);
    },
    
    /**
     * 计算掌握程度
     */
    calculateMasteryLevel(accuracy, totalExercises) {
        if (totalExercises === 0) return 'not-started';
        if (accuracy <= 40) return 'beginner';
        if (accuracy <= 70) return 'learning';
        if (accuracy <= 85) return 'good';
        return 'excellent';
    },
    
    /**
     * 识别薄弱点
     */
    identifyWeakPoints(records) {
        const weakPoints = [];
        
        // 按题型统计错误率
        const byType = {};
        records.forEach(r => {
            const exercise = GrammarExerciseData.getExerciseById(r.exerciseId);
            if (exercise) {
                if (!byType[exercise.type]) {
                    byType[exercise.type] = { total: 0, wrong: 0 };
                }
                byType[exercise.type].total++;
                if (!r.isCorrect) {
                    byType[exercise.type].wrong++;
                }
            }
        });
        
        // 找出错误率高的题型
        Object.entries(byType).forEach(([type, stats]) => {
            const errorRate = stats.wrong / stats.total;
            if (errorRate > 0.4) { // 错误率超过40%
                const typeNames = {
                    'fill-in-blank': '填空题',
                    'single-choice': '单选题',
                    'error-correction': '改错题',
                    'sentence-rewrite': '句子改写',
                    'translation': '翻译题'
                };
                weakPoints.push(typeNames[type] || type);
            }
        });
        
        return weakPoints;
    },
    
    /**
     * 生成推荐练习
     */
    generateRecommendations(studentId, grammarPointId, records) {
        // 获取错题
        const wrongRecords = records.filter(r => !r.isCorrect);
        const wrongExerciseIds = wrongRecords.map(r => r.exerciseId);
        
        // 获取该语法点的所有练习
        const allExercises = GrammarExerciseData.getExercisesByGrammarPoint(grammarPointId);
        
        // 未完成的练习
        const completedIds = new Set(records.map(r => r.exerciseId));
        const uncompletedExercises = allExercises.filter(ex => !completedIds.has(ex.id));
        
        // 推荐策略：错题 + 未完成的题
        const recommended = [
            ...wrongExerciseIds.slice(0, 3),
            ...uncompletedExercises.slice(0, 3).map(ex => ex.id)
        ];
        
        return recommended.slice(0, 5);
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
    }
};

// 暴露到全局作用域
window.GrammarExerciseEngine = GrammarExerciseEngine;

// 模块加载确认
console.log('✅ GrammarExerciseEngine 模块已加载');
console.log('✅ GrammarExerciseEngine 已暴露到 window 对象');
