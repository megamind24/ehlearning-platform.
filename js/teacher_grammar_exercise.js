/**
 * 教师端语法练习管理界面 v5.0
 * 提供班级统计、学生详情、数据分析等功能
 */

const TeacherGrammarExercise = {
    /**
     * 渲染教师端练习管理主页
     */
    renderTeacherExerciseHome() {
        const allStudents = DataManager.getData().users.filter(u => u.role === 'student');
        const grammarLibrary = window.GrammarLibrary;
        const allGrammarPoints = grammarLibrary.getAllGrammarPoints();
        
        // 统计所有学生的练习数据
        const stats = this.calculateOverallStatistics(allStudents);
        
        return `
            <div class="max-w-7xl mx-auto">
                <!-- 标题 -->
                <div class="text-center mb-8">
                    <h2 class="text-3xl font-bold text-gray-800 mb-2">
                        <i class="fas fa-chalkboard-teacher text-blue-500 mr-2"></i>语法练习管理
                    </h2>
                    <p class="text-gray-600">班级练习统计与学生进度管理</p>
                </div>
                
                <!-- 总体统计卡片 -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                        <div class="text-3xl font-bold mb-2">${allStudents.length}</div>
                        <div class="text-blue-100">学生总数</div>
                        <div class="text-sm text-blue-200 mt-1">${stats.activeStudents} 人本周活跃</div>
                    </div>
                    
                    <div class="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
                        <div class="text-3xl font-bold mb-2">${stats.totalExercises}</div>
                        <div class="text-green-100">总练习次数</div>
                        <div class="text-sm text-green-200 mt-1">平均 ${stats.avgExercisesPerStudent} 次/人</div>
                    </div>
                    
                    <div class="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                        <div class="text-3xl font-bold mb-2">${stats.overallAccuracy}%</div>
                        <div class="text-purple-100">平均正确率</div>
                        <div class="text-sm text-purple-200 mt-1">${this.getAccuracyLevel(stats.overallAccuracy)}</div>
                    </div>
                    
                    <div class="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
                        <div class="text-3xl font-bold mb-2">${stats.completionRate}%</div>
                        <div class="text-orange-100">平均完成率</div>
                        <div class="text-sm text-orange-200 mt-1">${stats.studentsWithProgress} 人已开始</div>
                    </div>
                </div>
                
                <!-- 功能按钮 -->
                <div class="flex flex-wrap items-center gap-4 mb-8">
                    <button onclick="TeacherGrammarExercise.viewExerciseLibrary()"
                            class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-lg">
                        <i class="fas fa-book mr-2"></i>查看题库
                    </button>
                    <button onclick="TeacherGrammarExercise.checkAdminPermission('generateAllExercises')"
                            class="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 ${!Auth.hasAdminPermission() ? 'opacity-75' : ''}">
                        <i class="fas fa-magic mr-2"></i>一键生成练习库
                        ${!Auth.hasAdminPermission() ? '<i class="fas fa-lock ml-2 text-sm"></i>' : ''}
                    </button>
                    <button onclick="TeacherGrammarExercise.exportStatistics()"
                            class="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                        <i class="fas fa-download mr-2"></i>导出统计报告
                    </button>
                    <button onclick="TeacherGrammarExercise.checkAdminPermission('clearAllData')"
                            class="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 ${!Auth.hasAdminPermission() ? 'opacity-75' : ''}">
                        <i class="fas fa-trash mr-2"></i>清空练习数据
                        ${!Auth.hasAdminPermission() ? '<i class="fas fa-lock ml-2 text-sm"></i>' : ''}
                    </button>
                </div>
                
                <!-- 语法点掌握情况 -->
                <div class="bg-white rounded-xl shadow-sm p-6 mb-8">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">
                        <i class="fas fa-chart-bar text-blue-500 mr-2"></i>语法点掌握情况 (班级平均)
                    </h3>
                    <div class="space-y-3">
                        ${this.renderGrammarPointStats(allGrammarPoints, allStudents).slice(0, 10).join('')}
                    </div>
                    ${allGrammarPoints.length > 10 ? `
                        <div class="text-center mt-4">
                            <button onclick="TeacherGrammarExercise.showAllGrammarStats()" 
                                    class="text-blue-600 hover:text-blue-800">
                                查看全部 ${allGrammarPoints.length} 个语法点 <i class="fas fa-chevron-down ml-1"></i>
                            </button>
                        </div>
                    ` : ''}
                </div>
                
                <!-- 学生列表 -->
                <div class="bg-white rounded-xl shadow-sm p-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">
                        <i class="fas fa-users text-blue-500 mr-2"></i>学生学习详情
                    </h3>
                    <div class="overflow-x-auto">
                        <table class="w-full">
                            <thead>
                                <tr class="border-b-2 border-gray-200">
                                    <th class="text-left py-3 px-4 text-gray-600 font-medium">学生</th>
                                    <th class="text-center py-3 px-4 text-gray-600 font-medium">已学习语法点</th>
                                    <th class="text-center py-3 px-4 text-gray-600 font-medium">练习次数</th>
                                    <th class="text-center py-3 px-4 text-gray-600 font-medium">正确率</th>
                                    <th class="text-center py-3 px-4 text-gray-600 font-medium">最后练习</th>
                                    <th class="text-center py-3 px-4 text-gray-600 font-medium">操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${allStudents.map(student => this.renderStudentRow(student)).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    },
    
    /**
     * 计算总体统计
     */
    calculateOverallStatistics(students) {
        let totalExercises = 0;
        let totalCorrect = 0;
        let totalWrong = 0;
        let studentsWithProgress = 0;
        let activeStudents = 0;
        
        const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
        
        students.forEach(student => {
            const progress = GrammarExerciseData.getProgressByStudent(student.id);
            if (progress.length > 0) {
                studentsWithProgress++;
                
                progress.forEach(p => {
                    totalExercises += p.totalExercises;
                    totalCorrect += p.correctCount;
                    totalWrong += p.wrongCount;
                    
                    if (p.lastPracticeAt > oneWeekAgo) {
                        activeStudents++;
                    }
                });
            }
        });
        
        const overallAccuracy = totalExercises > 0 
            ? ((totalCorrect / (totalCorrect + totalWrong)) * 100).toFixed(1) 
            : 0;
        
        const completionRate = students.length > 0
            ? ((studentsWithProgress / students.length) * 100).toFixed(1)
            : 0;
        
        const avgExercisesPerStudent = students.length > 0
            ? Math.floor(totalExercises / students.length)
            : 0;
        
        return {
            totalExercises,
            totalCorrect,
            totalWrong,
            overallAccuracy: parseFloat(overallAccuracy),
            completionRate: parseFloat(completionRate),
            studentsWithProgress,
            activeStudents,
            avgExercisesPerStudent
        };
    },
    
    /**
     * 渲染语法点统计
     */
    renderGrammarPointStats(grammarPoints, students) {
        return grammarPoints.map(gp => {
            // 统计该语法点的班级平均数据
            let totalStudents = 0;
            let totalAccuracy = 0;
            
            students.forEach(student => {
                const progress = GrammarExerciseData.getProgress(student.id, gp.id);
                if (progress) {
                    totalStudents++;
                    totalAccuracy += progress.accuracy;
                }
            });
            
            const avgAccuracy = totalStudents > 0 
                ? (totalAccuracy / totalStudents).toFixed(1) 
                : 0;
            
            const color = this.getAccuracyColor(parseFloat(avgAccuracy));
            
            return `
                <div class="flex items-center justify-between py-3 px-4 border-b border-gray-100 hover:bg-gray-50">
                    <div class="flex-1">
                        <div class="font-medium text-gray-800">${gp.name}</div>
                        <div class="text-sm text-gray-500">${gp.level} • ${gp.category}</div>
                    </div>
                    <div class="flex items-center space-x-4">
                        <div class="text-sm text-gray-600">
                            <i class="fas fa-users mr-1"></i>${totalStudents} 人
                        </div>
                        <div class="w-48">
                            <div class="flex items-center justify-between text-xs mb-1">
                                <span class="text-gray-600">平均正确率</span>
                                <span class="text-${color}-600 font-medium">${avgAccuracy}%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-${color}-500 h-2 rounded-full" style="width: ${avgAccuracy}%"></div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
    },
    
    /**
     * 渲染学生行
     */
    renderStudentRow(student) {
        const progress = GrammarExerciseData.getProgressByStudent(student.id);
        
        const totalGrammarPoints = progress.length;
        const totalExercises = progress.reduce((sum, p) => sum + p.totalExercises, 0);
        const totalCorrect = progress.reduce((sum, p) => sum + p.correctCount, 0);
        const totalWrong = progress.reduce((sum, p) => sum + p.wrongCount, 0);
        
        const accuracy = totalExercises > 0
            ? ((totalCorrect / (totalCorrect + totalWrong)) * 100).toFixed(1)
            : 0;
        
        const lastPractice = progress.length > 0
            ? Math.max(...progress.map(p => p.lastPracticeAt))
            : null;
        
        const color = this.getAccuracyColor(parseFloat(accuracy));
        
        return `
            <tr class="border-b border-gray-100 hover:bg-gray-50">
                <td class="py-4 px-4">
                    <div class="font-medium text-gray-800">${student.name}</div>
                    <div class="text-sm text-gray-500">${student.username}</div>
                </td>
                <td class="text-center py-4 px-4">
                    <span class="font-medium text-gray-800">${totalGrammarPoints}</span>
                </td>
                <td class="text-center py-4 px-4">
                    <span class="font-medium text-gray-800">${totalExercises}</span>
                </td>
                <td class="text-center py-4 px-4">
                    <span class="font-medium text-${color}-600">${accuracy}%</span>
                </td>
                <td class="text-center py-4 px-4 text-sm text-gray-600">
                    ${lastPractice ? this.formatDate(lastPractice) : '从未练习'}
                </td>
                <td class="text-center py-4 px-4">
                    <button onclick="TeacherGrammarExercise.viewStudentDetail('${student.id}')"
                            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                        查看详情
                    </button>
                </td>
            </tr>
        `;
    },
    
    /**
     * 查看学生详情
     */
    viewStudentDetail(studentId) {
        const student = DataManager.getData().users.find(u => u.id === studentId);
        if (!student) return;
        
        const progress = GrammarExerciseData.getProgressByStudent(studentId);
        
        const html = `
            <div class="max-w-6xl mx-auto">
                <div class="mb-6">
                    <button onclick="TeacherGrammarExercise.backToHome()" 
                            class="text-blue-600 hover:text-blue-800">
                        <i class="fas fa-arrow-left mr-2"></i>返回列表
                    </button>
                </div>
                
                <div class="bg-white rounded-xl shadow-sm p-8 mb-8">
                    <h2 class="text-2xl font-bold text-gray-800 mb-4">
                        <i class="fas fa-user text-blue-500 mr-2"></i>${student.name} 的学习详情
                    </h2>
                    
                    <div class="grid grid-cols-4 gap-6">
                        <div class="text-center p-4 bg-blue-50 rounded-lg">
                            <div class="text-2xl font-bold text-blue-600">${progress.length}</div>
                            <div class="text-sm text-gray-600 mt-1">学习语法点</div>
                        </div>
                        <div class="text-center p-4 bg-green-50 rounded-lg">
                            <div class="text-2xl font-bold text-green-600">
                                ${progress.reduce((sum, p) => sum + p.totalExercises, 0)}
                            </div>
                            <div class="text-sm text-gray-600 mt-1">总练习数</div>
                        </div>
                        <div class="text-center p-4 bg-purple-50 rounded-lg">
                            <div class="text-2xl font-bold text-purple-600">
                                ${progress.reduce((sum, p) => sum + p.correctCount, 0)}
                            </div>
                            <div class="text-sm text-gray-600 mt-1">正确数</div>
                        </div>
                        <div class="text-center p-4 bg-orange-50 rounded-lg">
                            <div class="text-2xl font-bold text-orange-600">
                                ${progress.filter(p => p.masteryLevel === 'excellent').length}
                            </div>
                            <div class="text-sm text-gray-600 mt-1">优秀语法点</div>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-xl shadow-sm p-8">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">各语法点详情</h3>
                    <div class="space-y-4">
                        ${progress.map(p => this.renderStudentProgressItem(p)).join('')}
                    </div>
                </div>
            </div>
        `;
        
        // 直接更新主内容区域（优先使用 Teacher 页面的 contentArea）
        const mainContent = document.getElementById('contentArea') || 
                           document.querySelector('.content-area') || 
                           document.querySelector('#app main') || 
                           document.querySelector('main');
        if (mainContent) {
            mainContent.innerHTML = html;
        } else {
            console.error('❌ 找不到主内容区域');
        }
    },
    
    /**
     * 渲染学生进度项
     */
    renderStudentProgressItem(progress) {
        const gp = window.GrammarLibrary.getGrammarPointById(progress.grammarPointId);
        if (!gp) return '';
        
        const color = this.getAccuracyColor(progress.accuracy);
        
        return `
            <div class="border-2 border-gray-100 rounded-lg p-4">
                <div class="flex items-center justify-between mb-3">
                    <div>
                        <h4 class="font-bold text-gray-800">${gp.name}</h4>
                        <div class="text-sm text-gray-600">${gp.level} • ${gp.category}</div>
                    </div>
                    <div class="text-right">
                        <div class="text-2xl font-bold text-${color}-600">${progress.accuracy}%</div>
                        <div class="text-sm text-gray-500">${progress.totalExercises} 题</div>
                    </div>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-${color}-500 h-2 rounded-full" style="width: ${progress.accuracy}%"></div>
                </div>
            </div>
        `;
    },
    
    /**
     * 查看题库
     */
    viewExerciseLibrary() {
        const exercises = GrammarExerciseData.getAllExercises();
        const grammarLibrary = window.GrammarLibrary;
        
        // 按语法点分组
        const exercisesByGrammar = {};
        exercises.forEach(ex => {
            if (!exercisesByGrammar[ex.grammarPointId]) {
                exercisesByGrammar[ex.grammarPointId] = [];
            }
            exercisesByGrammar[ex.grammarPointId].push(ex);
        });
        
        // 按类型统计
        const typeStats = {};
        exercises.forEach(ex => {
            typeStats[ex.type] = (typeStats[ex.type] || 0) + 1;
        });
        
        const typeNames = {
            'fill-in-blank': '填空题',
            'single-choice': '单选题',
            'error-correction': '改错题',
            'sentence-rewrite': '句子改写',
            'translation': '翻译题'
        };
        
        const html = `
            <div class="max-w-7xl mx-auto">
                <!-- 标题 -->
                <div class="text-center mb-8">
                    <h2 class="text-3xl font-bold text-gray-800 mb-2">
                        <i class="fas fa-book text-blue-500 mr-2"></i>练习题库
                    </h2>
                    <p class="text-gray-600">查看所有已生成的练习题</p>
                </div>
                
                <!-- 统计卡片 -->
                <div class="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
                    <div class="bg-blue-50 rounded-lg p-4 text-center">
                        <div class="text-2xl font-bold text-blue-600">${exercises.length}</div>
                        <div class="text-sm text-gray-600">总题数</div>
                    </div>
                    ${Object.entries(typeStats).map(([type, count]) => `
                        <div class="bg-gray-50 rounded-lg p-4 text-center">
                            <div class="text-2xl font-bold text-gray-700">${count}</div>
                            <div class="text-sm text-gray-600">${typeNames[type] || type}</div>
                        </div>
                    `).join('')}
                </div>
                
                <!-- 返回按钮 -->
                <div class="mb-6">
                    <button onclick="TeacherGrammarExercise.backToHome()"
                            class="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">
                        <i class="fas fa-arrow-left mr-2"></i>返回首页
                    </button>
                </div>
                
                <!-- 题库内容 -->
                <div class="bg-white rounded-xl shadow-sm p-6">
                    ${exercises.length === 0 ? `
                        <div class="text-center py-12">
                            <i class="fas fa-inbox text-gray-300 text-6xl mb-4"></i>
                            <p class="text-gray-500 text-lg">题库为空</p>
                            <p class="text-gray-400 text-sm mt-2">请点击"一键生成练习库"按钮生成题目</p>
                            <button onclick="TeacherGrammarExercise.backToHome()"
                                    class="mt-4 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700">
                                <i class="fas fa-magic mr-2"></i>去生成题库
                            </button>
                        </div>
                    ` : `
                        <div class="space-y-6">
                            ${Object.entries(exercisesByGrammar).map(([grammarId, exs]) => {
                                const grammarPoint = grammarLibrary.getGrammarPointById(grammarId);
                                return `
                                    <div class="border rounded-lg p-4">
                                        <h3 class="text-lg font-bold text-gray-800 mb-3">
                                            <i class="fas fa-graduation-cap text-blue-500 mr-2"></i>
                                            ${grammarPoint ? grammarPoint.title : grammarId}
                                            <span class="text-sm font-normal text-gray-500 ml-2">(${exs.length} 题)</span>
                                        </h3>
                                        <div class="space-y-2">
                                            ${exs.slice(0, 3).map((ex, idx) => `
                                                <div class="bg-gray-50 rounded p-3 text-sm">
                                                    <div class="flex items-center gap-2 mb-1">
                                                        <span class="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">${typeNames[ex.type]}</span>
                                                        <span class="px-2 py-0.5 bg-gray-200 text-gray-700 rounded text-xs">${ex.difficulty}</span>
                                                    </div>
                                                    <div class="text-gray-700">${ex.question}</div>
                                                    ${ex.options ? `
                                                        <div class="mt-2 grid grid-cols-2 gap-1 text-xs text-gray-600">
                                                            ${ex.options.map((opt, i) => `
                                                                <div class="${ex.correctAnswer === String.fromCharCode(65 + i) ? 'text-green-600 font-bold' : ''}">
                                                                    ${String.fromCharCode(65 + i)}. ${opt}
                                                                </div>
                                                            `).join('')}
                                                        </div>
                                                    ` : ''}
                                                </div>
                                            `).join('')}
                                            ${exs.length > 3 ? `
                                                <div class="text-center text-sm text-gray-500">
                                                    ... 还有 ${exs.length - 3} 题
                                                </div>
                                            ` : ''}
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    `}
                </div>
            </div>
        `;
        
        // 直接更新主内容区域（优先使用 Teacher 页面的 contentArea）
        const mainContent = document.getElementById('contentArea') || 
                           document.querySelector('.content-area') || 
                           document.querySelector('#app main') || 
                           document.querySelector('main');
        if (mainContent) {
            mainContent.innerHTML = html;
        } else {
            console.error('❌ 找不到主内容区域');
        }
    },
    
    /**
     * 一键生成练习库
     */
    async generateAllExercises() {
        if (!confirm('确定要生成练习库吗？\n\n这将为所有70个语法点生成约1,750道练习题，可能需要几秒钟时间。')) {
            return;
        }
        
        // 显示加载提示
        const contentArea = document.getElementById('contentArea') || 
                            document.querySelector('.content-area') || 
                            document.querySelector('#app main') || 
                            document.querySelector('main');
        if (contentArea) {
            contentArea.innerHTML = `
                <div style="text-align: center; padding: 100px 20px;">
                    <div style="font-size: 48px; margin-bottom: 20px;">⏳</div>
                    <h2>正在生成练习库...</h2>
                    <p style="color: #666;">为70个语法点生成约1,750道练习题，请稍候</p>
                </div>
            `;
        }
        
        setTimeout(() => {
            try {
                const stats = GrammarExerciseGenerator.generateAllExercises(25);
                
                alert(`✅ 练习库生成成功！\n\n📊 统计信息：\n• 总题数：${stats.totalGenerated} 题\n• 填空题：${stats.byType['fill-in-blank']} 题\n• 单选题：${stats.byType['single-choice']} 题\n• 改错题：${stats.byType['error-correction']} 题\n• 句子改写：${stats.byType['sentence-rewrite']} 题\n• 翻译题：${stats.byType['translation']} 题`);
                
                this.backToHome();
            } catch (error) {
                alert('❌ 生成失败：' + error.message);
            }
        }, 100);
    },
    
    /**
     * 导出统计报告
     */
    exportStatistics() {
        const allStudents = DataManager.getData().users.filter(u => u.role === 'student');
        const stats = this.calculateOverallStatistics(allStudents);
        
        const report = {
            generatedAt: new Date().toLocaleString('zh-CN'),
            overallStats: stats,
            studentDetails: allStudents.map(student => {
                const progress = GrammarExerciseData.getProgressByStudent(student.id);
                return {
                    name: student.name,
                    username: student.username,
                    grammarPointsLearned: progress.length,
                    totalExercises: progress.reduce((sum, p) => sum + p.totalExercises, 0),
                    accuracy: progress.length > 0
                        ? (progress.reduce((sum, p) => sum + p.correctCount, 0) / 
                           progress.reduce((sum, p) => sum + p.totalExercises, 0) * 100).toFixed(1)
                        : 0
                };
            })
        };
        
        const dataStr = JSON.stringify(report, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `grammar_exercise_report_${Date.now()}.json`;
        link.click();
        
        alert('✅ 统计报告已导出！');
    },
    
    /**
     * 清空所有练习数据
     */
    clearAllData() {
        if (!confirm('⚠️ 警告：此操作将清空所有学生的练习记录和进度！\n\n确定要继续吗？')) {
            return;
        }
        
        GrammarExerciseData.clearAllRecords();
        GrammarExerciseData.clearAllProgress();
        
        alert('✅ 所有练习数据已清空！');
        this.backToHome();
    },
    
    /**
     * 显示所有语法点统计
     */
    showAllGrammarStats() {
        const allStudents = DataManager.getData().users.filter(u => u.role === 'student');
        const grammarLibrary = window.GrammarLibrary;
        const allGrammarPoints = grammarLibrary.getAllGrammarPoints();
        
        const statsHtml = this.renderGrammarPointStats(allGrammarPoints, allStudents);
        
        const html = `
            <div class="max-w-7xl mx-auto">
                <!-- 标题 -->
                <div class="text-center mb-8">
                    <h2 class="text-3xl font-bold text-gray-800 mb-2">
                        <i class="fas fa-chart-bar text-blue-500 mr-2"></i>全部语法点掌握情况
                    </h2>
                    <p class="text-gray-600">班级平均掌握度统计 (共 ${allGrammarPoints.length} 个语法点)</p>
                </div>
                
                <!-- 返回按钮 -->
                <div class="mb-6">
                    <button onclick="TeacherGrammarExercise.backToHome()" 
                            class="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">
                        <i class="fas fa-arrow-left mr-2"></i>返回
                    </button>
                </div>
                
                <!-- 语法点列表 -->
                <div class="bg-white rounded-xl shadow-sm p-6">
                    <div class="space-y-3">
                        ${statsHtml.join('')}
                    </div>
                </div>
                
                <!-- 统计说明 -->
                <div class="mt-6 bg-blue-50 rounded-xl p-4">
                    <h4 class="font-bold text-blue-800 mb-2">
                        <i class="fas fa-info-circle mr-2"></i>统计说明
                    </h4>
                    <ul class="text-sm text-blue-700 space-y-1">
                        <li>• <strong>掌握度</strong>：基于学生练习的正确率和完成度综合计算</li>
                        <li>• <strong>练习人数</strong>：完成过该语法点练习的学生数量</li>
                        <li>• <strong>平均正确率</strong>：所有学生在该语法点上的平均正确率</li>
                        <li>• <strong>颜色标识</strong>：
                            <span class="text-green-600 font-medium">绿色(85%+)</span>、
                            <span class="text-blue-600 font-medium">蓝色(70-84%)</span>、
                            <span class="text-yellow-600 font-medium">黄色(60-69%)</span>、
                            <span class="text-red-600 font-medium">红色(<60%)</span>
                        </li>
                    </ul>
                </div>
            </div>
        `;
        
        // 直接更新主内容区域（优先使用 Teacher 页面的 contentArea）
        const mainContent = document.getElementById('contentArea') || 
                           document.querySelector('.content-area') || 
                           document.querySelector('#app main') || 
                           document.querySelector('main');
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
        const html = this.renderTeacherExerciseHome();
        // 优先查找管理员界面的内容区域（v6.4）
        const mainContent = document.getElementById('contentManageArea') ||  // 管理员的内容管理区域
                           document.getElementById('contentArea') ||         // 教师的内容区域
                           document.querySelector('.content-area') || 
                           document.querySelector('#app main') || 
                           document.querySelector('main');
        if (mainContent) {
            mainContent.innerHTML = html;
            console.log('✅ 已返回语法练习管理首页');
        } else {
            console.error('❌ 找不到主内容区域，尝试的选择器：#contentManageArea, #contentArea, .content-area, #app main, main');
        }
    },
    
    // 辅助方法
    getAccuracyLevel(accuracy) {
        if (accuracy >= 90) return '非常优秀';
        if (accuracy >= 80) return '优秀';
        if (accuracy >= 70) return '良好';
        if (accuracy >= 60) return '及格';
        return '需加油';
    },
    
    getAccuracyColor(accuracy) {
        if (accuracy >= 85) return 'green';
        if (accuracy >= 70) return 'blue';
        if (accuracy >= 60) return 'yellow';
        return 'red';
    },
    
    formatDate(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;
        
        if (diff < 86400000) {
            const hours = Math.floor(diff / 3600000);
            return hours > 0 ? `${hours}小时前` : '刚刚';
        }
        
        if (diff < 604800000) {
            const days = Math.floor(diff / 86400000);
            return `${days}天前`;
        }
        
        return date.toLocaleDateString('zh-CN');
    },
    
    // 检查管理员权限
    checkAdminPermission(action) {
        if (Auth.hasAdminPermission()) {
            // 有权限，执行对应操作
            if (action === 'generateAllExercises') {
                this.generateAllExercises();
            } else if (action === 'clearAllData') {
                this.clearAllData();
            }
        } else {
            // 无权限，显示提示
            const actionName = action === 'generateAllExercises' ? '一键生成练习库' : '清空练习数据';
            alert(`⚠️ 权限不足\n\n"${actionName}"功能需要管理员权限才能操作。\n\n为了保护系统数据安全，此功能仅限管理员使用。\n\n如需使用此功能，请联系系统管理员。`);
        }
    }
};

// 暴露到全局作用域
window.TeacherGrammarExercise = TeacherGrammarExercise;

// 模块加载确认
console.log('✅ TeacherGrammarExercise 模块已加载');
console.log('✅ TeacherGrammarExercise 已暴露到 window 对象');
