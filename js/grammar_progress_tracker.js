/**
 * 学习进度追踪系统 v5.0
 * 提供详细的学习进度分析和可视化
 */

const GrammarProgressTracker = {
    /**
     * 渲染学生进度总览
     */
    renderStudentProgress() {
        const currentUser = Auth.getCurrentUser();
        const allProgress = GrammarExerciseData.getProgressByStudent(currentUser.id);
        const grammarLibrary = window.GrammarLibrary;
        
        // 计算总体统计
        const totalGrammarPoints = grammarLibrary.getAllGrammarPoints().length;
        const startedGrammarPoints = allProgress.length;
        const totalExercises = allProgress.reduce((sum, p) => sum + p.totalExercises, 0);
        const totalCorrect = allProgress.reduce((sum, p) => sum + p.correctCount, 0);
        const overallAccuracy = totalExercises > 0 ? (totalCorrect / totalExercises * 100).toFixed(1) : 0;
        
        // 按掌握程度分类
        const byMastery = {
            'excellent': allProgress.filter(p => p.masteryLevel === 'excellent').length,
            'good': allProgress.filter(p => p.masteryLevel === 'good').length,
            'learning': allProgress.filter(p => p.masteryLevel === 'learning').length,
            'beginner': allProgress.filter(p => p.masteryLevel === 'beginner').length
        };
        
        return `
            <div class="max-w-6xl mx-auto">
                <!-- 标题 -->
                <div class="text-center mb-8">
                    <h2 class="text-3xl font-bold text-gray-800 mb-2">
                        <i class="fas fa-chart-line text-blue-500 mr-2"></i>我的学习进度
                    </h2>
                    <p class="text-gray-600">跟踪你的语法学习轨迹</p>
                </div>
                
                <!-- 总体统计卡片 -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                        <div class="text-3xl font-bold mb-2">${startedGrammarPoints}</div>
                        <div class="text-blue-100">已学习语法点</div>
                        <div class="text-sm text-blue-200 mt-1">共 ${totalGrammarPoints} 个</div>
                    </div>
                    
                    <div class="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
                        <div class="text-3xl font-bold mb-2">${totalExercises}</div>
                        <div class="text-green-100">总练习题数</div>
                        <div class="text-sm text-green-200 mt-1">${totalCorrect} 题正确</div>
                    </div>
                    
                    <div class="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                        <div class="text-3xl font-bold mb-2">${overallAccuracy}%</div>
                        <div class="text-purple-100">总体正确率</div>
                        <div class="text-sm text-purple-200 mt-1">${this.getAccuracyLevel(parseFloat(overallAccuracy))}</div>
                    </div>
                    
                    <div class="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
                        <div class="text-3xl font-bold mb-2">${byMastery.excellent}</div>
                        <div class="text-orange-100">优秀语法点</div>
                        <div class="text-sm text-orange-200 mt-1">掌握度 > 85%</div>
                    </div>
                </div>
                
                <!-- 掌握程度分布 -->
                <div class="bg-white rounded-xl shadow-sm p-6 mb-8">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">
                        <i class="fas fa-chart-pie text-blue-500 mr-2"></i>掌握程度分布
                    </h3>
                    <div class="grid grid-cols-4 gap-4">
                        ${this.renderMasteryCard('优秀', byMastery.excellent, 'green')}
                        ${this.renderMasteryCard('良好', byMastery.good, 'blue')}
                        ${this.renderMasteryCard('学习中', byMastery.learning, 'yellow')}
                        ${this.renderMasteryCard('初学', byMastery.beginner, 'red')}
                    </div>
                </div>
                
                <!-- 详细进度列表 -->
                <div class="bg-white rounded-xl shadow-sm p-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">
                        <i class="fas fa-list text-blue-500 mr-2"></i>语法点详情
                    </h3>
                    
                    ${allProgress.length > 0 ? `
                        <div class="space-y-4">
                            ${allProgress
                                .sort((a, b) => b.accuracy - a.accuracy)
                                .map(p => this.renderProgressItem(p))
                                .join('')}
                        </div>
                    ` : `
                        <div class="text-center py-12 text-gray-400">
                            <i class="fas fa-inbox text-5xl mb-4"></i>
                            <p>还没有学习记录，开始你的第一次练习吧！</p>
                            <button onclick="StudentGrammarExercise.backToHome()" 
                                    class="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                                开始练习
                            </button>
                        </div>
                    `}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染掌握程度卡片
     */
    renderMasteryCard(label, count, color) {
        return `
            <div class="border-2 border-${color}-200 rounded-lg p-4 text-center">
                <div class="text-2xl font-bold text-${color}-600 mb-1">${count}</div>
                <div class="text-sm text-gray-600">${label}</div>
            </div>
        `;
    },
    
    /**
     * 渲染进度项目
     */
    renderProgressItem(progress) {
        const grammarPoint = window.GrammarLibrary.getGrammarPointById(progress.grammarPointId);
        if (!grammarPoint) return '';
        
        const color = this.getMasteryColor(progress.masteryLevel);
        const label = this.getMasteryLabel(progress.masteryLevel);
        
        return `
            <div class="border-2 border-gray-100 rounded-lg p-4 hover:border-${color}-300 hover:shadow-md transition-all">
                <div class="flex items-start justify-between mb-3">
                    <div class="flex-1">
                        <h4 class="font-bold text-gray-800 mb-1">${grammarPoint.name}</h4>
                        <div class="flex items-center space-x-4 text-sm text-gray-600">
                            <span><i class="fas fa-layer-group mr-1"></i>${grammarPoint.level}</span>
                            <span><i class="fas fa-folder mr-1"></i>${grammarPoint.category}</span>
                        </div>
                    </div>
                    <div class="text-right">
                        <div class="inline-block px-3 py-1 bg-${color}-100 text-${color}-700 rounded-full text-sm font-medium">
                            ${label}
                        </div>
                    </div>
                </div>
                
                <div class="grid grid-cols-4 gap-4 mb-3">
                    <div class="text-center">
                        <div class="text-lg font-bold text-gray-800">${progress.totalExercises}</div>
                        <div class="text-xs text-gray-500">已练习</div>
                    </div>
                    <div class="text-center">
                        <div class="text-lg font-bold text-green-600">${progress.correctCount}</div>
                        <div class="text-xs text-gray-500">正确</div>
                    </div>
                    <div class="text-center">
                        <div class="text-lg font-bold text-red-600">${progress.wrongCount}</div>
                        <div class="text-xs text-gray-500">错误</div>
                    </div>
                    <div class="text-center">
                        <div class="text-lg font-bold text-${color}-600">${progress.accuracy}%</div>
                        <div class="text-xs text-gray-500">正确率</div>
                    </div>
                </div>
                
                <div class="mb-3">
                    <div class="w-full bg-gray-200 rounded-full h-2">
                        <div class="bg-${color}-500 h-2 rounded-full transition-all" 
                             style="width: ${progress.accuracy}%"></div>
                    </div>
                </div>
                
                ${progress.weakPoints && progress.weakPoints.length > 0 ? `
                    <div class="mb-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <div class="text-sm text-yellow-800 mb-1">
                            <i class="fas fa-exclamation-triangle mr-1"></i>薄弱环节
                        </div>
                        <div class="text-sm text-yellow-700">
                            ${progress.weakPoints.join('、')}
                        </div>
                    </div>
                ` : ''}
                
                <div class="flex items-center justify-between text-sm">
                    <span class="text-gray-500">
                        <i class="far fa-clock mr-1"></i>
                        最后练习: ${this.formatDate(progress.lastPracticeAt)}
                    </span>
                    <button onclick="StudentGrammarExercise.startExercise('${progress.grammarPointId}')"
                            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                        继续练习
                    </button>
                </div>
            </div>
        `;
    },
    
    /**
     * 获取正确率等级
     */
    getAccuracyLevel(accuracy) {
        if (accuracy >= 90) return '非常优秀';
        if (accuracy >= 80) return '优秀';
        if (accuracy >= 70) return '良好';
        if (accuracy >= 60) return '及格';
        return '需要加油';
    },
    
    /**
     * 获取掌握程度标签
     */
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
    
    /**
     * 获取掌握程度颜色
     */
    getMasteryColor(level) {
        const colors = {
            'not-started': 'gray',
            'beginner': 'red',
            'learning': 'yellow',
            'good': 'blue',
            'excellent': 'green'
        };
        return colors[level] || 'gray';
    },
    
    /**
     * 格式化日期
     */
    formatDate(timestamp) {
        if (!timestamp) return '未知';
        
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;
        
        // 小于1小时
        if (diff < 3600000) {
            const minutes = Math.floor(diff / 60000);
            return `${minutes} 分钟前`;
        }
        
        // 小于24小时
        if (diff < 86400000) {
            const hours = Math.floor(diff / 3600000);
            return `${hours} 小时前`;
        }
        
        // 小于7天
        if (diff < 604800000) {
            const days = Math.floor(diff / 86400000);
            return `${days} 天前`;
        }
        
        // 否则显示具体日期
        return date.toLocaleDateString('zh-CN');
    }
};

// 暴露到全局作用域
window.GrammarProgressTracker = GrammarProgressTracker;

// 模块加载确认
console.log('✅ GrammarProgressTracker 模块已加载');
console.log('✅ GrammarProgressTracker 已暴露到 window 对象');
