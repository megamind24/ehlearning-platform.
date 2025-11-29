/**
 * 学生端语法练习界面 v5.0
 * 提供练习题展示、答题、即时反馈等功能
 */

const StudentGrammarExercise = {
    currentGrammarPointId: null,
    currentExercises: [],
    currentIndex: 0,
    startTime: null,
    
    /**
     * 渲染语法练习主页（选择语法点）
     */
    renderExerciseHome() {
        const grammarLibrary = window.GrammarLibrary;
        if (!grammarLibrary) {
            return '<div class="text-center text-red-500">语法库未加载</div>';
        }
        
        const categories = grammarLibrary.getAllCategories();
        const currentUser = Auth.getCurrentUser();
        
        return `
            <div class="max-w-6xl mx-auto">
                <div class="text-center mb-8">
                    <h2 class="text-3xl font-bold text-gray-800 mb-2">
                        <i class="fas fa-dumbbell text-blue-500 mr-2"></i>语法练习
                    </h2>
                    <p class="text-gray-600">选择语法点开始练习</p>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    ${categories.map(category => {
                        const points = grammarLibrary.getGrammarPointsByCategory(category);
                        return `
                            <div class="bg-white rounded-xl shadow-sm border-2 border-gray-100 p-6">
                                <h3 class="text-xl font-bold text-gray-800 mb-4">
                                    <i class="fas fa-folder text-blue-500 mr-2"></i>${category}
                                </h3>
                                <div class="space-y-2">
                                    ${points.map(gp => {
                                        const isUnlocked = MembershipManager.isGrammarPointUnlocked(currentUser.id, gp.id);
                                        const progress = GrammarExerciseData.getProgress(currentUser.id, gp.id);
                                        const progressBar = this.renderProgressBar(progress);
                                        
                                        return `
                                            <div class="border-l-4 border-${isUnlocked ? 'blue' : 'gray'}-500 pl-3 py-2 hover:bg-gray-50 cursor-pointer ${!isUnlocked ? 'opacity-60' : ''}"
                                                 onclick="StudentGrammarExercise.${isUnlocked ? `startExercise('${gp.id}')` : 'showLockedPrompt()'}">
                                                <div class="font-medium text-gray-800">${gp.name} ${!isUnlocked ? '🔒' : ''}</div>
                                                <div class="text-sm text-gray-500">${gp.level}</div>
                                                ${isUnlocked ? progressBar : '<div class="text-xs text-orange-600 mt-1"><i class="fas fa-lock mr-1"></i>需要完整版</div>'}
                                            </div>
                                        `;
                                    }).join('')}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染进度条
     */
    renderProgressBar(progress) {
        if (!progress) {
            return '<div class="text-xs text-gray-400 mt-1">未开始</div>';
        }
        
        const color = this.getMasteryColor(progress.masteryLevel);
        return `
            <div class="mt-1">
                <div class="flex items-center justify-between text-xs mb-1">
                    <span class="text-gray-600">${this.getMasteryLabel(progress.masteryLevel)}</span>
                    <span class="text-${color}-600 font-medium">${progress.accuracy}%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-1.5">
                    <div class="bg-${color}-500 h-1.5 rounded-full" style="width: ${progress.accuracy}%"></div>
                </div>
            </div>
        `;
    },
    
    /**
     * 显示锁定提示
     */
    showLockedPrompt() {
        alert('🔒 该语法点需要完整版权限\n\n请联系管理员升级账户以解锁全部内容');
    },
    
    /**
     * 开始练习
     */
    async startExercise(grammarPointId) {
        this.currentGrammarPointId = grammarPointId;
        const currentUser = Auth.getCurrentUser();
        
        // 检查权限
        if (!MembershipManager.isGrammarPointUnlocked(currentUser.id, grammarPointId)) {
            this.showLockedPrompt();
            return;
        }
        
        // 获取推荐练习
        this.currentExercises = GrammarExerciseEngine.getRecommendedExercises(
            currentUser.id,
            grammarPointId,
            10
        );
        
        if (this.currentExercises.length === 0) {
            alert('暂无练习题，请等待系统生成');
            return;
        }
        
        this.currentIndex = 0;
        this.showExercise();
    },
    
    /**
     * 显示练习题
     */
    showExercise() {
        if (this.currentIndex >= this.currentExercises.length) {
            this.showCompletionSummary();
            return;
        }
        
        const exercise = this.currentExercises[this.currentIndex];
        this.startTime = Date.now();
        
        const grammarPoint = window.GrammarLibrary.getGrammarPointById(exercise.grammarPointId);
        
        const html = `
            <div class="max-w-4xl mx-auto">
                <!-- 头部 -->
                <div class="bg-white rounded-xl shadow-sm p-6 mb-6">
                    <div class="flex items-center justify-between mb-4">
                        <button onclick="StudentGrammarExercise.backToHome()" 
                                class="text-gray-600 hover:text-gray-800">
                            <i class="fas fa-arrow-left mr-2"></i>返回
                        </button>
                        <div class="text-sm text-gray-600">
                            进度: ${this.currentIndex + 1} / ${this.currentExercises.length}
                        </div>
                    </div>
                    
                    <h2 class="text-2xl font-bold text-gray-800 mb-2">
                        ${grammarPoint.name}
                    </h2>
                    <div class="flex items-center space-x-4 text-sm text-gray-600">
                        <span><i class="fas fa-layer-group mr-1"></i>${exercise.level}</span>
                        <span><i class="fas fa-tag mr-1"></i>${this.getTypeLabel(exercise.type)}</span>
                        <span><i class="fas fa-star mr-1"></i>难度 ${exercise.difficulty}</span>
                    </div>
                </div>
                
                <!-- 题目区域 -->
                <div class="bg-white rounded-xl shadow-sm p-8 mb-6">
                    <div class="mb-6">
                        <div class="text-sm text-gray-500 mb-2">题目 #${this.currentIndex + 1}</div>
                        <div class="text-lg text-gray-800 whitespace-pre-wrap">${exercise.question}</div>
                    </div>
                    
                    ${this.renderAnswerInput(exercise)}
                    
                    <div class="flex items-center justify-between mt-6">
                        <button onclick="StudentGrammarExercise.showHint()" 
                                class="text-blue-600 hover:text-blue-800">
                            <i class="fas fa-lightbulb mr-2"></i>提示
                        </button>
                        <button onclick="StudentGrammarExercise.viewRule()" 
                                class="text-blue-600 hover:text-blue-800">
                            <i class="fas fa-book mr-2"></i>查看规则
                        </button>
                    </div>
                </div>
                
                <!-- 操作按钮 -->
                <div class="flex justify-between">
                    <button onclick="StudentGrammarExercise.previousExercise()"
                            class="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                            ${this.currentIndex === 0 ? 'disabled' : ''}>
                        <i class="fas fa-arrow-left mr-2"></i>上一题
                    </button>
                    
                    <button onclick="StudentGrammarExercise.submitAnswer()"
                            class="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                        提交答案
                    </button>
                    
                    <button onclick="StudentGrammarExercise.skipExercise()"
                            class="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
                        跳过<i class="fas fa-arrow-right ml-2"></i>
                    </button>
                </div>
            </div>
        `;
        
        // 直接更新主内容区域
        const mainContent = document.querySelector('#app main') || document.querySelector('main') || document.getElementById('content');
        if (mainContent) {
            mainContent.innerHTML = html;
        } else {
            console.error('❌ 找不到主内容区域');
        }
    },
    
    /**
     * 渲染答案输入区域
     */
    renderAnswerInput(exercise) {
        switch (exercise.type) {
            case 'fill-in-blank':
                return `
                    <div>
                        <label class="block text-sm text-gray-600 mb-2">请填写答案：</label>
                        <input type="text" 
                               id="answerInput" 
                               class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                               placeholder="输入答案..."
                               onkeypress="if(event.key==='Enter') StudentGrammarExercise.submitAnswer()">
                    </div>
                `;
                
            case 'single-choice':
                return `
                    <div class="space-y-3">
                        <label class="block text-sm text-gray-600 mb-2">请选择答案：</label>
                        ${exercise.options.map((option, index) => {
                            const letter = String.fromCharCode(65 + index);
                            return `
                                <label class="flex items-center p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50">
                                    <input type="radio" 
                                           name="answer" 
                                           value="${letter}" 
                                           class="mr-3">
                                    <span class="font-medium mr-2">${letter}.</span>
                                    <span>${option}</span>
                                </label>
                            `;
                        }).join('')}
                    </div>
                `;
                
            case 'error-correction':
            case 'sentence-rewrite':
            case 'translation':
                return `
                    <div>
                        <label class="block text-sm text-gray-600 mb-2">请输入你的答案：</label>
                        <textarea id="answerInput" 
                                  rows="4"
                                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                                  placeholder="输入答案..."></textarea>
                    </div>
                `;
        }
    },
    
    /**
     * 提交答案
     */
    submitAnswer() {
        const exercise = this.currentExercises[this.currentIndex];
        let studentAnswer = '';
        
        if (exercise.type === 'single-choice') {
            const selected = document.querySelector('input[name="answer"]:checked');
            if (!selected) {
                alert('请选择一个答案');
                return;
            }
            studentAnswer = selected.value;
        } else {
            const input = document.getElementById('answerInput');
            if (!input || !input.value.trim()) {
                alert('请输入答案');
                return;
            }
            studentAnswer = input.value.trim();
        }
        
        // 计算用时
        const timeSpent = Math.floor((Date.now() - this.startTime) / 1000);
        
        // 提交记录
        const currentUser = Auth.getCurrentUser();
        const result = GrammarExerciseEngine.submitExerciseRecord(
            currentUser.id,
            exercise.id,
            studentAnswer,
            timeSpent
        );
        
        // 显示反馈
        this.showFeedback(result);
    },
    
    /**
     * 显示反馈
     */
    showFeedback(result) {
        const { checkResult, record } = result;
        const exercise = this.currentExercises[this.currentIndex];
        
        const isCorrect = checkResult.isCorrect;
        const bgColor = isCorrect ? 'bg-green-50' : 'bg-red-50';
        const borderColor = isCorrect ? 'border-green-500' : 'border-red-500';
        const textColor = isCorrect ? 'text-green-700' : 'text-red-700';
        
        const html = `
            <div class="max-w-4xl mx-auto">
                <div class="${bgColor} border-2 ${borderColor} rounded-xl p-8">
                    <div class="text-center mb-6">
                        <div class="text-5xl mb-4">
                            ${isCorrect ? '✅' : '❌'}
                        </div>
                        <h3 class="text-2xl font-bold ${textColor}">
                            ${checkResult.feedback}
                        </h3>
                        ${isCorrect ? `<div class="text-lg text-green-600 mt-2">+${exercise.points} 分</div>` : ''}
                    </div>
                    
                    <div class="bg-white rounded-lg p-6 mb-6">
                        <div class="grid grid-cols-2 gap-6 mb-4">
                            <div>
                                <div class="text-sm text-gray-500 mb-1">你的答案</div>
                                <div class="font-medium ${isCorrect ? 'text-green-700' : 'text-red-700'}">
                                    ${record.studentAnswer}
                                </div>
                            </div>
                            <div>
                                <div class="text-sm text-gray-500 mb-1">正确答案</div>
                                <div class="font-medium text-green-700">
                                    ${checkResult.correctAnswer}
                                </div>
                            </div>
                        </div>
                        
                        ${checkResult.explanation ? `
                            <div class="border-t pt-4">
                                <div class="text-sm text-gray-500 mb-2">
                                    <i class="fas fa-info-circle mr-1"></i>解析
                                </div>
                                <div class="text-gray-700 whitespace-pre-wrap">${checkResult.explanation}</div>
                            </div>
                        ` : ''}
                        
                        ${!isCorrect && record.mistakeAnalysis ? `
                            <div class="border-t pt-4 mt-4">
                                <div class="text-sm text-gray-500 mb-2">
                                    <i class="fas fa-exclamation-triangle mr-1"></i>错误分析
                                </div>
                                <div class="text-gray-700 whitespace-pre-wrap">${record.mistakeAnalysis}</div>
                            </div>
                        ` : ''}
                    </div>
                    
                    <div class="flex justify-center space-x-4">
                        <button onclick="StudentGrammarExercise.nextExercise()"
                                class="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                            ${this.currentIndex < this.currentExercises.length - 1 ? '下一题' : '完成练习'}
                            <i class="fas fa-arrow-right ml-2"></i>
                        </button>
                        <button onclick="StudentGrammarExercise.backToHome()"
                                class="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
                            返回列表
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // 直接更新主内容区域
        const mainContent = document.querySelector('#app main') || document.querySelector('main') || document.getElementById('content');
        if (mainContent) {
            mainContent.innerHTML = html;
        } else {
            console.error('❌ 找不到主内容区域');
        }
    },
    
    /**
     * 下一题
     */
    nextExercise() {
        this.currentIndex++;
        this.showExercise();
    },
    
    /**
     * 上一题
     */
    previousExercise() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.showExercise();
        }
    },
    
    /**
     * 跳过
     */
    skipExercise() {
        this.nextExercise();
    },
    
    /**
     * 显示完成总结
     */
    showCompletionSummary() {
        const currentUser = Auth.getCurrentUser();
        const progress = GrammarExerciseData.getProgress(
            currentUser.id, 
            this.currentGrammarPointId
        );
        
        const grammarPoint = window.GrammarLibrary.getGrammarPointById(this.currentGrammarPointId);
        
        const html = `
            <div class="max-w-4xl mx-auto">
                <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 text-center">
                    <div class="text-6xl mb-4">🎉</div>
                    <h2 class="text-3xl font-bold text-gray-800 mb-4">练习完成！</h2>
                    <p class="text-gray-600 mb-8">你已完成本轮 ${grammarPoint.name} 练习</p>
                    
                    ${progress ? `
                        <div class="bg-white rounded-lg p-6 mb-8">
                            <h3 class="text-xl font-bold text-gray-800 mb-4">学习进度</h3>
                            <div class="grid grid-cols-3 gap-6">
                                <div>
                                    <div class="text-3xl font-bold text-blue-600">${progress.totalExercises}</div>
                                    <div class="text-sm text-gray-600 mt-1">已练习</div>
                                </div>
                                <div>
                                    <div class="text-3xl font-bold text-green-600">${progress.accuracy}%</div>
                                    <div class="text-sm text-gray-600 mt-1">正确率</div>
                                </div>
                                <div>
                                    <div class="text-3xl font-bold text-purple-600">
                                        ${this.getMasteryLabel(progress.masteryLevel)}
                                    </div>
                                    <div class="text-sm text-gray-600 mt-1">掌握程度</div>
                                </div>
                            </div>
                        </div>
                    ` : ''}
                    
                    <div class="flex justify-center space-x-4">
                        <button onclick="StudentGrammarExercise.startExercise('${this.currentGrammarPointId}')"
                                class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                            <i class="fas fa-redo mr-2"></i>继续练习
                        </button>
                        <button onclick="StudentGrammarExercise.backToHome()"
                                class="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
                            返回首页
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // 直接更新主内容区域
        const mainContent = document.querySelector('#app main') || document.querySelector('main') || document.getElementById('content');
        if (mainContent) {
            mainContent.innerHTML = html;
        } else {
            console.error('❌ 找不到主内容区域');
        }
    },
    
    /**
     * 返回首页
     */
    backToHome() {
        const html = this.renderExerciseHome();
        // 直接更新主内容区域
        const mainContent = document.querySelector('#app main') || document.querySelector('main') || document.getElementById('content');
        if (mainContent) {
            mainContent.innerHTML = html;
        } else {
            console.error('❌ 找不到主内容区域');
        }
    },
    
    /**
     * 显示提示
     */
    showHint() {
        const exercise = this.currentExercises[this.currentIndex];
        if (exercise.hints && exercise.hints.length > 0) {
            alert('💡 提示：' + exercise.hints[0]);
        } else {
            alert('💡 提示：仔细检查语法规则和时态');
        }
    },
    
    /**
     * 查看规则
     */
    viewRule() {
        const exercise = this.currentExercises[this.currentIndex];
        if (exercise.relatedRule) {
            alert('📚 相关规则：\n\n' + exercise.relatedRule);
        } else {
            alert('📚 请参考语法点学习内容');
        }
    },
    
    // 辅助方法
    getTypeLabel(type) {
        const labels = {
            'fill-in-blank': '填空题',
            'single-choice': '单选题',
            'error-correction': '改错题',
            'sentence-rewrite': '句子改写',
            'translation': '翻译题'
        };
        return labels[type] || type;
    },
    
    getMasteryLabel(level) {
        const labels = {
            'not-started': '未开始',
            'beginner': '初学',
            'learning': '学习中',
            'good': '良好',
            'excellent': '优秀'
        };
        return labels[level] || level;
    },
    
    getMasteryColor(level) {
        const colors = {
            'not-started': 'gray',
            'beginner': 'red',
            'learning': 'yellow',
            'good': 'blue',
            'excellent': 'green'
        };
        return colors[level] || 'gray';
    }
};

// 暴露到全局作用域
window.StudentGrammarExercise = StudentGrammarExercise;

// 模块加载确认
console.log('✅ StudentGrammarExercise 模块已加载');
console.log('✅ StudentGrammarExercise 已暴露到 window 对象');
