// AI服务模块 - 智谱AI (GLM-4) 集成
// Version: v6.8 - AI智能补全

const AIService = {
    // API配置
    config: {
        apiKey: '', // 需要在设置中配置
        apiUrl: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
        model: 'glm-4-flash', // 使用flash版本，速度快且便宜
        maxRetries: 3,
        timeout: 30000
    },
    
    /**
     * 设置API密钥
     */
    setApiKey(apiKey) {
        this.config.apiKey = apiKey;
        // 保存到localStorage
        localStorage.setItem('aiApiKey', apiKey);
        console.log('✅ API密钥已保存');
    },
    
    /**
     * 获取API密钥
     */
    getApiKey() {
        if (!this.config.apiKey) {
            this.config.apiKey = localStorage.getItem('aiApiKey') || '';
        }
        return this.config.apiKey;
    },
    
    /**
     * 检查API密钥是否已配置
     */
    hasApiKey() {
        return !!this.getApiKey();
    },
    
    /**
     * 智能补全单个单词
     * @param {Object} word - 单词对象
     * @returns {Promise<Object>} 补全后的单词数据
     */
    async enhanceWord(word) {
        const apiKey = this.getApiKey();
        if (!apiKey) {
            throw new Error('未配置API密钥');
        }
        
        // 构建Prompt
        const prompt = this.buildWordPrompt(word);
        
        // 调用API
        const response = await this.callGLMAPI(prompt);
        
        // 解析响应
        return this.parseWordResponse(response, word);
    },
    
    /**
     * 批量智能补全
     * @param {Array} words - 单词数组
     * @param {Function} onProgress - 进度回调 (current, total, word)
     * @returns {Promise<Array>} 补全后的单词数组
     */
    async enhanceWordsBatch(words, onProgress) {
        const results = [];
        const total = words.length;
        
        for (let i = 0; i < words.length; i++) {
            const word = words[i];
            
            try {
                // 回调进度
                if (onProgress) {
                    onProgress(i + 1, total, word);
                }
                
                // 补全单词
                const enhanced = await this.enhanceWord(word);
                results.push(enhanced);
                
                // 避免频率限制，延迟一下
                if (i < words.length - 1) {
                    await this.delay(500); // 0.5秒延迟
                }
                
            } catch (error) {
                console.error(`补全单词失败: ${word.word}`, error);
                // 失败时保留原单词
                results.push({
                    ...word,
                    _error: error.message
                });
            }
        }
        
        return results;
    },
    
    /**
     * 构建单词补全Prompt
     */
    buildWordPrompt(word) {
        // 确定教材级别
        const level = this.determineLevel(word.level);
        
        // 分析缺失的字段
        const missing = [];
        if (!word.phonetic || word.phonetic === '/') missing.push('音标');
        if (!word.chineseMeaning || word.chineseMeaning.trim() === '') missing.push('中文释义');
        if (!word.exampleSentence || word.exampleSentence.trim() === '') missing.push('例句');
        if (!word.sentenceTranslation || word.sentenceTranslation.trim() === '') missing.push('例句翻译');
        
        return `你是一位专业的英语教师，请为以下单词补充完整的学习资料。

**单词信息**：
- 单词：${word.word}
- 词性：${word.partOfSpeech || '未知'}
- 中文释义：${word.chineseMeaning || ''}
- 教材级别：${level}

**需要补充的内容**：
${missing.join('、')}

**要求**：
1. 音标：使用国际音标(IPA)，英式或美式均可
2. 中文释义：准确的中文翻译，包括词性说明
3. 例句：提供1个例句，符合${level}难度，要有实用性和代表性
   - 例句应该展示单词的典型用法
   - 长度适中，不要太复杂
4. 例句翻译：提供例句的准确中文翻译

**请以JSON格式返回，格式如下**：
\`\`\`json
{
  "phonetic": "/音标/",
  "chineseMeaning": "中文释义",
  "exampleSentence": "英文例句",
  "sentenceTranslation": "例句的中文翻译"
}
\`\`\`

只返回JSON，不要其他解释。`;
    },
    
    /**
     * 确定教材级别（用于AI理解难度）
     */
    determineLevel(level) {
        if (!level) return '初中';
        
        const levelStr = level.toLowerCase();
        if (levelStr.includes('elementary') || levelStr.includes('beginner') || 
            levelStr.includes('foundation') || levelStr.includes('starter')) {
            return '小学-初中';
        }
        if (levelStr.includes('intermediate')) {
            return '高中';
        }
        if (levelStr.includes('advanced')) {
            return '大学';
        }
        if (levelStr.includes('book 1') || levelStr.includes('level 1')) {
            return '初中';
        }
        
        return '初中'; // 默认
    },
    
    /**
     * 调用智谱AI API
     */
    async callGLMAPI(prompt, retryCount = 0) {
        const apiKey = this.getApiKey();
        
        try {
            const response = await fetch(this.config.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: this.config.model,
                    messages: [
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],
                    temperature: 0.7,
                    top_p: 0.9,
                    max_tokens: 1000
                })
            });
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error?.message || `API请求失败: ${response.status}`);
            }
            
            const data = await response.json();
            
            if (!data.choices || !data.choices[0] || !data.choices[0].message) {
                throw new Error('API响应格式错误');
            }
            
            return data.choices[0].message.content;
            
        } catch (error) {
            console.error('API调用失败:', error);
            
            // 重试机制
            if (retryCount < this.config.maxRetries) {
                console.log(`重试 ${retryCount + 1}/${this.config.maxRetries}...`);
                await this.delay(1000 * (retryCount + 1)); // 递增延迟
                return this.callGLMAPI(prompt, retryCount + 1);
            }
            
            throw error;
        }
    },
    
    /**
     * 解析AI响应
     */
    parseWordResponse(response, originalWord) {
        try {
            // 提取JSON（可能包含在markdown代码块中）
            let jsonStr = response.trim();
            
            // 移除markdown代码块标记
            if (jsonStr.startsWith('```json')) {
                jsonStr = jsonStr.substring(7);
            } else if (jsonStr.startsWith('```')) {
                jsonStr = jsonStr.substring(3);
            }
            
            if (jsonStr.endsWith('```')) {
                jsonStr = jsonStr.substring(0, jsonStr.length - 3);
            }
            
            jsonStr = jsonStr.trim();
            
            // 解析JSON
            const enhanced = JSON.parse(jsonStr);
            
            // 合并到原单词
            const result = { ...originalWord };
            
            // 只更新缺失的字段
            if (enhanced.phonetic && (!originalWord.phonetic || originalWord.phonetic === '/')) {
                result.phonetic = enhanced.phonetic;
            }
            
            if (enhanced.chineseMeaning && (!originalWord.chineseMeaning || originalWord.chineseMeaning.trim() === '')) {
                result.chineseMeaning = enhanced.chineseMeaning;
            }
            
            if (enhanced.exampleSentence && (!originalWord.exampleSentence || originalWord.exampleSentence.trim() === '')) {
                result.exampleSentence = enhanced.exampleSentence;
            }
            
            if (enhanced.sentenceTranslation && (!originalWord.sentenceTranslation || originalWord.sentenceTranslation.trim() === '')) {
                result.sentenceTranslation = enhanced.sentenceTranslation;
            }
            
            return result;
            
        } catch (error) {
            console.error('解析AI响应失败:', error);
            console.log('原始响应:', response);
            throw new Error(`解析失败: ${error.message}`);
        }
    },
    
    /**
     * 测试API连接
     */
    async testConnection() {
        const apiKey = this.getApiKey();
        if (!apiKey) {
            throw new Error('未配置API密钥');
        }
        
        try {
            const response = await fetch(this.config.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: this.config.model,
                    messages: [
                        {
                            role: 'user',
                            content: '请回复: API连接正常'
                        }
                    ],
                    max_tokens: 50
                })
            });
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error?.message || `连接失败: ${response.status}`);
            }
            
            const data = await response.json();
            return {
                success: true,
                message: 'API连接正常',
                response: data.choices[0].message.content
            };
            
        } catch (error) {
            return {
                success: false,
                message: error.message
            };
        }
    },
    
    /**
     * 延迟函数
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },
    
    /**
     * 🆕 v8.0.8: 检测单词数据准确性
     * @param {Object} word - 单词对象
     * @returns {Promise<Object>} 检测结果
     */
    async checkWordAccuracy(word) {
        const apiKey = this.getApiKey();
        if (!apiKey) {
            throw new Error('未配置API密钥');
        }
        
        const prompt = this.buildAccuracyCheckPrompt(word);
        
        try {
            const response = await this.callGLMAPI(prompt);
            return this.parseAccuracyResponse(response, word);
        } catch (error) {
            console.error(`检测单词"${word.word}"准确性失败:`, error);
            throw error;
        }
    },
    
    /**
     * 🆕 v8.0.8: 构建准确性检测Prompt
     */
    buildAccuracyCheckPrompt(word) {
        return `你是一位专业的英语教学专家。请仔细检查以下单词数据的准确性：

**单词信息**：
- 单词：${word.word}
- 音标：${word.phonetic || '(无)'}
- 词性：${word.partOfSpeech || '(无)'}
- 中文释义：${word.chineseMeaning || '(无)'}
- 例句：${word.exampleSentence || '(无)'}
- 例句翻译：${word.sentenceTranslation || '(无)'}
- 教材级别：${word.level || '初中'}

**请检查以下5个方面**：

1. **音标准确性**：音标是否与单词匹配？
2. **释义准确性**：中文释义是否准确？
3. **例句匹配度**：
   - 例句中是否包含该单词？
   - 例句使用的词性是否与标注一致？
4. **词性一致性**：词性标注与释义、例句是否一致？
5. **释义-例句一致性**：例句展示的意思是否与释义一致？

**返回JSON格式**（只返回JSON，不要其他解释）：
\`\`\`json
{
  "phoneticCorrect": true/false,
  "phoneticIssue": "问题描述（如果有）",
  "suggestedPhonetic": "建议的正确音标（如果需要）",
  
  "meaningCorrect": true/false,
  "meaningIssue": "问题描述（如果有）",
  "suggestedMeaning": "建议的正确释义（如果需要）",
  
  "exampleContainsWord": true/false,
  "exampleIssue": "问题描述（如果有）",
  "suggestedExample": "建议的正确例句（如果需要）",
  
  "partOfSpeechConsistent": true/false,
  "partOfSpeechIssue": "问题描述（如果有）",
  "suggestedPartOfSpeech": "建议的正确词性（如果需要）",
  
  "meaningExampleConsistent": true/false,
  "consistencyIssue": "问题描述（如果有）",
  
  "overallCorrect": true/false,
  "overallScore": 0-100,
  "summary": "总体评价"
}
\`\`\``;
    },
    
    /**
     * 🆕 v8.0.8: 解析准确性检测响应
     */
    parseAccuracyResponse(response, originalWord) {
        try {
            // 提取JSON
            const jsonMatch = response.match(/\{[\s\S]*\}/);
            if (!jsonMatch) {
                throw new Error('未找到JSON格式的响应');
            }
            
            const result = JSON.parse(jsonMatch[0]);
            
            // 添加原始单词信息
            result.word = originalWord.word;
            result.id = originalWord.id;
            
            return result;
            
        } catch (error) {
            console.error('解析准确性检测响应失败:', error);
            console.log('原始响应:', response);
            throw new Error(`解析失败: ${error.message}`);
        }
    },
    
    /**
     * 🆕 v8.0.8: 批量检测单词准确性
     * @param {Array} words - 单词数组
     * @param {Function} onProgress - 进度回调
     * @returns {Promise<Object>} 检测结果汇总
     */
    async checkWordsAccuracy(words, onProgress) {
        const results = {
            total: words.length,
            checked: 0,
            issues: {
                phoneticErrors: [],
                meaningErrors: [],
                exampleErrors: [],
                partOfSpeechErrors: [],
                consistencyErrors: []
            },
            details: []
        };
        
        for (let i = 0; i < words.length; i++) {
            const word = words[i];
            
            try {
                const checkResult = await this.checkWordAccuracy(word);
                results.details.push(checkResult);
                
                // 分类问题
                if (!checkResult.phoneticCorrect) {
                    results.issues.phoneticErrors.push({
                        word: word,
                        issue: checkResult.phoneticIssue,
                        suggestion: checkResult.suggestedPhonetic
                    });
                }
                
                if (!checkResult.meaningCorrect) {
                    results.issues.meaningErrors.push({
                        word: word,
                        issue: checkResult.meaningIssue,
                        suggestion: checkResult.suggestedMeaning
                    });
                }
                
                if (!checkResult.exampleContainsWord || !checkResult.partOfSpeechConsistent) {
                    results.issues.exampleErrors.push({
                        word: word,
                        issue: checkResult.exampleIssue || checkResult.partOfSpeechIssue,
                        suggestion: checkResult.suggestedExample
                    });
                }
                
                if (!checkResult.meaningExampleConsistent) {
                    results.issues.consistencyErrors.push({
                        word: word,
                        issue: checkResult.consistencyIssue
                    });
                }
                
                results.checked++;
                
                // 进度回调
                if (onProgress) {
                    onProgress(results.checked, results.total, word.word);
                }
                
                // 延迟避免API限流
                if (i < words.length - 1) {
                    await this.delay(500);
                }
                
            } catch (error) {
                console.error(`检测单词"${word.word}"失败:`, error);
                results.details.push({
                    word: word.word,
                    id: word.id,
                    error: error.message
                });
            }
        }
        
        return results;
    },
    
    /**
     * 🆕 v8.0.8: AI自动纠错
     * @param {Object} word - 单词对象
     * @param {Object} checkResult - 检测结果
     * @returns {Promise<Object>} 纠正后的单词数据
     */
    async correctWordErrors(word, checkResult) {
        const corrections = { ...word };
        
        // 应用建议的修正
        if (checkResult.suggestedPhonetic) {
            corrections.phonetic = checkResult.suggestedPhonetic;
        }
        
        if (checkResult.suggestedMeaning) {
            corrections.chineseMeaning = checkResult.suggestedMeaning;
        }
        
        if (checkResult.suggestedExample) {
            corrections.exampleSentence = checkResult.suggestedExample;
            
            // 如果例句改变了，需要重新生成翻译
            if (checkResult.suggestedExample !== word.exampleSentence) {
                try {
                    const translationPrompt = `请将以下英文例句翻译成中文：\n${checkResult.suggestedExample}\n\n只返回中文翻译，不要其他解释。`;
                    const translation = await this.callGLMAPI(translationPrompt);
                    corrections.sentenceTranslation = translation.trim();
                } catch (error) {
                    console.error('生成例句翻译失败:', error);
                }
            }
        }
        
        if (checkResult.suggestedPartOfSpeech) {
            corrections.partOfSpeech = checkResult.suggestedPartOfSpeech;
        }
        
        return corrections;
    }
};

// 暴露到全局
window.AIService = AIService;

console.log('✅ AI Service 模块已加载 - 智谱AI (GLM-4)');
