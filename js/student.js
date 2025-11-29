// 学生端模块 - Student Module

const Student = {
    currentPage: 'dashboard',
    currentWord: null,
    currentWordIndex: 0,
    filteredWords: [],
    currentQuestion: null,
    currentQuestionIndex: 0,
    filteredQuestions: [],
    userAnswers: [],
    voicesLoaded: false,
    
    // 初始化语音引擎
    initVoices() {
        if ('speechSynthesis' in window) {
            // 加载语音列表
            const loadVoices = () => {
                const voices = window.speechSynthesis.getVoices();
                if (voices.length > 0) {
                    this.voicesLoaded = true;
                    console.log('语音引擎已加载，可用语音数量:', voices.length);
                    
                    // 输出可用的英语语音
                    const enVoices = voices.filter(v => v.lang.startsWith('en-'));
                    console.log('可用的英语语音:', enVoices.map(v => `${v.name} (${v.lang})`));
                }
            };
            
            // 某些浏览器需要异步加载
            if (window.speechSynthesis.getVoices().length > 0) {
                loadVoices();
            } else {
                window.speechSynthesis.onvoiceschanged = loadVoices;
            }
        }
    },
    
    // 渲染学生端主界面
    render() {
        return `
            <div class="flex h-screen bg-gray-50">
                <!-- Sidebar -->
                ${this.renderSidebar()}
                
                <!-- Main Content -->
                <div class="flex-1 flex flex-col overflow-hidden">
                    <!-- Top Navbar -->
                    ${this.renderNavbar()}
                    
                    <!-- Page Content -->
                    <main class="flex-1 overflow-y-auto p-6">
                        <div id="studentContent" class="fade-in">
                            ${this.renderContent()}
                        </div>
                    </main>
                </div>
            </div>
        `;
    },
    
    // 渲染侧边栏
    renderSidebar() {
        const menuItems = [
            { id: 'dashboard', icon: 'fa-home', label: '首页' },
            { id: 'word-practice', icon: 'fa-book', label: '单词练习' },
            { id: 'grammar-learning', icon: 'fa-book-open', label: '语法点学习' },
            { id: 'grammar-exercise', icon: 'fa-dumbbell', label: '智能语法练习', badge: 'NEW' },
            { id: 'grammar-progress', icon: 'fa-chart-line', label: '语法学习进度', badge: 'NEW' },
            // 旧版语法练习已移除
            { id: 'check-in', icon: 'fa-calendar-check', label: '每日打卡' },
            { id: 'learning-records', icon: 'fa-chart-line', label: '学习记录' }
        ];
        
        return `
            <div class="w-64 bg-white shadow-lg">
                <div class="p-6 border-b">
                    <div class="flex items-center space-x-3">
                        <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                            <i class="fas fa-graduation-cap text-white text-xl"></i>
                        </div>
                        <div>
                            <h2 class="font-bold text-gray-800">英语学习</h2>
                            <p class="text-xs text-gray-500">English Learning</p>
                        </div>
                    </div>
                </div>
                
                <nav class="p-4">
                    ${menuItems.map(item => `
                        <button
                            onclick="Student.navigateTo('${item.id}')"
                            class="w-full flex items-center justify-between px-4 py-3 mb-2 rounded-lg transition-all ${
                                this.currentPage === item.id ? 'sidebar-active' : 'hover:bg-gray-100'
                            }"
                        >
                            <div class="flex items-center space-x-3">
                                <i class="fas ${item.icon} w-5"></i>
                                <span class="font-medium">${item.label}</span>
                            </div>
                            ${item.badge ? `<span class="px-2 py-0.5 bg-green-500 text-white text-xs rounded-full">${item.badge}</span>` : ''}
                        </button>
                    `).join('')}
                </nav>
            </div>
        `;
    },
    
    // 渲染顶部导航栏
    renderNavbar() {
        const user = Auth.getCurrentUser();
        return `
            <div class="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
                <div>
                    <h1 class="text-2xl font-bold text-gray-800">
                        ${this.getPageTitle()}
                    </h1>
                    <p class="text-sm text-gray-500">
                        ${this.getPageSubtitle()}
                    </p>
                </div>
                
                <div class="flex items-center space-x-4">
                    <div class="text-right">
                        <p class="font-medium text-gray-800">${user.name}</p>
                        <p class="text-xs text-gray-500">${user.grade} ${user.class}</p>
                    </div>
                    <button 
                        onclick="Auth.logout(); App.render();"
                        class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
                    >
                        <i class="fas fa-sign-out-alt mr-2"></i>退出
                    </button>
                </div>
            </div>
        `;
    },
    
    // 获取页面标题
    getPageTitle() {
        const titles = {
            'dashboard': '学习中心',
            'word-practice': '单词练习',
            'grammar-learning': '语法点学习',
            // 'grammar-practice' 已移除 - 旧版语法练习
            'check-in': '每日打卡',
            'learning-records': '学习记录'
        };
        return titles[this.currentPage] || '学习中心';
    },
    
    // 获取页面副标题
    getPageSubtitle() {
        const subtitles = {
            'dashboard': '今天也要努力学习哦！',
            'word-practice': '通过练习掌握更多词汇',
            'grammar-learning': '系统学习 Grammar in Use 语法知识点',
            // 'grammar-practice' 已移除 - 旧版语法练习
            'check-in': '坚持打卡，养成学习好习惯',
            'learning-records': '查看你的学习进度和成果'
        };
        return subtitles[this.currentPage] || '';
    },
    
    // 导航到指定页面
    navigateTo(page) {
        this.currentPage = page;
        document.getElementById('app').innerHTML = this.render();
        
        // 页面渲染后的初始化
        if (page === 'learning-records') {
            // 延迟初始化图表，确保 DOM 已渲染
            setTimeout(() => this.initLearningChart(), 100);
        }
    },
    
    // 渲染内容区域
    renderContent() {
        switch (this.currentPage) {
            case 'dashboard':
                return this.renderDashboard();
            case 'word-practice':
                return this.renderWordPractice();
            case 'grammar-learning':
                return this.renderGrammarLearning();
            case 'grammar-exercise':
                return this.renderGrammarExercise();
            case 'grammar-progress':
                return this.renderGrammarProgressTracker();
            // case 'grammar-practice' 已移除 - 旧版语法练习
            case 'check-in':
                return this.renderCheckIn();
            case 'learning-records':
                return this.renderLearningRecords();
            default:
                return this.renderDashboard();
        }
    },
    
    // 渲染语法点学习界面
    renderGrammarLearning() {
        // 使用新的语法点学习模块
        if (window.StudentGrammarLearning) {
            return StudentGrammarLearning.renderGrammarLearningHome();
        }
        
        // 兜底：如果模块未加载，显示提示
        return `
            <div class="max-w-4xl mx-auto">
                <div class="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
                    <i class="fas fa-exclamation-triangle text-yellow-500 text-3xl mb-4"></i>
                    <p class="text-gray-700 mb-4">语法点学习模块加载中...</p>
                    <button onclick="location.reload()" class="btn-primary px-6 py-2 rounded-lg">
                        刷新页面
                    </button>
                </div>
            </div>
        `;
    },
    
    // 渲染智能语法练习界面 (v5.0)
    renderGrammarExercise() {
        console.log('🔍 renderGrammarExercise 被调用');
        console.log('StudentGrammarExercise 类型:', typeof window.StudentGrammarExercise);
        
        // 使用新的智能语法练习模块
        if (window.StudentGrammarExercise) {
            console.log('✅ StudentGrammarExercise 存在');
            return StudentGrammarExercise.renderExerciseHome();
        }
        
        // 兜底：如果模块未加载，显示提示
        console.warn('⚠️ StudentGrammarExercise 不存在');
        return `
            <div class="max-w-4xl mx-auto">
                <div class="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
                    <i class="fas fa-exclamation-triangle text-yellow-500 text-3xl mb-4"></i>
                    <p class="text-gray-700 mb-4">智能语法练习模块加载中...</p>
                    <p class="text-sm text-gray-600 mb-4">请按 F12 打开控制台查看详细信息</p>
                    <button onclick="location.reload()" class="btn-primary px-6 py-2 rounded-lg">
                        刷新页面
                    </button>
                </div>
            </div>
        `;
    },
    
    // 渲染语法学习进度界面 (v5.0)
    renderGrammarProgressTracker() {
        console.log('🔍 renderGrammarProgressTracker 被调用');
        console.log('GrammarProgressTracker 类型:', typeof window.GrammarProgressTracker);
        
        // 使用新的进度追踪模块
        if (window.GrammarProgressTracker) {
            console.log('✅ GrammarProgressTracker 存在');
            return GrammarProgressTracker.renderStudentProgress();
        }
        
        // 兜底：如果模块未加载，显示提示
        console.warn('⚠️ GrammarProgressTracker 不存在');
        return `
            <div class="max-w-4xl mx-auto">
                <div class="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
                    <i class="fas fa-exclamation-triangle text-yellow-500 text-3xl mb-4"></i>
                    <p class="text-gray-700 mb-4">语法学习进度模块加载中...</p>
                    <p class="text-sm text-gray-600 mb-4">请按 F12 打开控制台查看详细信息</p>
                    <button onclick="location.reload()" class="btn-primary px-6 py-2 rounded-lg">
                        刷新页面
                    </button>
                </div>
            </div>
        `;
    },
    
    // 渲染Dashboard
    renderDashboard() {
        const user = Auth.getCurrentUser();
        const data = DataManager.getData();
        
        // ✅ v5.2.5: 数据保护
        if (!data || !data.learningRecords || !data.checkInRecords) {
            console.error('❌ 数据不完整，无法渲染Dashboard');
            return `
                <div class="flex items-center justify-center h-screen">
                    <div class="text-center">
                        <div class="text-6xl mb-4">⚠️</div>
                        <h2 class="text-2xl font-bold text-gray-800 mb-2">数据加载中...</h2>
                        <p class="text-gray-600">请稍候或刷新页面</p>
                        <button onclick="location.reload()" class="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                            刷新页面
                        </button>
                    </div>
                </div>
            `;
        }
        
        // 获取学生的学习记录
        const myRecords = data.learningRecords.filter(r => r.studentId === user.id);
        const todayRecords = myRecords.filter(r => r.date === new Date().toISOString().split('T')[0]);
        
        // 计算统计数据
        const totalWords = todayRecords.filter(r => r.type === 'word').reduce((sum, r) => sum + r.completedCount, 0);
        const totalGrammar = todayRecords.filter(r => r.type === 'grammar').reduce((sum, r) => sum + r.completedCount, 0);
        
        // 获取本周记录
        const weekRecords = myRecords.filter(r => {
            const recordDate = new Date(r.date);
            const weekAgo = new Date();
            weekAgo.setDate(weekAgo.getDate() - 7);
            return recordDate >= weekAgo;
        });
        
        const weekCompletion = weekRecords.length;
        
        // 获取连续打卡天数
        const checkInRecord = data.checkInRecords.find(r => r.studentId === user.id);
        let consecutiveDays = 0;
        if (checkInRecord && checkInRecord.checkInDays && Array.isArray(checkInRecord.checkInDays)) {
            const sortedDays = checkInRecord.checkInDays
                .map(d => new Date(d.date))
                .sort((a, b) => b - a);
            
            let currentDate = new Date();
            currentDate.setHours(0, 0, 0, 0);
            
            for (let day of sortedDays) {
                day.setHours(0, 0, 0, 0);
                const diffDays = Math.floor((currentDate - day) / (1000 * 60 * 60 * 24));
                
                if (diffDays === consecutiveDays) {
                    consecutiveDays++;
                } else {
                    break;
                }
            }
        }
        
        // 获取最近学习记录
        const recentRecords = myRecords.slice(0, 5);
        
        return `
            <div class="space-y-6">
                <!-- 统计卡片 -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white card-hover">
                        <div class="flex items-center justify-between mb-4">
                            <div>
                                <p class="text-blue-100 text-sm">今日单词</p>
                                <h3 class="text-3xl font-bold mt-1">${totalWords}</h3>
                            </div>
                            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                                <i class="fas fa-book text-2xl"></i>
                            </div>
                        </div>
                        <p class="text-blue-100 text-sm">
                            <i class="fas fa-arrow-up mr-1"></i>继续加油！
                        </p>
                    </div>
                    
                    <div class="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white card-hover">
                        <div class="flex items-center justify-between mb-4">
                            <div>
                                <p class="text-purple-100 text-sm">今日语法</p>
                                <h3 class="text-3xl font-bold mt-1">${totalGrammar}</h3>
                            </div>
                            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                                <i class="fas fa-spell-check text-2xl"></i>
                            </div>
                        </div>
                        <p class="text-purple-100 text-sm">
                            <i class="fas fa-arrow-up mr-1"></i>做得很好！
                        </p>
                    </div>
                    
                    <div class="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white card-hover">
                        <div class="flex items-center justify-between mb-4">
                            <div>
                                <p class="text-green-100 text-sm">本周完成</p>
                                <h3 class="text-3xl font-bold mt-1">${weekCompletion}</h3>
                            </div>
                            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                                <i class="fas fa-tasks text-2xl"></i>
                            </div>
                        </div>
                        <p class="text-green-100 text-sm">
                            <i class="fas fa-check mr-1"></i>保持节奏！
                        </p>
                    </div>
                    
                    <div class="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white card-hover">
                        <div class="flex items-center justify-between mb-4">
                            <div>
                                <p class="text-orange-100 text-sm">连续打卡</p>
                                <h3 class="text-3xl font-bold mt-1">${consecutiveDays}</h3>
                            </div>
                            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                                <i class="fas fa-fire text-2xl"></i>
                            </div>
                        </div>
                        <p class="text-orange-100 text-sm">
                            <i class="fas fa-trophy mr-1"></i>坚持就是胜利！
                        </p>
                    </div>
                </div>
                
                <!-- 快速操作 -->
                <div class="bg-white rounded-xl shadow-sm p-6">
                    <h3 class="text-lg font-bold text-gray-800 mb-4">
                        <i class="fas fa-bolt text-yellow-500 mr-2"></i>快速开始
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <button 
                            onclick="Student.navigateTo('word-practice')"
                            class="p-4 border-2 border-blue-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-left"
                        >
                            <i class="fas fa-book text-blue-500 text-2xl mb-2"></i>
                            <h4 class="font-bold text-gray-800">单词练习</h4>
                            <p class="text-sm text-gray-500 mt-1">学习新单词并造句</p>
                        </button>
                        
                        <button 
                            onclick="Student.navigateTo('grammar-exercise')"
                            class="p-4 border-2 border-purple-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all text-left"
                        >
                            <i class="fas fa-dumbbell text-purple-500 text-2xl mb-2"></i>
                            <h4 class="font-bold text-gray-800">智能语法练习</h4>
                            <p class="text-sm text-gray-500 mt-1">v5.1 智能语法训练系统</p>
                        </button>
                        
                        <button 
                            onclick="Student.navigateTo('check-in')"
                            class="p-4 border-2 border-green-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all text-left"
                        >
                            <i class="fas fa-calendar-check text-green-500 text-2xl mb-2"></i>
                            <h4 class="font-bold text-gray-800">每日打卡</h4>
                            <p class="text-sm text-gray-500 mt-1">记录今天的学习</p>
                        </button>
                    </div>
                </div>
                
                <!-- 最近学习记录 -->
                <div class="bg-white rounded-xl shadow-sm p-6">
                    <h3 class="text-lg font-bold text-gray-800 mb-4">
                        <i class="fas fa-history text-gray-500 mr-2"></i>最近学习
                    </h3>
                    ${recentRecords.length > 0 ? `
                        <div class="space-y-3">
                            ${recentRecords.map(record => `
                                <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div class="flex items-center space-x-4">
                                        <div class="w-10 h-10 rounded-lg ${
                                            record.type === 'word' ? 'bg-blue-100' : 'bg-purple-100'
                                        } flex items-center justify-center">
                                            <i class="fas ${
                                                record.type === 'word' ? 'fa-book text-blue-500' : 'fa-spell-check text-purple-500'
                                            }"></i>
                                        </div>
                                        <div>
                                            <p class="font-medium text-gray-800">
                                                ${record.textbook} ${record.level} ${record.unit}
                                            </p>
                                            <p class="text-sm text-gray-500">${record.date}</p>
                                        </div>
                                    </div>
                                    <div class="text-right">
                                        <p class="font-bold text-gray-800">${record.accuracy}%</p>
                                        <p class="text-sm text-gray-500">${record.completedCount}题</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    ` : `
                        <div class="text-center py-8 text-gray-500">
                            <i class="fas fa-inbox text-4xl mb-3"></i>
                            <p>还没有学习记录，开始你的学习之旅吧！</p>
                        </div>
                    `}
                </div>
            </div>
        `;
    },
    
    // 渲染单词练习
    renderWordPractice() {
        if (!this.currentWord) {
            return this.renderWordSelection();
        } else {
            return this.renderWordPracticeContent();
        }
    },
    
    // 渲染单词选择界面
    renderWordSelection() {
        const data = DataManager.getData();
        const textbooks = Utils.getUniqueTextbooks(data.words);
        
        return `
            <div class="max-w-4xl mx-auto">
                <div class="bg-white rounded-xl shadow-sm p-8">
                    <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">
                        <i class="fas fa-book text-blue-500 mr-2"></i>选择练习内容
                    </h2>
                    
                    <form onsubmit="Student.startWordPractice(event)" class="space-y-6">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">教材</label>
                            <select 
                                id="wordTextbook" 
                                onchange="Student.updateWordLevels()"
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                required
                            >
                                <option value="">请选择教材</option>
                                ${textbooks.map(t => `<option value="${t}">${t}</option>`).join('')}
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">级别</label>
                            <select 
                                id="wordLevel" 
                                onchange="Student.updateWordUnits()"
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                required
                                disabled
                            >
                                <option value="">请先选择教材</option>
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">单元</label>
                            <select 
                                id="wordUnit" 
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                required
                                disabled
                            >
                                <option value="">请先选择级别</option>
                            </select>
                        </div>
                        
                        <button 
                            type="submit" 
                            class="w-full btn-primary text-white py-3 rounded-lg font-medium text-lg"
                        >
                            <i class="fas fa-play mr-2"></i>开始练习
                        </button>
                    </form>
                </div>
            </div>
        `;
    },
    
    // 更新级别选项
    updateWordLevels() {
        const textbook = document.getElementById('wordTextbook').value;
        const data = DataManager.getData();
        const levels = Utils.getUniqueLevels(data.words, textbook);
        
        const levelSelect = document.getElementById('wordLevel');
        levelSelect.disabled = false;
        levelSelect.innerHTML = `
            <option value="">请选择级别</option>
            ${levels.map(l => `<option value="${l}">${Utils.formatLevel(l)}</option>`).join('')}
        `;
        
        document.getElementById('wordUnit').disabled = true;
        document.getElementById('wordUnit').innerHTML = '<option value="">请先选择级别</option>';
    },
    
    // 更新单元选项
    updateWordUnits() {
        const textbook = document.getElementById('wordTextbook').value;
        const level = document.getElementById('wordLevel').value;
        const data = DataManager.getData();
        const units = Utils.getUniqueUnits(data.words, textbook, level);
        
        const user = Auth.getCurrentUser();
        const unitSelect = document.getElementById('wordUnit');
        unitSelect.disabled = false;
        unitSelect.innerHTML = `
            <option value="">请选择单元</option>
            ${units.map((u, index) => {
                const isUnlocked = MembershipManager.isWordUnitUnlocked(user.id, textbook, level, u);
                return `<option value="${u}" ${!isUnlocked ? 'disabled' : ''}>${Utils.formatUnit(u)}${!isUnlocked ? ' 🔒' : ''}</option>`;
            }).join('')}
        `;
    },
    
    // 开始单词练习
    startWordPractice(event) {
        event.preventDefault();
        
        const textbook = document.getElementById('wordTextbook').value;
        const level = document.getElementById('wordLevel').value;
        const unit = document.getElementById('wordUnit').value;
        
        // 检查权限
        const user = Auth.getCurrentUser();
        if (!MembershipManager.isWordUnitUnlocked(user.id, textbook, level, unit)) {
            MembershipManager.showUpgradePrompt('word');
            return;
        }
        
        const data = DataManager.getData();
        this.filteredWords = data.words.filter(w => 
            w.textbook === textbook && w.level === level && w.unit === unit
        );
        
        if (this.filteredWords.length === 0) {
            alert('该章节暂无单词数据');
            return;
        }
        
        this.currentWordIndex = 0;
        this.currentWord = this.filteredWords[0];
        this.navigateTo('word-practice');
    },
    
    // 渲染单词练习内容
    renderWordPracticeContent() {
        const word = this.currentWord;
        const progress = ((this.currentWordIndex + 1) / this.filteredWords.length) * 100;
        
        return `
            <div class="max-w-4xl mx-auto">
                <!-- Progress -->
                <div class="mb-6">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-sm font-medium text-gray-700">
                            第 ${this.currentWordIndex + 1} / ${this.filteredWords.length} 个单词
                        </span>
                        <span class="text-sm font-medium text-gray-700">${Math.round(progress)}%</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2">
                        <div class="bg-blue-500 h-2 rounded-full transition-all" style="width: ${progress}%"></div>
                    </div>
                </div>
                
                <!-- Word Card -->
                <div class="bg-white rounded-xl shadow-lg p-8 mb-6">
                    <div class="text-center mb-8">
                        <div class="inline-block">
                            <h1 class="text-5xl font-bold text-gray-800 mb-3">${word.word}</h1>
                            <div class="flex items-center justify-center space-x-4">
                                <span class="text-xl text-gray-600">${word.phonetic}</span>
                                <button 
                                    onclick="Student.speakWord('${word.word}')"
                                    class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl active:scale-95"
                                    title="点击发音（英式/美式）"
                                >
                                    <i class="fas fa-volume-up"></i>
                                </button>
                                <span class="text-xs text-gray-400">点击听发音</span>
                            </div>
                        </div>
                        
                        <div class="mt-4 inline-flex items-center space-x-4">
                            <span class="px-4 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                                ${word.partOfSpeech}
                            </span>
                            ${word.chineseMeaning ? `<span class="text-lg text-gray-700">${word.chineseMeaning}</span>` : '<span class="text-sm text-gray-400 italic">（暂无释义）</span>'}
                        </div>
                    </div>
                    
                    <!-- Example Sentences -->
                    ${word.exampleSentence ? `
                    <div class="bg-blue-50 rounded-lg p-6 mb-6">
                        <h3 class="font-bold text-gray-800 mb-3">
                            <i class="fas fa-lightbulb text-yellow-500 mr-2"></i>参考例句
                        </h3>
                        <ul class="space-y-3">
                            <li class="text-gray-700">
                                <i class="fas fa-quote-left text-gray-400 text-xs mr-2"></i>
                                <span class="font-medium">${word.exampleSentence}</span>
                            </li>
                            ${word.sentenceTranslation ? `
                            <li class="text-gray-600 text-sm pl-5">
                                <i class="fas fa-language text-gray-400 mr-2"></i>${word.sentenceTranslation}
                            </li>
                            ` : ''}
                        </ul>
                    </div>
                    ` : ''}
                    
                    <!-- Sentence Input -->
                    <form onsubmit="Student.submitWordPractice(event)">
                        <h3 class="font-bold text-gray-800 mb-4">
                            <i class="fas fa-pencil-alt text-blue-500 mr-2"></i>
                            请用这个单词造三个生活相关的句子（每句至少5个单词）
                        </h3>
                        
                        <div class="space-y-4 mb-6">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">句子 1</label>
                                <textarea 
                                    id="sentence1" 
                                    required
                                    rows="2"
                                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="输入你的第一个句子..."
                                ></textarea>
                            </div>
                            
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">句子 2</label>
                                <textarea 
                                    id="sentence2" 
                                    required
                                    rows="2"
                                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="输入你的第二个句子..."
                                ></textarea>
                            </div>
                            
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">句子 3</label>
                                <textarea 
                                    id="sentence3" 
                                    required
                                    rows="2"
                                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="输入你的第三个句子..."
                                ></textarea>
                            </div>
                        </div>
                        
                        <div class="space-y-3">
                            <div class="flex space-x-4">
                                ${this.currentWordIndex < this.filteredWords.length - 1 ? `
                                    <button 
                                        type="button"
                                        onclick="Student.skipWord()"
                                        class="flex-1 px-6 py-3 border-2 border-orange-300 text-orange-600 rounded-lg font-medium hover:bg-orange-50 transition-all"
                                    >
                                        <i class="fas fa-forward mr-2"></i>跳过此题
                                    </button>
                                ` : ''}
                                <button 
                                    type="submit" 
                                    class="flex-1 btn-primary text-white px-6 py-3 rounded-lg font-medium"
                                >
                                    <i class="fas fa-check mr-2"></i>提交答案
                                </button>
                            </div>
                            <button 
                                type="button"
                                onclick="Student.exitWordPractice()"
                                class="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all"
                            >
                                <i class="fas fa-home mr-2"></i>返回首页
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;
    },
    
    // 单词发音
    speakWord(word) {
        if ('speechSynthesis' in window) {
            // 停止当前正在播放的语音
            window.speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(word);
            
            // 获取所有可用的语音
            const voices = window.speechSynthesis.getVoices();
            
            // 查找最佳的英语语音（优先级：Google US English > 其他英语语音）
            const enVoice = voices.find(voice => 
                voice.lang === 'en-US' && voice.name.includes('Google')
            ) || voices.find(voice => 
                voice.lang === 'en-US'
            ) || voices.find(voice => 
                voice.lang.startsWith('en-')
            );
            
            if (enVoice) {
                utterance.voice = enVoice;
            }
            
            // 设置发音参数
            utterance.lang = 'en-US';
            utterance.rate = 0.9;      // 语速：0.9（稍慢，更清晰）
            utterance.pitch = 1.0;     // 音调：1.0（正常）
            utterance.volume = 1.0;    // 音量：1.0（最大）
            
            // 错误处理
            utterance.onerror = function(event) {
                console.error('Speech synthesis error:', event);
            };
            
            // 播放语音
            window.speechSynthesis.speak(utterance);
        } else {
            alert('您的浏览器不支持语音功能，建议使用Chrome浏览器');
        }
    },
    
    // 提交单词练习
    submitWordPractice(event) {
        event.preventDefault();
        
        const sentence1 = document.getElementById('sentence1').value.trim();
        const sentence2 = document.getElementById('sentence2').value.trim();
        const sentence3 = document.getElementById('sentence3').value.trim();
        
        // 验证句子长度
        const sentences = [sentence1, sentence2, sentence3];
        for (let i = 0; i < sentences.length; i++) {
            const wordCount = sentences[i].split(/\s+/).length;
            if (wordCount < 5) {
                alert(`句子 ${i + 1} 太短了，请至少写5个单词`);
                return;
            }
        }
        
        // AI评分（模拟）
        const aiScore = this.calculateAIScore(sentences, this.currentWord.word);
        
        // 保存提交记录
        const data = DataManager.getData();
        const user = Auth.getCurrentUser();
        
        data.submissions.push({
            id: 'sub' + Date.now(),
            studentId: user.id,
            type: 'word',
            wordId: this.currentWord.id,
            sentences: sentences,
            aiScore: aiScore,
            submitTime: new Date().toISOString(),
            status: 'pending',
            teacherScore: null,
            teacherComment: null
        });
        
        // 更新学习记录
        const today = new Date().toISOString().split('T')[0];
        let todayRecord = data.learningRecords.find(r => 
            r.studentId === user.id && 
            r.date === today && 
            r.type === 'word' &&
            r.textbook === this.currentWord.textbook &&
            r.level === this.currentWord.level &&
            r.unit === this.currentWord.unit
        );
        
        if (todayRecord) {
            todayRecord.completedCount++;
            todayRecord.correctCount++;
        } else {
            data.learningRecords.unshift({
                id: 'lr' + Date.now(),
                studentId: user.id,
                type: 'word',
                textbook: this.currentWord.textbook,
                level: this.currentWord.level,
                unit: this.currentWord.unit,
                date: today,
                completedCount: 1,
                correctCount: 1,
                accuracy: 100,
                duration: 0,
                score: null,
                teacherComment: null
            });
        }
        
        DataManager.saveData(data);
        
        // 显示反馈
        this.showWordFeedback(aiScore, sentences);
    },
    
    // 计算AI评分（模拟）
    calculateAIScore(sentences, targetWord) {
        let score = 60; // 基础分
        
        // 检查是否包含目标单词
        sentences.forEach(sentence => {
            if (sentence.toLowerCase().includes(targetWord.toLowerCase())) {
                score += 5;
            }
            
            // 根据句子长度加分
            const wordCount = sentence.split(/\s+/).length;
            if (wordCount >= 8) score += 3;
            if (wordCount >= 12) score += 2;
            
            // 简单的复杂度检查
            if (sentence.includes(',') || sentence.includes('and') || sentence.includes('but')) {
                score += 2;
            }
        });
        
        return Math.min(score, 95); // 最高95分
    },
    
    // 显示单词反馈
    showWordFeedback(score, sentences) {
        const feedback = score >= 80 ? '非常棒！' : score >= 70 ? '做得不错！' : '继续努力！';
        const color = score >= 80 ? 'green' : score >= 70 ? 'blue' : 'orange';
        
        const modal = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 fade-in">
                <div class="bg-white rounded-2xl p-8 max-w-md mx-4 slide-in">
                    <div class="text-center mb-6">
                        <div class="w-20 h-20 bg-${color}-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-${score >= 80 ? 'trophy' : 'star'} text-${color}-500 text-4xl"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-800 mb-2">AI评分</h3>
                        <p class="text-5xl font-bold text-${color}-500 mb-2">${score}</p>
                        <p class="text-gray-600">${feedback}</p>
                    </div>
                    
                    <div class="bg-gray-50 rounded-lg p-4 mb-6">
                        <p class="text-sm text-gray-700">
                            <i class="fas fa-info-circle text-blue-500 mr-2"></i>
                            教师将会审阅你的答案并给出详细反馈
                        </p>
                    </div>
                    
                    ${this.currentWordIndex < this.filteredWords.length - 1 ? `
                        <button 
                            onclick="Student.nextWord()"
                            class="w-full btn-primary text-white py-3 rounded-lg font-medium mb-3"
                        >
                            <i class="fas fa-arrow-right mr-2"></i>下一个单词
                        </button>
                    ` : `
                        <div class="bg-green-50 border border-green-200 rounded-lg p-4 mb-3">
                            <p class="text-green-700 font-medium text-center">
                                <i class="fas fa-check-circle mr-2"></i>
                                恭喜！你已完成本单元所有单词练习
                            </p>
                        </div>
                    `}
                    
                    <button 
                        onclick="Student.exitWordPractice()"
                        class="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all"
                    >
                        <i class="fas fa-home mr-2"></i>返回首页
                    </button>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modal);
    },
    
    // 下一个单词
    nextWord() {
        const modal = document.querySelector('.fixed');
        if (modal) {
            modal.remove();
        }
        this.currentWordIndex++;
        this.currentWord = this.filteredWords[this.currentWordIndex];
        this.navigateTo('word-practice');
    },
    
    // 跳过当前单词
    skipWord() {
        if (confirm('确定要跳过这个单词吗？')) {
            if (this.currentWordIndex < this.filteredWords.length - 1) {
                this.currentWordIndex++;
                this.currentWord = this.filteredWords[this.currentWordIndex];
                this.navigateTo('word-practice');
            } else {
                alert('这已经是最后一个单词了！');
            }
        }
    },
    
    // 退出单词练习
    exitWordPractice() {
        // 关闭模态框（如果存在）
        const modal = document.querySelector('.fixed');
        if (modal) {
            modal.remove();
        }
        
        this.currentWord = null;
        this.currentWordIndex = 0;
        this.filteredWords = [];
        this.navigateTo('dashboard');
    },
    
    // 渲染语法练习 - 已移除（旧版）
    // renderGrammarPractice() - 已删除，请使用新版"智能语法练习"功能
    
    // renderGrammarSelection() - 已删除（旧版）
    
    // updateGrammarLevels() - 已删除（旧版）
    
    // updateGrammarUnits() - 已删除（旧版）
    
    // 更新语法题型 - 已移除（旧版）
    // updateGrammarTypes() - 已删除
    updateGrammarTypes_OLD() {
        const textbook = document.getElementById('grammarTextbook').value;
        const level = document.getElementById('grammarLevel').value;
        const unit = document.getElementById('grammarUnit').value;
        const data = DataManager.getData();
        
        const types = [...new Set(data.grammarQuestions
            .filter(q => q.textbook === textbook && q.level === level && q.unit === unit)
            .map(q => q.type))];
        
        const typeNames = {
            'single-choice': '单选题',
            'multiple-choice': '多选题',
            'fill-blank': '填空题',
            'correction': '改错题',
            'cloze': '完形填空',
            'translation-cn-en': '中译英',
            'translation-en-cn': '英译中'
        };
        
        const typeSelect = document.getElementById('grammarType');
        typeSelect.disabled = false;
        typeSelect.innerHTML = `
            <option value="">全部题型</option>
            ${types.map(t => `<option value="${t}">${typeNames[t]}</option>`).join('')}
        `;
    },
    
    // 开始语法练习 - 已移除（旧版）
    // startGrammarPractice() - 已删除
    startGrammarPractice_OLD(event) {
        event.preventDefault();
        
        const textbook = document.getElementById('grammarTextbook').value;
        const level = document.getElementById('grammarLevel').value;
        const unit = document.getElementById('grammarUnit').value;
        const type = document.getElementById('grammarType').value;
        
        const data = DataManager.getData();
        this.filteredQuestions = data.grammarQuestions.filter(q => 
            q.textbook === textbook && 
            q.level === level && 
            q.unit === unit &&
            (type === '' || q.type === type)
        );
        
        if (this.filteredQuestions.length === 0) {
            alert('该章节暂无题目数据');
            return;
        }
        
        this.currentQuestionIndex = 0;
        this.currentQuestion = this.filteredQuestions[0];
        this.userAnswers = [];
        this.navigateTo('grammar-practice');
    },
    
    // 渲染语法练习内容
    renderGrammarPracticeContent() {
        const question = this.currentQuestion;
        const progress = ((this.currentQuestionIndex + 1) / this.filteredQuestions.length) * 100;
        
        let questionHtml = '';
        
        switch (question.type) {
            case 'single-choice':
            case 'multiple-choice':
                questionHtml = this.renderChoiceQuestion(question);
                break;
            case 'fill-blank':
                questionHtml = this.renderFillBlankQuestion(question);
                break;
            case 'correction':
                questionHtml = this.renderCorrectionQuestion(question);
                break;
            case 'cloze':
                questionHtml = this.renderClozeQuestion(question);
                break;
            case 'translation-cn-en':
            case 'translation-en-cn':
                questionHtml = this.renderTranslationQuestion(question);
                break;
        }
        
        return `
            <div class="max-w-4xl mx-auto">
                <!-- Progress -->
                <div class="mb-6">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-sm font-medium text-gray-700">
                            第 ${this.currentQuestionIndex + 1} / ${this.filteredQuestions.length} 题
                        </span>
                        <span class="text-sm font-medium text-gray-700">${Math.round(progress)}%</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2">
                        <div class="bg-purple-500 h-2 rounded-full transition-all" style="width: ${progress}%"></div>
                    </div>
                </div>
                
                <!-- Question Card -->
                <div class="bg-white rounded-xl shadow-lg p-8">
                    <div class="mb-6">
                        <div class="flex items-center justify-between mb-4">
                            <span class="px-4 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                                ${this.getQuestionTypeName(question.type)}
                            </span>
                            <span class="px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                                ${question.grammarPoint}
                            </span>
                        </div>
                        <div class="text-sm text-gray-500">
                            ${question.textbook} ${question.level} ${question.unit}
                        </div>
                    </div>
                    
                    ${questionHtml}
                    
                    <div class="space-y-3 mt-6">
                        <div class="flex space-x-4">
                            ${this.currentQuestionIndex < this.filteredQuestions.length - 1 ? `
                                <button 
                                    type="button"
                                    onclick="Student.skipQuestion()"
                                    class="flex-1 px-6 py-3 border-2 border-orange-300 text-orange-600 rounded-lg font-medium hover:bg-orange-50 transition-all"
                                >
                                    <i class="fas fa-forward mr-2"></i>跳过此题
                                </button>
                            ` : ''}
                            <button 
                                onclick="Student.submitGrammarAnswer()"
                                class="flex-1 btn-primary text-white px-6 py-3 rounded-lg font-medium"
                            >
                                <i class="fas fa-check mr-2"></i>提交答案
                            </button>
                        </div>
                        <button 
                            type="button"
                            onclick="Student.exitGrammarPractice()"
                            class="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all"
                        >
                            <i class="fas fa-home mr-2"></i>返回首页
                        </button>
                    </div>
                </div>
            </div>
        `;
    },
    
    // 获取题型名称
    getQuestionTypeName(type) {
        const names = {
            'single-choice': '单选题',
            'multiple-choice': '多选题',
            'fill-blank': '填空题',
            'correction': '改错题',
            'cloze': '完形填空',
            'translation-cn-en': '中译英',
            'translation-en-cn': '英译中'
        };
        return names[type] || type;
    },
    
    // 渲染选择题
    renderChoiceQuestion(question) {
        const isMultiple = question.type === 'multiple-choice';
        const inputType = isMultiple ? 'checkbox' : 'radio';
        
        return `
            <div>
                <h3 class="text-xl font-bold text-gray-800 mb-4">
                    ${question.question}
                    ${isMultiple ? '<span class="text-sm text-gray-500 ml-2">(可选多项)</span>' : ''}
                </h3>
                
                <div class="space-y-3" id="choiceOptions">
                    ${question.options.map((option, index) => `
                        <label class="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-purple-300 hover:bg-purple-50 transition-all">
                            <input 
                                type="${inputType}" 
                                name="answer" 
                                value="${String.fromCharCode(65 + index)}"
                                class="w-5 h-5 text-purple-600"
                            >
                            <span class="ml-3 text-gray-800">
                                <strong>${String.fromCharCode(65 + index)}.</strong> ${option}
                            </span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    // 渲染填空题
    renderFillBlankQuestion(question) {
        return `
            <div>
                <h3 class="text-xl font-bold text-gray-800 mb-4">${question.question}</h3>
                
                <div class="mt-4">
                    <input 
                        type="text" 
                        id="blankAnswer"
                        class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                        placeholder="请输入答案..."
                    >
                </div>
            </div>
        `;
    },
    
    // 渲染改错题
    renderCorrectionQuestion(question) {
        return `
            <div>
                <h3 class="text-lg font-bold text-gray-800 mb-4">找出并改正句子中的错误：</h3>
                
                <div class="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
                    <p class="text-lg text-gray-800 font-mono">${question.incorrectSentence}</p>
                </div>
                
                <div class="mt-4">
                    <label class="block text-sm font-medium text-gray-700 mb-2">正确的句子：</label>
                    <input 
                        type="text" 
                        id="correctionAnswer"
                        class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                        placeholder="请输入改正后的句子..."
                    >
                </div>
            </div>
        `;
    },
    
    // 渲染完形填空
    renderClozeQuestion(question) {
        return `
            <div>
                <h3 class="text-lg font-bold text-gray-800 mb-4">${question.title}</h3>
                
                <div class="bg-blue-50 p-6 rounded-lg mb-6">
                    <p class="text-lg text-gray-800 whitespace-pre-line font-mono">${question.passage}</p>
                </div>
                
                <div class="space-y-4">
                    ${question.blanks.map(blank => `
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                空格 (${blank.number})
                            </label>
                            <div class="grid grid-cols-2 gap-3">
                                ${blank.options.map((option, index) => `
                                    <label class="flex items-center p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-purple-300 hover:bg-purple-50 transition-all">
                                        <input 
                                            type="radio" 
                                            name="blank${blank.number}" 
                                            value="${option}"
                                            class="w-4 h-4 text-purple-600"
                                        >
                                        <span class="ml-2 text-gray-800">${option}</span>
                                    </label>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    // 渲染翻译题
    renderTranslationQuestion(question) {
        return `
            <div>
                <h3 class="text-lg font-bold text-gray-800 mb-4">
                    ${question.type === 'translation-cn-en' ? '将下列中文翻译成英文：' : '将下列英文翻译成中文：'}
                </h3>
                
                <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
                    <p class="text-lg text-gray-800">${question.sourceText}</p>
                </div>
                
                <div class="bg-gray-50 p-4 rounded-lg mb-4">
                    <p class="text-sm text-gray-600">
                        <i class="fas fa-lightbulb text-yellow-500 mr-2"></i>
                        <strong>关键词提示：</strong> ${question.keywords.join(', ')}
                    </p>
                </div>
                
                <div class="mt-4">
                    <label class="block text-sm font-medium text-gray-700 mb-2">你的翻译：</label>
                    <textarea 
                        id="translationAnswer"
                        rows="3"
                        class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                        placeholder="请输入翻译..."
                    ></textarea>
                </div>
            </div>
        `;
    },
    
    // 提交语法答案
    submitGrammarAnswer() {
        const question = this.currentQuestion;
        let userAnswer = '';
        let isCorrect = false;
        
        switch (question.type) {
            case 'single-choice':
                const selected = document.querySelector('input[name="answer"]:checked');
                if (!selected) {
                    alert('请选择一个答案');
                    return;
                }
                userAnswer = selected.value;
                isCorrect = userAnswer === question.correctAnswer;
                break;
                
            case 'multiple-choice':
                const selectedOptions = Array.from(document.querySelectorAll('input[name="answer"]:checked'))
                    .map(input => input.value)
                    .sort()
                    .join('');
                if (selectedOptions.length === 0) {
                    alert('请至少选择一个答案');
                    return;
                }
                userAnswer = selectedOptions;
                isCorrect = userAnswer === question.correctAnswer;
                break;
                
            case 'fill-blank':
                userAnswer = document.getElementById('blankAnswer').value.trim();
                if (!userAnswer) {
                    alert('请输入答案');
                    return;
                }
                isCorrect = userAnswer.toLowerCase() === question.correctAnswer.toLowerCase();
                break;
                
            case 'correction':
                userAnswer = document.getElementById('correctionAnswer').value.trim();
                if (!userAnswer) {
                    alert('请输入答案');
                    return;
                }
                isCorrect = userAnswer.toLowerCase().replace(/[^\w\s]/g, '') === 
                           question.correctSentence.toLowerCase().replace(/[^\w\s]/g, '');
                break;
                
            case 'cloze':
                const clozeAnswers = [];
                let allFilled = true;
                question.blanks.forEach(blank => {
                    const selected = document.querySelector(`input[name="blank${blank.number}"]:checked`);
                    if (!selected) {
                        allFilled = false;
                    } else {
                        clozeAnswers.push(selected.value);
                    }
                });
                if (!allFilled) {
                    alert('请完成所有填空');
                    return;
                }
                userAnswer = clozeAnswers.join(', ');
                isCorrect = clozeAnswers.every((ans, i) => ans === question.blanks[i].correctAnswer);
                break;
                
            case 'translation-cn-en':
            case 'translation-en-cn':
                userAnswer = document.getElementById('translationAnswer').value.trim();
                if (!userAnswer) {
                    alert('请输入翻译');
                    return;
                }
                // 翻译题比较宽松，检查关键词
                isCorrect = question.keywords.some(keyword => 
                    userAnswer.toLowerCase().includes(keyword.toLowerCase())
                );
                break;
        }
        
        // 保存答案
        this.userAnswers.push({
            questionId: question.id,
            userAnswer,
            isCorrect
        });
        
        // 保存到数据库
        const data = DataManager.getData();
        const user = Auth.getCurrentUser();
        
        data.submissions.push({
            id: 'sub' + Date.now(),
            studentId: user.id,
            type: 'grammar',
            questionId: question.id,
            userAnswer,
            isCorrect,
            submitTime: new Date().toISOString(),
            status: 'pending',  // 改为pending，等待教师批改
            teacherScore: null,
            teacherComment: null
        });
        
        // 更新学习记录
        const today = new Date().toISOString().split('T')[0];
        let todayRecord = data.learningRecords.find(r => 
            r.studentId === user.id && 
            r.date === today && 
            r.type === 'grammar' &&
            r.textbook === question.textbook &&
            r.level === question.level &&
            r.unit === question.unit
        );
        
        if (todayRecord) {
            todayRecord.completedCount++;
            if (isCorrect) todayRecord.correctCount++;
            todayRecord.accuracy = Math.round((todayRecord.correctCount / todayRecord.completedCount) * 100);
        } else {
            data.learningRecords.unshift({
                id: 'lr' + Date.now(),
                studentId: user.id,
                type: 'grammar',
                textbook: question.textbook,
                level: question.level,
                unit: question.unit,
                date: today,
                completedCount: 1,
                correctCount: isCorrect ? 1 : 0,
                accuracy: isCorrect ? 100 : 0,
                duration: 0,
                score: null,
                teacherComment: null
            });
        }
        
        DataManager.saveData(data);
        
        // 显示反馈
        this.showGrammarFeedback(isCorrect, userAnswer, question);
    },
    
    // 显示语法反馈
    showGrammarFeedback(isCorrect, userAnswer, question) {
        let correctAnswerHtml = '';
        
        switch (question.type) {
            case 'single-choice':
            case 'multiple-choice':
                const correctOption = question.options[question.correctAnswer.charCodeAt(0) - 65];
                correctAnswerHtml = `<p class="text-green-700"><strong>正确答案：</strong>${question.correctAnswer}. ${correctOption}</p>`;
                break;
            case 'fill-blank':
            case 'correction':
                correctAnswerHtml = `<p class="text-green-700"><strong>正确答案：</strong>${question.correctAnswer || question.correctSentence}</p>`;
                break;
            case 'cloze':
                correctAnswerHtml = `<p class="text-green-700"><strong>正确答案：</strong>${question.blanks.map(b => b.correctAnswer).join(', ')}</p>`;
                break;
            case 'translation-cn-en':
            case 'translation-en-cn':
                correctAnswerHtml = `<p class="text-green-700"><strong>参考答案：</strong>${question.correctAnswer}</p>`;
                break;
        }
        
        const modal = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 fade-in">
                <div class="bg-white rounded-2xl p-8 max-w-lg mx-4 slide-in">
                    <div class="text-center mb-6">
                        <div class="w-20 h-20 bg-${isCorrect ? 'green' : 'red'}-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-${isCorrect ? 'check' : 'times'} text-${isCorrect ? 'green' : 'red'}-500 text-4xl"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-800 mb-2">
                            ${isCorrect ? '回答正确！' : '回答错误'}
                        </h3>
                    </div>
                    
                    <div class="bg-gray-50 rounded-lg p-4 mb-4 text-left">
                        <p class="text-gray-700 mb-2"><strong>你的答案：</strong>${userAnswer}</p>
                        ${correctAnswerHtml}
                    </div>
                    
                    <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                        <p class="text-sm text-blue-700">
                            <i class="fas fa-info-circle mr-2"></i>
                            <strong>解析：</strong>${question.explanation || question.errorExplanation}
                        </p>
                    </div>
                    
                    ${this.currentQuestionIndex < this.filteredQuestions.length - 1 ? `
                        <button 
                            onclick="Student.nextQuestion()"
                            class="w-full btn-primary text-white py-3 rounded-lg font-medium mb-3"
                        >
                            <i class="fas fa-arrow-right mr-2"></i>下一题
                        </button>
                    ` : `
                        <div class="bg-green-50 border border-green-200 rounded-lg p-4 mb-3">
                            <p class="text-green-700 font-medium text-center">
                                <i class="fas fa-check-circle mr-2"></i>
                                恭喜！你已完成本次练习
                            </p>
                            <p class="text-green-600 text-center mt-2">
                                正确率：${Math.round((this.userAnswers.filter(a => a.isCorrect).length / this.userAnswers.length) * 100)}%
                            </p>
                        </div>
                    `}
                    
                    <button 
                        onclick="Student.exitGrammarPractice()"
                        class="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all"
                    >
                        <i class="fas fa-home mr-2"></i>返回首页
                    </button>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modal);
    },
    
    // 下一题
    nextQuestion() {
        const modal = document.querySelector('.fixed');
        if (modal) {
            modal.remove();
        }
        this.currentQuestionIndex++;
        this.currentQuestion = this.filteredQuestions[this.currentQuestionIndex];
        this.navigateTo('grammar-practice');
    },
    
    // 跳过当前题目
    skipQuestion() {
        if (confirm('确定要跳过这道题吗？')) {
            if (this.currentQuestionIndex < this.filteredQuestions.length - 1) {
                this.currentQuestionIndex++;
                this.currentQuestion = this.filteredQuestions[this.currentQuestionIndex];
                this.navigateTo('grammar-practice');
            } else {
                alert('这已经是最后一题了！');
            }
        }
    },
    
    // 退出语法练习
    exitGrammarPractice() {
        // 关闭模态框（如果存在）
        const modal = document.querySelector('.fixed');
        if (modal) {
            modal.remove();
        }
        
        this.currentQuestion = null;
        this.currentQuestionIndex = 0;
        this.filteredQuestions = [];
        this.userAnswers = [];
        this.navigateTo('dashboard');
    },
    
    // 渲染每日打卡
    renderCheckIn() {
        const user = Auth.getCurrentUser();
        const data = DataManager.getData();
        const checkInRecord = data.checkInRecords.find(r => r.studentId === user.id) || { 
            studentId: user.id,
            checkInDays: [],
            totalDays: 0,
            streak: 0
        };
        
        // 🔧 v8.1.0: 确保 checkInDays 数组存在
        if (!checkInRecord.checkInDays || !Array.isArray(checkInRecord.checkInDays)) {
            checkInRecord.checkInDays = [];
        }
        
        // 获取本月日历
        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const firstDayOfWeek = firstDay.getDay();
        
        // 检查今天是否已打卡
        const todayStr = today.toISOString().split('T')[0];
        const checkedToday = checkInRecord.checkInDays.some(d => d.date === todayStr);
        
        // 计算统计数据
        const thisMonthCheckins = checkInRecord.checkInDays.filter(d => {
            const checkDate = new Date(d.date);
            return checkDate.getMonth() === month && checkDate.getFullYear() === year;
        }).length;
        
        const totalDuration = checkInRecord.checkInDays
            .filter(d => {
                const checkDate = new Date(d.date);
                return checkDate.getMonth() === month && checkDate.getFullYear() === year;
            })
            .reduce((sum, d) => sum + d.duration, 0);
        
        // 连续打卡天数
        let consecutiveDays = 0;
        const sortedDays = checkInRecord.checkInDays
            .map(d => new Date(d.date))
            .sort((a, b) => b - a);
        
        let currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0);
        
        for (let day of sortedDays) {
            day.setHours(0, 0, 0, 0);
            const diffDays = Math.floor((currentDate - day) / (1000 * 60 * 60 * 24));
            
            if (diffDays === consecutiveDays) {
                consecutiveDays++;
            } else {
                break;
            }
        }
        
        // 生成日历
        let calendarHtml = '';
        const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
        
        calendarHtml += '<div class="grid grid-cols-7 gap-2 mb-2">';
        weekDays.forEach(day => {
            calendarHtml += `<div class="text-center text-sm font-medium text-gray-500 py-2">${day}</div>`;
        });
        calendarHtml += '</div>';
        
        calendarHtml += '<div class="grid grid-cols-7 gap-2">';
        
        // 填充空白
        for (let i = 0; i < firstDayOfWeek; i++) {
            calendarHtml += '<div></div>';
        }
        
        // 填充日期
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const isChecked = checkInRecord.checkInDays.some(d => d.date === dateStr);
            const isToday = dateStr === todayStr;
            
            calendarHtml += `
                <div class="calendar-day ${isChecked ? 'checked' : ''} ${isToday ? 'today' : ''}">
                    ${day}
                </div>
            `;
        }
        
        calendarHtml += '</div>';
        
        return `
            <div class="max-w-4xl mx-auto space-y-6">
                <!-- 统计卡片 -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="bg-white rounded-xl shadow-sm p-6">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-gray-500 text-sm mb-1">连续打卡</p>
                                <h3 class="text-3xl font-bold text-orange-500">${consecutiveDays}</h3>
                                <p class="text-gray-500 text-sm mt-1">天</p>
                            </div>
                            <div class="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center">
                                <i class="fas fa-fire text-orange-500 text-3xl"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white rounded-xl shadow-sm p-6">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-gray-500 text-sm mb-1">本月打卡</p>
                                <h3 class="text-3xl font-bold text-green-500">${thisMonthCheckins}</h3>
                                <p class="text-gray-500 text-sm mt-1">次</p>
                            </div>
                            <div class="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center">
                                <i class="fas fa-calendar-check text-green-500 text-3xl"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white rounded-xl shadow-sm p-6">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-gray-500 text-sm mb-1">学习时长</p>
                                <h3 class="text-3xl font-bold text-blue-500">${totalDuration}</h3>
                                <p class="text-gray-500 text-sm mt-1">分钟</p>
                            </div>
                            <div class="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center">
                                <i class="fas fa-clock text-blue-500 text-3xl"></i>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- 打卡按钮 -->
                <div class="bg-white rounded-xl shadow-sm p-8">
                    ${!checkedToday ? `
                        <div class="text-center">
                            <h3 class="text-2xl font-bold text-gray-800 mb-4">今日打卡</h3>
                            <button 
                                onclick="Student.checkIn()"
                                class="btn-primary text-white px-12 py-4 rounded-xl font-medium text-lg"
                            >
                                <i class="fas fa-check-circle mr-2"></i>立即打卡
                            </button>
                            <p class="text-gray-500 mt-4 text-sm">坚持每天打卡，养成学习好习惯！</p>
                        </div>
                    ` : `
                        <div class="text-center">
                            <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i class="fas fa-check text-green-500 text-4xl"></i>
                            </div>
                            <h3 class="text-2xl font-bold text-gray-800 mb-2">今日已打卡</h3>
                            <p class="text-gray-500">太棒了！继续保持！</p>
                        </div>
                    `}
                </div>
                
                <!-- 日历 -->
                <div class="bg-white rounded-xl shadow-sm p-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">
                        <i class="fas fa-calendar text-blue-500 mr-2"></i>
                        ${year}年${month + 1}月打卡日历
                    </h3>
                    ${calendarHtml}
                    
                    <div class="mt-6 flex items-center justify-center space-x-6 text-sm">
                        <div class="flex items-center">
                            <div class="w-6 h-6 bg-blue-500 rounded mr-2"></div>
                            <span class="text-gray-600">已打卡</span>
                        </div>
                        <div class="flex items-center">
                            <div class="w-6 h-6 border-2 border-blue-500 rounded mr-2"></div>
                            <span class="text-gray-600">今天</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    // 打卡
    checkIn() {
        const user = Auth.getCurrentUser();
        const data = DataManager.getData();
        
        let checkInRecord = data.checkInRecords.find(r => r.studentId === user.id);
        if (!checkInRecord) {
            checkInRecord = {
                studentId: user.id,
                checkInDays: []
            };
            data.checkInRecords.push(checkInRecord);
        }
        
        const today = new Date().toISOString().split('T')[0];
        
        // 检查是否已打卡
        if (checkInRecord.checkInDays.some(d => d.date === today)) {
            alert('今天已经打卡过了！');
            return;
        }
        
        // 添加打卡记录
        checkInRecord.checkInDays.unshift({
            date: today,
            duration: 0 // 当天累计学习时长会在学习时自动更新
        });
        
        DataManager.saveData(data);
        
        // 显示成功消息
        alert('打卡成功！继续加油！');
        this.navigateTo('check-in');
    },
    
    // 渲染学习记录
    renderLearningRecords() {
        const user = Auth.getCurrentUser();
        const data = DataManager.getData();
        const myRecords = data.learningRecords.filter(r => r.studentId === user.id);
        
        return `
            <div class="space-y-6">
                <!-- 筛选器 -->
                <div class="bg-white rounded-xl shadow-sm p-6">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">类型</label>
                            <select id="filterType" onchange="Student.filterRecords()" class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                                <option value="">全部</option>
                                <option value="word">单词</option>
                                <option value="grammar">语法</option>
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">教材</label>
                            <select id="filterTextbook" onchange="Student.filterRecords()" class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                                <option value="">全部</option>
                                <option value="Eyes Open">Eyes Open</option>
                                <option value="Reading Explorer">Reading Explorer</option>
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">开始日期</label>
                            <input type="date" id="filterStartDate" onchange="Student.filterRecords()" class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">结束日期</label>
                            <input type="date" id="filterEndDate" onchange="Student.filterRecords()" class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                        </div>
                    </div>
                </div>
                
                <!-- 学习趋势图表 -->
                <div class="bg-white rounded-xl shadow-sm p-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">
                        <i class="fas fa-chart-line text-blue-500 mr-2"></i>学习趋势
                    </h3>
                    <div style="height: 300px;">
                        <canvas id="learningChart"></canvas>
                    </div>
                </div>
                
                <!-- 记录列表 -->
                <div class="bg-white rounded-xl shadow-sm p-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">
                        <i class="fas fa-list text-purple-500 mr-2"></i>学习记录
                    </h3>
                    
                    <div id="recordsList">
                        ${this.renderRecordsList(myRecords)}
                    </div>
                </div>
            </div>
        `;
    },
    
    // 渲染记录列表
    renderRecordsList(records) {
        if (records.length === 0) {
            return `
                <div class="text-center py-12 text-gray-500">
                    <i class="fas fa-inbox text-5xl mb-4"></i>
                    <p>还没有学习记录</p>
                </div>
            `;
        }
        
        return `
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead>
                        <tr class="border-b">
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">日期</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">类型</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">教材章节</th>
                            <th class="text-center py-3 px-4 text-sm font-medium text-gray-700">完成数</th>
                            <th class="text-center py-3 px-4 text-sm font-medium text-gray-700">正确率</th>
                            <th class="text-center py-3 px-4 text-sm font-medium text-gray-700">教师评分</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">教师评语</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${records.map(record => `
                            <tr class="border-b hover:bg-gray-50">
                                <td class="py-3 px-4 text-sm text-gray-800">${record.date}</td>
                                <td class="py-3 px-4">
                                    <span class="px-2 py-1 ${record.type === 'word' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'} rounded text-xs">
                                        ${record.type === 'word' ? '单词' : '语法'}
                                    </span>
                                </td>
                                <td class="py-3 px-4 text-sm text-gray-800">
                                    ${record.textbook} ${record.level} ${record.unit}
                                </td>
                                <td class="py-3 px-4 text-center text-sm text-gray-800">${record.completedCount}</td>
                                <td class="py-3 px-4 text-center">
                                    <span class="font-medium ${record.accuracy >= 80 ? 'text-green-600' : record.accuracy >= 60 ? 'text-blue-600' : 'text-orange-600'}">
                                        ${record.accuracy}%
                                    </span>
                                </td>
                                <td class="py-3 px-4 text-center">
                                    ${record.score !== null ? `<span class="font-bold text-purple-600">${record.score}</span>` : '<span class="text-gray-400">-</span>'}
                                </td>
                                <td class="py-3 px-4 text-sm text-gray-600">
                                    ${record.teacherComment || '<span class="text-gray-400">暂无评语</span>'}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    },
    
    // 筛选记录
    filterRecords() {
        const user = Auth.getCurrentUser();
        const data = DataManager.getData();
        let records = data.learningRecords.filter(r => r.studentId === user.id);
        
        // 应用筛选
        const type = document.getElementById('filterType').value;
        const textbook = document.getElementById('filterTextbook').value;
        const startDate = document.getElementById('filterStartDate').value;
        const endDate = document.getElementById('filterEndDate').value;
        
        if (type) {
            records = records.filter(r => r.type === type);
        }
        
        if (textbook) {
            records = records.filter(r => r.textbook === textbook);
        }
        
        if (startDate) {
            records = records.filter(r => r.date >= startDate);
        }
        
        if (endDate) {
            records = records.filter(r => r.date <= endDate);
        }
        
        // 更新列表
        document.getElementById('recordsList').innerHTML = this.renderRecordsList(records);
    },
    
    // 初始化学习趋势图表
    initLearningChart() {
        const canvas = document.getElementById('learningChart');
        if (!canvas) {
            console.warn('⚠️ 学习趋势图表 canvas 元素未找到');
            return;
        }
        
        // 检查 Chart.js 是否加载
        if (typeof Chart === 'undefined') {
            console.error('❌ Chart.js 未加载，无法显示学习趋势图表');
            canvas.parentElement.innerHTML = `
                <div class="flex items-center justify-center h-full text-gray-500">
                    <div class="text-center">
                        <i class="fas fa-exclamation-triangle text-4xl mb-2"></i>
                        <p>图表库未加载</p>
                    </div>
                </div>
            `;
            return;
        }
        
        const user = Auth.getCurrentUser();
        const data = DataManager.getData();
        const myRecords = data.learningRecords.filter(r => r.studentId === user.id);
        
        // 如果没有学习记录
        if (myRecords.length === 0) {
            canvas.parentElement.innerHTML = `
                <div class="flex items-center justify-center h-full text-gray-400">
                    <div class="text-center">
                        <i class="fas fa-chart-line text-6xl mb-4 opacity-50"></i>
                        <p class="text-lg">还没有学习记录</p>
                        <p class="text-sm mt-2">开始学习后，这里将显示你的学习趋势</p>
                    </div>
                </div>
            `;
            return;
        }
        
        // 按日期统计学习记录
        const recordsByDate = {};
        myRecords.forEach(record => {
            const date = record.date;
            if (!recordsByDate[date]) {
                recordsByDate[date] = {
                    count: 0,
                    totalAccuracy: 0,
                    wordCount: 0,
                    grammarCount: 0
                };
            }
            recordsByDate[date].count++;
            recordsByDate[date].totalAccuracy += record.accuracy;
            if (record.type === 'word') {
                recordsByDate[date].wordCount++;
            } else if (record.type === 'grammar') {
                recordsByDate[date].grammarCount++;
            }
        });
        
        // 获取最近30天的日期
        const dates = [];
        const today = new Date();
        for (let i = 29; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            dates.push(date.toISOString().split('T')[0]);
        }
        
        // 准备图表数据
        const chartData = dates.map(date => {
            const record = recordsByDate[date];
            return {
                date: date,
                count: record ? record.count : 0,
                accuracy: record ? Math.round(record.totalAccuracy / record.count) : 0,
                wordCount: record ? record.wordCount : 0,
                grammarCount: record ? record.grammarCount : 0
            };
        });
        
        // 格式化日期标签（只显示月-日）
        const labels = dates.map(date => {
            const d = new Date(date);
            return `${d.getMonth() + 1}/${d.getDate()}`;
        });
        
        // 销毁旧图表（如果存在）
        if (this.learningChartInstance) {
            this.learningChartInstance.destroy();
        }
        
        // 创建图表
        const ctx = canvas.getContext('2d');
        this.learningChartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: '学习次数',
                        data: chartData.map(d => d.count),
                        borderColor: 'rgb(59, 130, 246)',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        borderWidth: 2,
                        tension: 0.3,
                        fill: true,
                        yAxisID: 'y'
                    },
                    {
                        label: '正确率 (%)',
                        data: chartData.map(d => d.accuracy),
                        borderColor: 'rgb(16, 185, 129)',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        borderWidth: 2,
                        tension: 0.3,
                        fill: true,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                    },
                    tooltip: {
                        callbacks: {
                            footer: function(tooltipItems) {
                                const index = tooltipItems[0].dataIndex;
                                const data = chartData[index];
                                return `单词: ${data.wordCount} 次\n语法: ${data.grammarCount} 次`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: '学习次数'
                        },
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: '正确率 (%)'
                        },
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            drawOnChartArea: false,
                        },
                    },
                    x: {
                        title: {
                            display: true,
                            text: '日期'
                        }
                    }
                }
            }
        });
        
        console.log('✅ 学习趋势图表初始化成功');
    }
};

// ✅ v5.0.1: 暴露到 window 对象，解决模块作用域问题
window.Student = Student;
