// 教师端模块 - Teacher Module
// Version: v6.6.2 - 修复语法记录数据源

const Teacher = {
    currentPage: 'dashboard',
    editingItem: null,
    currentSubmission: null,
    
    // 渲染教师端主界面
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
                        <div id="teacherContent" class="fade-in">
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
            { id: 'student-manage', icon: 'fa-users', label: '学生管理' },
            { id: 'learning-records', icon: 'fa-clipboard-list', label: '学习记录' },
            { id: 'statistics', icon: 'fa-chart-bar', label: '数据统计' },
            { id: 'material-view', icon: 'fa-book-open', label: '教材查看', badge: '只读' }
        ];
        
        return `
            <div class="w-64 bg-white shadow-lg">
                <div class="p-6 border-b">
                    <div class="flex items-center space-x-3">
                        <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                            <i class="fas fa-chalkboard-teacher text-white text-xl"></i>
                        </div>
                        <div>
                            <h2 class="font-bold text-gray-800">教师管理</h2>
                            <p class="text-xs text-gray-500">Teacher Portal</p>
                        </div>
                    </div>
                </div>
                
                <nav class="p-4">
                    ${menuItems.map(item => `
                        <button
                            onclick="Teacher.navigateTo('${item.id}')"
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
        const data = DataManager.getData();
        const pendingCount = data.submissions.filter(s => s.status === 'pending').length;
        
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
                    <button 
                        onclick="Teacher.navigateTo('learning-records')"
                        class="relative px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
                    >
                        <i class="fas fa-clipboard-list mr-2"></i>学习记录
                    </button>
                    
                    <div class="text-right">
                        <p class="font-medium text-gray-800">${user.name}</p>
                        <p class="text-xs text-gray-500">教师账号</p>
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
            'dashboard': '教师工作台',
            'content-manage': '内容管理',
            'student-manage': '学生管理',
            'learning-records': '学习记录',
            'statistics': '数据统计',
            'material-view': '教材查看'
        };
        return titles[this.currentPage] || '教师工作台';
    },
    
    // 获取页面副标题
    getPageSubtitle() {
        const subtitles = {
            'dashboard': '欢迎回来，查看最新的教学数据',
            'content-manage': '管理单词和语法题库',
            'student-manage': '管理学生信息和学习进度',
            'learning-records': '查看学生学习轨迹与练习详情',
            'statistics': '查看详细的教学统计数据',
            'material-view': '浏览单词库与语法点详细内容（只读模式）'
        };
        return subtitles[this.currentPage] || '';
    },
    
    // 导航到指定页面
    navigateTo(page) {
        this.currentPage = page;
        document.getElementById('app').innerHTML = this.render();
        
        // 如果是统计页面，初始化图表
        if (page === 'statistics') {
            setTimeout(() => this.initStatisticsCharts(), 100);
        }
    },
    
    // 渲染内容区域
    renderContent() {
        switch (this.currentPage) {
            case 'dashboard':
                return this.renderDashboard();
            case 'student-manage':
                return this.renderStudentManage();
            case 'learning-records':
                return this.renderLearningRecords();
            case 'statistics':
                return this.renderStatistics();
            case 'material-view':
                return this.renderMaterialView();
            default:
                return this.renderDashboard();
        }
    },
    
    // ⚠️ 已废弃：语法练习管理已移至管理员界面 (v6.4)
    // 渲染语法练习管理界面 (v5.0)
    renderExerciseManage() {
        // 调试日志
        console.log('🔍 renderExerciseManage 被调用');
        console.log('TeacherGrammarExercise 类型:', typeof window.TeacherGrammarExercise);
        console.log('window.TeacherGrammarExercise:', window.TeacherGrammarExercise);
        
        // 使用新的教师端语法练习管理模块
        if (window.TeacherGrammarExercise) {
            console.log('✅ TeacherGrammarExercise 存在，调用 renderTeacherExerciseHome');
            try {
                const result = TeacherGrammarExercise.renderTeacherExerciseHome();
                console.log('✅ renderTeacherExerciseHome 执行成功');
                return result;
            } catch (error) {
                console.error('❌ renderTeacherExerciseHome 执行失败:', error);
                return `
                    <div class="max-w-4xl mx-auto">
                        <div class="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
                            <i class="fas fa-exclamation-triangle text-red-500 text-3xl mb-4"></i>
                            <p class="text-gray-700 mb-4">模块加载成功但执行出错</p>
                            <pre class="text-left bg-white p-4 rounded text-sm">${error.message}</pre>
                            <button onclick="location.reload()" class="btn-primary px-6 py-2 rounded-lg mt-4">
                                刷新页面
                            </button>
                        </div>
                    </div>
                `;
            }
        }
        
        // 兜底：如果模块未加载，显示提示
        console.warn('⚠️ TeacherGrammarExercise 不存在');
        return `
            <div class="max-w-4xl mx-auto">
                <div class="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
                    <i class="fas fa-exclamation-triangle text-yellow-500 text-3xl mb-4"></i>
                    <p class="text-gray-700 mb-4">语法练习管理模块加载中...</p>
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
        const data = DataManager.getData();
        const students = data.users.filter(u => u.role === 'student');
        
        // 计算今日活跃学生
        const today = new Date().toISOString().split('T')[0];
        const todayRecords = data.learningRecords.filter(r => r.date === today);
        const activeStudents = [...new Set(todayRecords.map(r => r.studentId))].length;
        
        // 计算平均完成率
        const allRecords = data.learningRecords;
        const avgCompletion = allRecords.length > 0
            ? Math.round(allRecords.reduce((sum, r) => sum + r.accuracy, 0) / allRecords.length)
            : 0;
        
        // 待批改数量
        const pendingCount = data.submissions.filter(s => s.status === 'pending').length;
        
        // 获取最近提交
        const recentSubmissions = data.submissions.slice(0, 5);
        
        // 学生活跃度排行
        const studentActivity = students.map(student => {
            const studentRecords = data.learningRecords.filter(r => r.studentId === student.id);
            return {
                name: student.name,
                count: studentRecords.length,
                avgAccuracy: studentRecords.length > 0
                    ? Math.round(studentRecords.reduce((sum, r) => sum + r.accuracy, 0) / studentRecords.length)
                    : 0
            };
        }).sort((a, b) => b.count - a.count).slice(0, 5);
        
        return `
            <div class="space-y-6">
                <!-- 统计卡片 -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white card-hover">
                        <div class="flex items-center justify-between mb-4">
                            <div>
                                <p class="text-blue-100 text-sm">学生总数</p>
                                <h3 class="text-3xl font-bold mt-1">${students.length}</h3>
                            </div>
                            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                                <i class="fas fa-users text-2xl"></i>
                            </div>
                        </div>
                        <p class="text-blue-100 text-sm">
                            <i class="fas fa-user-graduate mr-1"></i>所有学生
                        </p>
                    </div>
                    
                    <div class="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white card-hover">
                        <div class="flex items-center justify-between mb-4">
                            <div>
                                <p class="text-green-100 text-sm">今日活跃</p>
                                <h3 class="text-3xl font-bold mt-1">${activeStudents}</h3>
                            </div>
                            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                                <i class="fas fa-user-check text-2xl"></i>
                            </div>
                        </div>
                        <p class="text-green-100 text-sm">
                            <i class="fas fa-chart-line mr-1"></i>${Math.round(activeStudents / students.length * 100)}% 活跃度
                        </p>
                    </div>
                    
                    <div class="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white card-hover">
                        <div class="flex items-center justify-between mb-4">
                            <div>
                                <p class="text-purple-100 text-sm">平均完成率</p>
                                <h3 class="text-3xl font-bold mt-1">${avgCompletion}%</h3>
                            </div>
                            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                                <i class="fas fa-percentage text-2xl"></i>
                            </div>
                        </div>
                        <p class="text-purple-100 text-sm">
                            <i class="fas fa-check-circle mr-1"></i>整体表现良好
                        </p>
                    </div>
                    
                    <div class="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white card-hover">
                        <div class="flex items-center justify-between mb-4">
                            <div>
                                <p class="text-orange-100 text-sm">待批改</p>
                                <h3 class="text-3xl font-bold mt-1">${pendingCount}</h3>
                            </div>
                            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                                <i class="fas fa-clipboard-list text-2xl"></i>
                            </div>
                        </div>
                        <p class="text-orange-100 text-sm">
                            <i class="fas fa-clock mr-1"></i>${pendingCount > 0 ? '需要处理' : '全部完成'}
                        </p>
                    </div>
                </div>
                
                <!-- 学生活跃度排行 -->
                <div class="bg-white rounded-xl shadow-sm p-6">
                    <h3 class="text-lg font-bold text-gray-800 mb-4">
                        <i class="fas fa-trophy text-yellow-500 mr-2"></i>学生活跃度排行
                    </h3>
                    <div class="space-y-3">
                        ${studentActivity.map((student, index) => `
                            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                <div class="flex items-center space-x-4">
                                    <div class="w-10 h-10 rounded-full ${
                                        index === 0 ? 'bg-yellow-400' : index === 1 ? 'bg-gray-300' : index === 2 ? 'bg-orange-400' : 'bg-blue-100'
                                    } flex items-center justify-center font-bold ${
                                        index < 3 ? 'text-white' : 'text-blue-600'
                                    }">
                                        ${index + 1}
                                    </div>
                                    <div>
                                        <p class="font-medium text-gray-800">${student.name}</p>
                                        <p class="text-sm text-gray-500">练习 ${student.count} 次</p>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <p class="font-bold text-gray-800">${student.avgAccuracy}%</p>
                                    <p class="text-sm text-gray-500">平均正确率</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <!-- 最近提交 -->
                <div class="bg-white rounded-xl shadow-sm p-6">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-lg font-bold text-gray-800">
                            <i class="fas fa-history text-gray-500 mr-2"></i>最近提交
                        </h3>
                        <button 
                            onclick="Teacher.navigateTo('grading')"
                            class="text-sm text-blue-600 hover:text-blue-700 font-medium"
                        >
                            查看全部 <i class="fas fa-arrow-right ml-1"></i>
                        </button>
                    </div>
                    ${recentSubmissions.length > 0 ? `
                        <div class="space-y-3">
                            ${recentSubmissions.map(sub => {
                                const student = data.users.find(u => u.id === sub.studentId);
                                return `
                                    <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                        <div class="flex items-center space-x-4">
                                            <div class="w-10 h-10 rounded-lg ${
                                                sub.type === 'word' ? 'bg-blue-100' : 'bg-purple-100'
                                            } flex items-center justify-center">
                                                <i class="fas ${
                                                    sub.type === 'word' ? 'fa-book text-blue-500' : 'fa-spell-check text-purple-500'
                                                }"></i>
                                            </div>
                                            <div>
                                                <p class="font-medium text-gray-800">${student ? student.name : '未知学生'}</p>
                                                <p class="text-sm text-gray-500">
                                                    ${sub.type === 'word' ? '单词练习' : '语法练习'} · 
                                                    ${new Date(sub.submitTime).toLocaleString('zh-CN')}
                                                </p>
                                            </div>
                                        </div>
                                        <div>
                                            ${sub.status === 'pending' ? `
                                                <span class="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">
                                                    待批改
                                                </span>
                                            ` : `
                                                <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                                                    已批改
                                                </span>
                                            `}
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    ` : `
                        <div class="text-center py-8 text-gray-500">
                            <i class="fas fa-inbox text-4xl mb-3"></i>
                            <p>暂无提交记录</p>
                        </div>
                    `}
                </div>
            </div>
        `;
    },
    
    // ⚠️ 已废弃：内容管理已移至管理员界面 (v6.4)
    // 渲染内容管理
    renderContentManage() {
        return `
            <div class="space-y-6">
                <!-- Tab切换 -->
                <div class="bg-white rounded-xl shadow-sm p-2 flex space-x-2">
                    <button 
                        onclick="Teacher.switchContentTab('words')"
                        class="flex-1 py-3 px-6 rounded-lg font-medium transition-all content-tab active"
                        data-tab="words"
                    >
                        <i class="fas fa-book mr-2"></i>单词管理
                    </button>
                    <!-- 语法题库标签已移除 - 旧版功能 -->
                </div>
                
                <!-- 内容区域 -->
                <div id="contentArea">
                    ${this.renderWordManage()}
                </div>
            </div>
        `;
    },
    
    // 切换内容标签
    switchContentTab(tab) {
        const tabs = document.querySelectorAll('.content-tab');
        tabs.forEach(t => {
            if (t.dataset.tab === tab) {
                t.classList.add('active', 'bg-blue-500', 'text-white');
            } else {
                t.classList.remove('active', 'bg-blue-500', 'text-white');
                t.classList.add('text-gray-600');
            }
        });
        
        const contentArea = document.getElementById('contentArea');
        // 只显示单词管理，语法题库已移除
        contentArea.innerHTML = this.renderWordManage();
    },
    
    // ⚠️ 已废弃：单词管理已移至管理员界面 (v6.4)
    // 渲染单词管理
    renderWordManage() {
        const data = DataManager.getData();
        const words = data.words;
        
        // 动态获取教材、级别、单元列表
        const textbooks = Utils.getUniqueTextbooks(words);
        const allLevels = [...new Set(words.map(w => w.level))];
        const sortedLevels = Utils.sortLevels(allLevels);
        const allUnits = [...new Set(words.map(w => w.unit))];
        const sortedUnits = Utils.sortUnits(allUnits);
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <div class="flex items-center justify-between mb-6">
                    <h3 class="text-lg font-bold text-gray-800">
                        <i class="fas fa-book text-blue-500 mr-2"></i>单词库 (${words.length} 个)
                    </h3>
                    <div class="flex space-x-3">
                        <button 
                            onclick="Teacher.checkAdminPermission('showAddWordForm')"
                            class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
                        >
                            <i class="fas fa-plus mr-2"></i>添加单词
                            ${!Auth.hasAdminPermission() ? '<i class="fas fa-lock ml-2 text-sm"></i>' : ''}
                        </button>
                        <button 
                            onclick="Teacher.checkAdminPermission('importWords')"
                            class="px-4 py-2 border-2 border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50 transition-all"
                        >
                            <i class="fas fa-upload mr-2"></i>批量导入
                            ${!Auth.hasAdminPermission() ? '<i class="fas fa-lock ml-2 text-sm"></i>' : ''}
                        </button>
                    </div>
                </div>
                
                <!-- 搜索筛选 -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <input 
                        type="text" 
                        id="wordSearch"
                        onkeyup="Teacher.filterWords()"
                        placeholder="搜索单词..."
                        class="px-4 py-2 border border-gray-300 rounded-lg"
                    >
                    <select id="wordTextbookFilter" onchange="Teacher.updateWordLevelFilter(); Teacher.filterWords()" class="px-4 py-2 border border-gray-300 rounded-lg">
                        <option value="">全部教材</option>
                        ${textbooks.map(t => `<option value="${t}">${t}</option>`).join('')}
                    </select>
                    <select id="wordLevelFilter" onchange="Teacher.updateWordUnitFilter(); Teacher.filterWords()" class="px-4 py-2 border border-gray-300 rounded-lg">
                        <option value="">全部级别</option>
                        ${sortedLevels.map(l => `<option value="${l}">${Utils.formatLevel(l)}</option>`).join('')}
                    </select>
                    <select id="wordUnitFilter" onchange="Teacher.filterWords()" class="px-4 py-2 border border-gray-300 rounded-lg">
                        <option value="">全部单元</option>
                        ${sortedUnits.map(u => `<option value="${u}">${Utils.formatUnit(u)}</option>`).join('')}
                    </select>
                </div>
                
                <!-- 单词列表 -->
                <div id="wordsList">
                    ${this.renderWordsList(words)}
                </div>
            </div>
        `;
    },
    
    // 渲染单词列表
    renderWordsList(words) {
        if (words.length === 0) {
            return `
                <div class="text-center py-12 text-gray-500">
                    <i class="fas fa-inbox text-5xl mb-4"></i>
                    <p>没有找到单词</p>
                </div>
            `;
        }
        
        return `
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead>
                        <tr class="border-b">
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">单词</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">音标</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">释义</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">词性</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">教材</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">级别/单元</th>
                            <th class="text-center py-3 px-4 text-sm font-medium text-gray-700">操作</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${words.map(word => `
                            <tr class="border-b hover:bg-gray-50">
                                <td class="py-3 px-4 font-medium text-gray-800">${word.word}</td>
                                <td class="py-3 px-4 text-sm text-gray-600">${word.phonetic}</td>
                                <td class="py-3 px-4 text-sm text-gray-600">${word.chineseMeaning || '（暂无释义）'}</td>
                                <td class="py-3 px-4">
                                    <span class="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
                                        ${word.partOfSpeech}
                                    </span>
                                </td>
                                <td class="py-3 px-4 text-sm text-gray-600">${word.textbook}</td>
                                <td class="py-3 px-4 text-sm text-gray-600">${word.level} / ${word.unit}</td>
                                <td class="py-3 px-4 text-center">
                                    <button 
                                        onclick="Teacher.editWord('${word.id}')"
                                        class="text-blue-600 hover:text-blue-700 mr-3"
                                    >
                                        <i class="fas fa-edit"></i>
                                    </button>
                                    <button 
                                        onclick="Teacher.deleteWord('${word.id}')"
                                        class="text-red-600 hover:text-red-700"
                                    >
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    },
    
    // 筛选单词
    filterWords() {
        const search = document.getElementById('wordSearch').value.toLowerCase();
        const textbook = document.getElementById('wordTextbookFilter').value;
        const level = document.getElementById('wordLevelFilter').value;
        const unit = document.getElementById('wordUnitFilter').value;
        
        const data = DataManager.getData();
        let filtered = data.words;
        
        if (search) {
            filtered = filtered.filter(w => 
                w.word.toLowerCase().includes(search) || 
                (w.chineseMeaning && w.chineseMeaning.includes(search))
            );
        }
        
        if (textbook) filtered = filtered.filter(w => w.textbook === textbook);
        if (level) filtered = filtered.filter(w => w.level === level);
        if (unit) filtered = filtered.filter(w => w.unit === unit);
        
        document.getElementById('wordsList').innerHTML = this.renderWordsList(filtered);
    },
    
    // 更新级别筛选器（教师端-单词管理）
    updateWordLevelFilter() {
        const textbook = document.getElementById('wordTextbookFilter').value;
        const data = DataManager.getData();
        const levelFilter = document.getElementById('wordLevelFilter');
        
        if (!textbook) {
            // 显示所有级别
            const allLevels = [...new Set(data.words.map(w => w.level))];
            const sortedLevels = Utils.sortLevels(allLevels);
            levelFilter.innerHTML = `
                <option value="">全部级别</option>
                ${sortedLevels.map(l => `<option value="${l}">${Utils.formatLevel(l)}</option>`).join('')}
            `;
        } else {
            // 只显示该教材的级别
            const levels = Utils.getUniqueLevels(data.words, textbook);
            levelFilter.innerHTML = `
                <option value="">全部级别</option>
                ${levels.map(l => `<option value="${l}">${Utils.formatLevel(l)}</option>`).join('')}
            `;
        }
        
        // 重置单元筛选器
        this.updateWordUnitFilter();
    },
    
    // 更新单元筛选器（教师端-单词管理）
    updateWordUnitFilter() {
        const textbook = document.getElementById('wordTextbookFilter').value;
        const level = document.getElementById('wordLevelFilter').value;
        const data = DataManager.getData();
        const unitFilter = document.getElementById('wordUnitFilter');
        
        if (!textbook || !level) {
            // 显示所有单元
            const allUnits = [...new Set(data.words.map(w => w.unit))];
            const sortedUnits = Utils.sortUnits(allUnits);
            unitFilter.innerHTML = `
                <option value="">全部单元</option>
                ${sortedUnits.map(u => `<option value="${u}">${Utils.formatUnit(u)}</option>`).join('')}
            `;
        } else {
            // 只显示该教材和级别的单元
            const units = Utils.getUniqueUnits(data.words, textbook, level);
            unitFilter.innerHTML = `
                <option value="">全部单元</option>
                ${units.map(u => `<option value="${u}">${Utils.formatUnit(u)}</option>`).join('')}
            `;
        }
    },
    
    // 显示添加单词表单
    showAddWordForm() {
        const modal = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 fade-in">
                <div class="bg-white rounded-2xl p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto slide-in">
                    <h3 class="text-2xl font-bold text-gray-800 mb-6">添加新单词</h3>
                    
                    <form onsubmit="Teacher.saveWord(event)" class="space-y-4">
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">单词 *</label>
                                <input type="text" id="newWord" required class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">音标 *</label>
                                <input type="text" id="newPhonetic" required class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">中文释义 *</label>
                                <input type="text" id="newMeaning" required class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">词性 *</label>
                                <select id="newPartOfSpeech" required class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                                    <option value="noun">noun</option>
                                    <option value="verb">verb</option>
                                    <option value="adjective">adjective</option>
                                    <option value="adverb">adverb</option>
                                </select>
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-3 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">教材 *</label>
                                <select id="newTextbook" required class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                                    <option value="Eyes Open">Eyes Open</option>
                                    <option value="Reading Explorer">Reading Explorer</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">级别 *</label>
                                <select id="newLevel" required class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                                    <option value="Level 1">Level 1</option>
                                    <option value="Level 2">Level 2</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">单元 *</label>
                                <select id="newUnit" required class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                                    <option value="Unit 1">Unit 1</option>
                                    <option value="Unit 2">Unit 2</option>
                                    <option value="Unit 3">Unit 3</option>
                                    <option value="Unit 4">Unit 4</option>
                                </select>
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">例句（可选，留空将自动生成）</label>
                            <input type="text" id="newExample1" placeholder="例如: She had many adventures in Africa." class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            <p class="text-xs text-gray-500 mt-1">💡 如果不填写，系统将自动生成例句</p>
                        </div>
                        
                        <div class="flex space-x-3 pt-4">
                            <button 
                                type="button"
                                onclick="Teacher.closeModal()"
                                class="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
                            >
                                取消
                            </button>
                            <button 
                                type="submit"
                                class="flex-1 btn-primary text-white px-6 py-3 rounded-lg font-medium"
                            >
                                保存
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modal);
    },
    
    // 保存单词
    saveWord(event) {
        event.preventDefault();
        
        const data = DataManager.getData();
        
        const newWord = {
            id: 'w' + Date.now(),
            word: document.getElementById('newWord').value,
            phonetic: document.getElementById('newPhonetic').value,
            chineseMeaning: document.getElementById('newMeaning').value, // 🔥 v8.0.7: meaning → chineseMeaning
            partOfSpeech: document.getElementById('newPartOfSpeech').value,
            textbook: document.getElementById('newTextbook').value,
            level: document.getElementById('newLevel').value,
            unit: document.getElementById('newUnit').value
        };
        
        // 🔥 v8.0.7: 自动生成单个例句
        const example1 = document.getElementById('newExample1').value.trim();
        if (example1) {
            newWord.exampleSentence = example1;
        } else if (newWord.word && newWord.partOfSpeech) {
            // 如果没有例句，自动生成
            const generated = SentenceGenerator.generateSentences(
                newWord.word, 
                newWord.partOfSpeech, 
                1
            );
            if (generated.length > 0) {
                newWord.exampleSentence = generated[0];
            }
        }
        
        data.words.push(newWord);
        DataManager.saveData(data);
        
        this.closeModal();
        alert('单词添加成功！' + (newWord.exampleSentence ? '\n已添加例句。' : ''));
        this.navigateTo('content-manage');
    },
    
    // 删除单词
    deleteWord(wordId) {
        if (!confirm('确定要删除这个单词吗？')) return;
        
        const data = DataManager.getData();
        data.words = data.words.filter(w => w.id !== wordId);
        DataManager.saveData(data);
        
        alert('单词已删除');
        this.navigateTo('content-manage');
    },
    
    // 渲染语法管理 - 已移除（旧版）
    // renderGrammarManage() - 已删除，请使用新版"语法练习管理"功能
    renderGrammarManage_OLD() {
        // 已废弃
        return '<div>旧版语法题库已移除</div>';
        
        // 兜底：如果v3模块未加载，使用原有逻辑
        const data = DataManager.getData();
        const questions = data.grammarQuestions;
        
        // 动态获取教材、级别列表
        const textbooks = Utils.getUniqueTextbooks(questions);
        const allLevels = [...new Set(questions.map(q => q.level))];
        const sortedLevels = Utils.sortLevels(allLevels);
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <div class="flex items-center justify-between mb-6">
                    <h3 class="text-lg font-bold text-gray-800">
                        <i class="fas fa-spell-check text-purple-500 mr-2"></i>语法题库 (${questions.length} 题)
                    </h3>
                    <div class="flex space-x-3">
                        <button 
                            onclick="Teacher.showAddGrammarForm()"
                            class="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-all"
                        >
                            <i class="fas fa-plus mr-2"></i>添加题目
                        </button>
                        <button 
                            onclick="window.open('data_import.html', '_blank')"
                            class="px-4 py-2 border-2 border-purple-500 text-purple-500 rounded-lg hover:bg-purple-50 transition-all"
                        >
                            <i class="fas fa-upload mr-2"></i>批量导入
                        </button>
                    </div>
                </div>
                
                <!-- 搜索筛选 -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <select id="grammarTextbookFilter" onchange="Teacher.updateGrammarLevelFilter(); Teacher.filterGrammar()" class="px-4 py-2 border border-gray-300 rounded-lg">
                        <option value="">全部教材</option>
                        ${textbooks.map(t => `<option value="${t}">${t}</option>`).join('')}
                    </select>
                    <select id="grammarLevelFilter" onchange="Teacher.filterGrammar()" class="px-4 py-2 border border-gray-300 rounded-lg">
                        <option value="">全部级别</option>
                        ${sortedLevels.map(l => `<option value="${l}">${Utils.formatLevel(l)}</option>`).join('')}
                    </select>
                    <select id="grammarTypeFilter" onchange="Teacher.filterGrammar()" class="px-4 py-2 border border-gray-300 rounded-lg">
                        <option value="">全部题型</option>
                        <option value="single-choice">单选题</option>
                        <option value="multiple-choice">多选题</option>
                        <option value="fill-blank">填空题</option>
                        <option value="correction">改错题</option>
                        <option value="cloze">完形填空</option>
                        <option value="translation-cn-en">中译英</option>
                        <option value="translation-en-cn">英译中</option>
                    </select>
                    <input 
                        type="text" 
                        id="grammarSearch"
                        onkeyup="Teacher.filterGrammar()"
                        placeholder="搜索语法点..."
                        class="px-4 py-2 border border-gray-300 rounded-lg"
                    >
                </div>
                
                <!-- 题目列表 -->
                <div id="grammarList">
                    ${this.renderGrammarList(questions)}
                </div>
            </div>
        `;
    },
    
    // 渲染语法列表
    renderGrammarList(questions) {
        if (questions.length === 0) {
            return `
                <div class="text-center py-12 text-gray-500">
                    <i class="fas fa-inbox text-5xl mb-4"></i>
                    <p>没有找到题目</p>
                </div>
            `;
        }
        
        const typeNames = {
            'single-choice': '单选题',
            'multiple-choice': '多选题',
            'fill-blank': '填空题',
            'correction': '改错题',
            'cloze': '完形填空',
            'translation-cn-en': '中译英',
            'translation-en-cn': '英译中'
        };
        
        return `
            <div class="space-y-3">
                ${questions.map(q => `
                    <div class="border border-gray-200 rounded-lg p-4 hover:border-purple-300 hover:bg-purple-50 transition-all">
                        <div class="flex items-start justify-between mb-3">
                            <div class="flex-1">
                                <div class="flex items-center space-x-2 mb-2">
                                    <span class="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                                        ${typeNames[q.type]}
                                    </span>
                                    <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                                        ${q.grammarPoint}
                                    </span>
                                    <span class="text-xs text-gray-500">
                                        ${q.textbook} ${q.level} ${q.unit}
                                    </span>
                                </div>
                                <p class="text-gray-800 font-medium">${q.question || q.incorrectSentence || q.sourceText || q.title}</p>
                            </div>
                            <div class="flex space-x-2 ml-4">
                                <button class="text-blue-600 hover:text-blue-700 p-2">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button 
                                    onclick="Teacher.deleteQuestion('${q.id}')"
                                    class="text-red-600 hover:text-red-700 p-2"
                                >
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },
    
    // 筛选语法题
    filterGrammar() {
        const textbook = document.getElementById('grammarTextbookFilter').value;
        const level = document.getElementById('grammarLevelFilter').value;
        const type = document.getElementById('grammarTypeFilter').value;
        const search = document.getElementById('grammarSearch').value.toLowerCase();
        
        const data = DataManager.getData();
        let filtered = data.grammarQuestions;
        
        if (textbook) filtered = filtered.filter(q => q.textbook === textbook);
        if (level) filtered = filtered.filter(q => q.level === level);
        if (type) filtered = filtered.filter(q => q.type === type);
        if (search) filtered = filtered.filter(q => q.grammarPoint.toLowerCase().includes(search));
        
        document.getElementById('grammarList').innerHTML = this.renderGrammarList(filtered);
    },
    
    // 更新语法级别筛选器（教师端-语法题库）
    updateGrammarLevelFilter() {
        const textbook = document.getElementById('grammarTextbookFilter').value;
        const data = DataManager.getData();
        const levelFilter = document.getElementById('grammarLevelFilter');
        
        if (!textbook) {
            // 显示所有级别
            const allLevels = [...new Set(data.grammarQuestions.map(q => q.level))];
            const sortedLevels = Utils.sortLevels(allLevels);
            levelFilter.innerHTML = `
                <option value="">全部级别</option>
                ${sortedLevels.map(l => `<option value="${l}">${Utils.formatLevel(l)}</option>`).join('')}
            `;
        } else {
            // 只显示该教材的级别
            const levels = Utils.getUniqueLevels(data.grammarQuestions, textbook);
            levelFilter.innerHTML = `
                <option value="">全部级别</option>
                ${levels.map(l => `<option value="${l}">${Utils.formatLevel(l)}</option>`).join('')}
            `;
        }
    },
    
    // 删除题目
    deleteQuestion(questionId) {
        if (!confirm('确定要删除这道题目吗？')) return;
        
        const data = DataManager.getData();
        data.grammarQuestions = data.grammarQuestions.filter(q => q.id !== questionId);
        DataManager.saveData(data);
        
        alert('题目已删除');
        this.navigateTo('content-manage');
        setTimeout(() => this.switchContentTab('grammar'), 100);
    },
    
    // 显示添加语法题表单
    showAddGrammarForm() {
        const data = DataManager.getData();
        const questions = data.grammarQuestions;
        
        // 生成新ID
        const maxId = questions.reduce((max, q) => {
            const num = parseInt(q.id.replace(/\D/g, ''));
            return num > max ? num : max;
        }, 0);
        const newId = 'g' + String(maxId + 1).padStart(3, '0');
        
        // 动态获取教材列表
        const textbooks = Utils.getUniqueTextbooks(questions);
        
        // 支持的语法知识点
        const grammarPoints = [
            'Present Simple',
            'Present Continuous',
            'Past Simple',
            'Present Perfect',
            'Modal Verbs',
            'Articles',
            'Prepositions',
            'Passive Voice',
            'Comparatives and Superlatives',
            'Subject-Verb Agreement'
        ];
        
        const html = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onclick="if(event.target === this) Teacher.closeAddGrammarForm()">
                <div class="bg-white rounded-xl shadow-2xl max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                    <div class="sticky top-0 bg-white border-b px-6 py-4">
                        <div class="flex items-center justify-between">
                            <h3 class="text-xl font-bold text-gray-800">
                                <i class="fas fa-plus-circle text-purple-500 mr-2"></i>添加语法题目
                            </h3>
                            <button onclick="Teacher.closeAddGrammarForm()" class="text-gray-500 hover:text-gray-700">
                                <i class="fas fa-times text-xl"></i>
                            </button>
                        </div>
                    </div>
                    
                    <form onsubmit="Teacher.saveGrammar(event)" class="p-6">
                        <!-- 智能生成提示 -->
                        <div class="bg-gradient-to-r from-purple-50 to-blue-50 border-l-4 border-purple-500 p-4 mb-6 rounded-r-lg">
                            <div class="flex items-start">
                                <i class="fas fa-magic text-purple-500 text-2xl mr-3 mt-1"></i>
                                <div>
                                    <p class="font-bold text-purple-900 mb-2">🤖 智能生成功能</p>
                                    <p class="text-sm text-purple-800 mb-2">
                                        只需填写 <strong>语法知识点</strong>，点击下方的"智能生成题目"按钮，系统将自动生成2-3道练习题！
                                    </p>
                                    <p class="text-xs text-purple-700">
                                        <i class="fas fa-lightbulb mr-1"></i>
                                        包括：题目内容、选项、正确答案、解析、难度分类
                                    </p>
                                </div>
                            </div>
                        </div>
                        
                        <!-- 基本信息 -->
                        <div class="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">题目ID *</label>
                                <input type="text" name="id" value="${newId}" readonly
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">教材 *</label>
                                <input type="text" name="textbook" list="textbookList" placeholder="Essential Grammar in Use"
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg" required>
                                <datalist id="textbookList">
                                    ${textbooks.map(t => `<option value="${t}">`).join('')}
                                    <option value="Essential Grammar in Use">
                                    <option value="English Grammar in Use">
                                    <option value="Advanced Grammar in Use">
                                    <option value="Eyes Open">
                                    <option value="Reading Explorer">
                                </datalist>
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">级别 *</label>
                                <input type="text" name="level" placeholder="Elementary (A1-B1) 或 B1 或 九上"
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg" required>
                                <p class="text-xs text-gray-500 mt-1">
                                    <i class="fas fa-info-circle mr-1"></i>支持CEFR: A1/A2/B1/B2, 范围: Elementary (A1-B1), 或中文: 七上
                                </p>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">单元 *</label>
                                <input type="text" name="unit" placeholder="Unit 1"
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg" required>
                            </div>
                        </div>
                        
                        <!-- 语法知识点（核心） -->
                        <div class="mb-6 p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg">
                            <label class="block text-sm font-bold text-yellow-900 mb-2">
                                <i class="fas fa-star mr-1"></i>语法知识点 * (核心字段)
                            </label>
                            <input type="text" name="grammarPoint" list="grammarPointList" 
                                placeholder="例如：Present Simple, Modal Verbs"
                                class="w-full px-4 py-2 border-2 border-yellow-400 rounded-lg focus:border-purple-500" required>
                            <datalist id="grammarPointList">
                                ${grammarPoints.map(gp => `<option value="${gp}">`).join('')}
                            </datalist>
                            <p class="text-xs text-yellow-700 mt-2">
                                <i class="fas fa-info-circle mr-1"></i>
                                填写此字段后，可使用智能生成功能自动创建题目
                            </p>
                        </div>
                        
                        <!-- 智能生成按钮 -->
                        <div class="mb-6 text-center">
                            <button type="button" onclick="Teacher.autoGenerateGrammarQuestions()"
                                class="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all shadow-lg">
                                <i class="fas fa-magic mr-2"></i>智能生成题目（2-3道）
                            </button>
                            <p class="text-xs text-gray-500 mt-2">点击后将根据语法知识点自动生成题目</p>
                        </div>
                        
                        <div class="border-t pt-6 mt-6">
                            <p class="text-sm text-gray-600 mb-4 text-center">
                                <i class="fas fa-hand-point-down mr-1"></i>
                                或手动填写题目内容（高级用户）
                            </p>
                        </div>
                        
                        <!-- 题型选择 -->
                        <div class="mb-4">
                            <label class="block text-sm font-medium text-gray-700 mb-2">题型</label>
                            <select name="type" onchange="Teacher.toggleQuestionFields(this.value)"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                                <option value="single-choice">单选题</option>
                                <option value="multiple-choice">多选题</option>
                                <option value="fill-blank">填空题</option>
                                <option value="correction">改错题</option>
                            </select>
                        </div>
                        
                        <!-- 单选题/多选题字段 -->
                        <div id="choiceFields">
                            <div class="mb-4">
                                <label class="block text-sm font-medium text-gray-700 mb-2">题目</label>
                                <input type="text" name="question" placeholder="She ___ to school every day."
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            </div>
                            <div class="mb-4">
                                <label class="block text-sm font-medium text-gray-700 mb-2">选项（用逗号分隔）</label>
                                <input type="text" name="options" placeholder="go, goes, going, to go"
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            </div>
                            <div class="mb-4">
                                <label class="block text-sm font-medium text-gray-700 mb-2">正确答案</label>
                                <input type="text" name="correctAnswer" placeholder="B 或 AC（多选）"
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            </div>
                            <div class="mb-4">
                                <label class="block text-sm font-medium text-gray-700 mb-2">解析</label>
                                <textarea name="explanation" rows="2" placeholder="第三人称单数现在时需要加s"
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg"></textarea>
                            </div>
                        </div>
                        
                        <!-- 填空题字段 -->
                        <div id="fillBlankFields" class="hidden">
                            <div class="mb-4">
                                <label class="block text-sm font-medium text-gray-700 mb-2">题目</label>
                                <input type="text" name="questionFill" placeholder="They ___ (play) football now."
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            </div>
                            <div class="mb-4">
                                <label class="block text-sm font-medium text-gray-700 mb-2">正确答案</label>
                                <input type="text" name="correctAnswerFill" placeholder="are playing"
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            </div>
                            <div class="mb-4">
                                <label class="block text-sm font-medium text-gray-700 mb-2">解析</label>
                                <textarea name="explanationFill" rows="2" placeholder="现在进行时: be + doing"
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg"></textarea>
                            </div>
                        </div>
                        
                        <!-- 改错题字段 -->
                        <div id="correctionFields" class="hidden">
                            <div class="mb-4">
                                <label class="block text-sm font-medium text-gray-700 mb-2">错误句子</label>
                                <input type="text" name="incorrectSentence" placeholder="She don't like apples."
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            </div>
                            <div class="mb-4">
                                <label class="block text-sm font-medium text-gray-700 mb-2">正确句子</label>
                                <input type="text" name="correctSentence" placeholder="She doesn't like apples."
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            </div>
                            <div class="mb-4">
                                <label class="block text-sm font-medium text-gray-700 mb-2">错误解释</label>
                                <textarea name="errorExplanation" rows="2" placeholder="主谓不一致，第三人称单数应用doesn't"
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg"></textarea>
                            </div>
                        </div>
                        
                        <!-- 难度 -->
                        <div class="mb-6">
                            <label class="block text-sm font-medium text-gray-700 mb-2">难度</label>
                            <select name="difficulty" class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                                <option value="easy">简单</option>
                                <option value="medium" selected>中等</option>
                                <option value="hard">困难</option>
                            </select>
                        </div>
                        
                        <!-- 提交按钮 -->
                        <div class="flex space-x-4">
                            <button type="submit" class="flex-1 bg-purple-500 text-white py-3 rounded-lg hover:bg-purple-600 transition-all">
                                <i class="fas fa-save mr-2"></i>保存题目
                            </button>
                            <button type="button" onclick="Teacher.closeAddGrammarForm()"
                                class="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300">
                                <i class="fas fa-times mr-2"></i>取消
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', html);
    },
    
    // 关闭添加语法题表单
    closeAddGrammarForm() {
        const modal = document.querySelector('.fixed.inset-0.bg-black');
        if (modal) modal.remove();
    },
    
    // 切换题目字段显示
    toggleQuestionFields(type) {
        document.getElementById('choiceFields').classList.add('hidden');
        document.getElementById('fillBlankFields').classList.add('hidden');
        document.getElementById('correctionFields').classList.add('hidden');
        
        if (type === 'single-choice' || type === 'multiple-choice') {
            document.getElementById('choiceFields').classList.remove('hidden');
        } else if (type === 'fill-blank') {
            document.getElementById('fillBlankFields').classList.remove('hidden');
        } else if (type === 'correction') {
            document.getElementById('correctionFields').classList.remove('hidden');
        }
    },
    
    // 智能生成语法题目
    autoGenerateGrammarQuestions() {
        const form = event.target.closest('form');
        const grammarPoint = form.querySelector('[name="grammarPoint"]').value.trim();
        const textbook = form.querySelector('[name="textbook"]').value.trim();
        const level = form.querySelector('[name="level"]').value.trim();
        const unit = form.querySelector('[name="unit"]').value.trim();
        
        if (!grammarPoint) {
            alert('⚠️ 请先填写语法知识点！');
            return;
        }
        
        if (!textbook || !level || !unit) {
            alert('⚠️ 请先填写教材、级别和单元！');
            return;
        }
        
        // 检查是否支持该语法点
        if (!GrammarGenerator.isSupported(grammarPoint)) {
            if (!confirm(`语法知识点"${grammarPoint}"暂不支持智能生成。\n\n是否生成通用模板题目？`)) {
                return;
            }
        }
        
        // 🤖 智能识别语法点 (使用 Grammar in Use 专用识别器)
        const recognition = GrammarRecognizerGIU.recognize(grammarPoint);
        
        if (recognition.recognized) {
            console.log(`✅ [GIU识别] "${grammarPoint}" → "${recognition.standardName}" (置信度: ${recognition.confidence}%, 方法: ${recognition.method})`);
            console.log(`   📝 生成器模板: "${recognition.generatorTemplate}"`);
            
            // 显示额外信息
            if (recognition.isQuestion) {
                console.log(`   ❓ 疑问句格式: 是`);
            }
            if (recognition.hasMultiplePoints) {
                console.log(`   🔗 并列语法点: ${recognition.points.length} 个 - ${recognition.points.map(p => p.standardName).join(', ')}`);
            }
        } else {
            console.warn(`⚠️ [GIU识别] 无法识别语法点: "${grammarPoint}"`);
            if (recognition.suggestion && recognition.suggestion.length > 0) {
                console.log(`💡 建议相似语法点: ${recognition.suggestion.join(', ')}`);
            }
        }
        
        // 🔥 关键：使用生成器模板名称生成题目
        const grammarPointForGenerator = recognition.recognized && recognition.generatorTemplate 
            ? recognition.generatorTemplate 
            : grammarPoint;
        
        console.log(`   🎯 调用生成器: "${grammarPointForGenerator}"`);
        
        // 生成题目，传递额外的上下文信息
        const generated = GrammarGenerator.generateQuestions(
            grammarPointForGenerator, 
            2, 
            textbook, 
            level, 
            unit,
            {
                isQuestion: recognition.isQuestion,
                hasMultiplePoints: recognition.hasMultiplePoints,
                points: recognition.points || []
            }
        );
        
        // 保留原始语法点名称
        generated.forEach(q => {
            q.grammarPoint = grammarPoint; // 保留用户输入的原始名称
            if (recognition.recognized) {
                q._standardGrammarPoint = recognition.standardName;
                q._recognitionConfidence = recognition.confidence;
            }
        });
        
        if (generated.length === 0) {
            alert('❌ 生成失败，请手动填写题目内容。');
            return;
        }
        
        // 关闭当前表单
        this.closeAddGrammarForm();
        
        // 保存生成的题目
        const data = DataManager.getData();
        let addedCount = 0;
        
        generated.forEach(q => {
            // 生成唯一ID
            const maxId = data.grammarQuestions.reduce((max, question) => {
                const num = parseInt(question.id.replace(/\D/g, ''));
                return num > max ? num : max;
            }, 0);
            q.id = 'g' + String(maxId + addedCount + 1).padStart(3, '0');
            
            data.grammarQuestions.push(q);
            addedCount++;
        });
        
        DataManager.saveData(data);
        
        alert(`✅ 智能生成成功！\n\n生成了 ${generated.length} 道题目\n\n语法点：${grammarPoint}\n题型：${generated.map(q => {
            const types = {'single-choice': '单选', 'multiple-choice': '多选', 'fill-blank': '填空', 'correction': '改错'};
            return types[q.type];
        }).join('、')}`);
        
        // 刷新页面
        this.navigateTo('content-manage');
        setTimeout(() => this.switchContentTab('grammar'), 100);
    },
    
    // 保存语法题
    saveGrammar(event) {
        event.preventDefault();
        const form = event.target;
        const formData = new FormData(form);
        
        const question = {
            id: formData.get('id'),
            textbook: formData.get('textbook'),
            level: formData.get('level'),
            unit: formData.get('unit'),
            type: formData.get('type'),
            grammarPoint: formData.get('grammarPoint'),
            difficulty: formData.get('difficulty')
        };
        
        // 根据题型添加特定字段
        if (question.type === 'single-choice' || question.type === 'multiple-choice') {
            question.question = formData.get('question');
            question.options = formData.get('options').split(',').map(o => o.trim());
            question.correctAnswer = formData.get('correctAnswer');
            question.explanation = formData.get('explanation');
        } else if (question.type === 'fill-blank') {
            question.question = formData.get('questionFill');
            question.correctAnswer = formData.get('correctAnswerFill');
            question.explanation = formData.get('explanationFill');
        } else if (question.type === 'correction') {
            question.incorrectSentence = formData.get('incorrectSentence');
            question.correctSentence = formData.get('correctSentence');
            question.errorExplanation = formData.get('errorExplanation');
        }
        
        // 验证必填字段
        if (!question.question && !question.incorrectSentence) {
            alert('⚠️ 请填写题目内容或使用智能生成功能！');
            return;
        }
        
        // 保存到数据库
        const data = DataManager.getData();
        data.grammarQuestions.push(question);
        DataManager.saveData(data);
        
        alert('✅ 题目已保存！');
        this.closeAddGrammarForm();
        
        // 刷新页面
        this.navigateTo('content-manage');
        setTimeout(() => this.switchContentTab('grammar'), 100);
    },
    
    // 渲染学生管理
    renderStudentManage() {
        const data = DataManager.getData();
        const students = data.users.filter(u => u.role === 'student');
        
        // 为每个学生计算统计数据
        const studentsWithStats = students.map(student => {
            const records = data.learningRecords.filter(r => r.studentId === student.id);
            const checkInRecord = data.checkInRecords.find(r => r.studentId === student.id);
            
            const lastRecord = records.length > 0 ? records[0] : null;
            const wordCount = records.filter(r => r.type === 'word').reduce((sum, r) => sum + r.completedCount, 0);
            const grammarCount = records.filter(r => r.type === 'grammar').reduce((sum, r) => sum + r.completedCount, 0);
            const avgAccuracy = records.length > 0
                ? Math.round(records.reduce((sum, r) => sum + r.accuracy, 0) / records.length)
                : 0;
            
            return {
                ...student,
                lastActive: lastRecord ? lastRecord.date : '从未活跃',
                wordCount,
                grammarCount,
                avgAccuracy
            };
        });
        
        return `
            <div class="space-y-6">
                <!-- 添加学生按钮 -->
                <div class="bg-white rounded-xl shadow-sm p-6">
                    <div class="flex items-center justify-between">
                        <div>
                            <h3 class="text-lg font-bold text-gray-800">学生管理</h3>
                            <p class="text-sm text-gray-500 mt-1">共 ${students.length} 名学生</p>
                        </div>
                        <div class="flex space-x-3">
                            <button 
                                onclick="Teacher.showAddStudentForm()"
                                class="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all">
                                <i class="fas fa-user-plus mr-2"></i>添加学生
                            </button>
                            <button 
                                onclick="Teacher.showImportStudentsModal()"
                                class="px-4 py-2 border-2 border-green-500 text-green-500 rounded-lg hover:bg-green-50 transition-all">
                                <i class="fas fa-upload mr-2"></i>批量导入
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- 学生列表 -->
                <div class="bg-white rounded-xl shadow-sm p-6">
                    <div class="overflow-x-auto">
                        <table class="w-full">
                            <thead>
                                <tr class="border-b">
                                    <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">学生姓名</th>
                                    <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">账号</th>
                                    <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">年级班级</th>
                                    <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">最后活跃</th>
                                    <th class="text-center py-3 px-4 text-sm font-medium text-gray-700">单词练习</th>
                                    <th class="text-center py-3 px-4 text-sm font-medium text-gray-700">语法练习</th>
                                    <th class="text-center py-3 px-4 text-sm font-medium text-gray-700">平均正确率</th>
                                    <th class="text-center py-3 px-4 text-sm font-medium text-gray-700">操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${studentsWithStats.map(student => `
                                    <tr class="border-b hover:bg-gray-50">
                                        <td class="py-3 px-4 font-medium text-gray-800">${student.name}</td>
                                        <td class="py-3 px-4 text-sm text-gray-600">${student.username}</td>
                                        <td class="py-3 px-4 text-sm text-gray-600">${student.grade} ${student.class}</td>
                                        <td class="py-3 px-4 text-sm text-gray-600">${student.lastActive}</td>
                                        <td class="py-3 px-4 text-center text-sm text-gray-800">${student.wordCount}</td>
                                        <td class="py-3 px-4 text-center text-sm text-gray-800">${student.grammarCount}</td>
                                        <td class="py-3 px-4 text-center">
                                            <span class="font-medium ${
                                                student.avgAccuracy >= 80 ? 'text-green-600' : 
                                                student.avgAccuracy >= 60 ? 'text-blue-600' : 'text-orange-600'
                                            }">
                                                ${student.avgAccuracy}%
                                            </span>
                                        </td>
                                        <td class="py-3 px-4 text-center">
                                            <button 
                                                onclick="Teacher.viewStudentDetail('${student.id}')"
                                                class="text-blue-600 hover:text-blue-700 mr-3"
                                                title="查看详情"
                                            >
                                                <i class="fas fa-eye"></i>
                                            </button>
                                            <button 
                                                onclick="Teacher.resetStudentPassword('${student.id}')"
                                                class="text-orange-600 hover:text-orange-700"
                                                title="重置密码"
                                            >
                                                <i class="fas fa-key"></i>
                                            </button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    },
    
    // 查看学生详情
    viewStudentDetail(studentId) {
        try {
            const data = DataManager.getData();
            const student = data.users.find(u => u.id === studentId);
            
            if (!student) {
                alert('未找到该学生信息');
                return;
            }
            
            const records = data.learningRecords.filter(r => r.studentId === studentId);
            const checkInRecord = data.checkInRecords.find(r => r.studentId === studentId);
            
            const wordCount = records.filter(r => r.type === 'word').reduce((sum, r) => sum + r.completedCount, 0);
            const grammarCount = records.filter(r => r.type === 'grammar').reduce((sum, r) => sum + r.completedCount, 0);
            const avgAccuracy = records.length > 0
                ? Math.round(records.reduce((sum, r) => sum + r.accuracy, 0) / records.length)
                : 0;
            const checkInDays = (checkInRecord && checkInRecord.checkInDays) ? checkInRecord.checkInDays.length : 0;
            
            // 获取当前用户角色（在模板外部获取，避免模板字符串中出错）
            const currentUser = Auth.getCurrentUser();
            const isAdmin = currentUser && currentUser.role === 'admin';
            
            const modal = document.createElement('div');
            modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
            modal.innerHTML = `
            <div class="bg-white rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
                <div class="flex items-center justify-between mb-6">
                    <h3 class="text-2xl font-bold text-gray-800">学生详情</h3>
                    <button onclick="Teacher.closeModal()" class="text-gray-400 hover:text-gray-600">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>
                
                <!-- 基本信息 -->
                <div class="bg-gray-50 rounded-lg p-4 mb-4">
                    <h4 class="font-bold text-gray-800 mb-3">基本信息</h4>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                        <div><span class="text-gray-600">姓名：</span><span class="font-medium">${student.name}</span></div>
                        <div><span class="text-gray-600">账号：</span><span class="font-medium">${student.username}</span></div>
                        <div><span class="text-gray-600">年级：</span><span class="font-medium">${student.grade}</span></div>
                        <div><span class="text-gray-600">班级：</span><span class="font-medium">${student.class}</span></div>
                        <div><span class="text-gray-600">邮箱：</span><span class="font-medium">${student.email || '未填写'}</span></div>
                        <div><span class="text-gray-600">注册时间：</span><span class="font-medium">${student.createdAt ? new Date(student.createdAt).toLocaleDateString('zh-CN') : '未知'}</span></div>
                    </div>
                </div>
                
                <!-- 学习统计 -->
                <div class="bg-blue-50 rounded-lg p-4 mb-4">
                    <h4 class="font-bold text-gray-800 mb-3">学习统计</h4>
                    <div class="grid grid-cols-2 gap-3">
                        <div class="bg-white rounded-lg p-3 text-center">
                            <div class="text-2xl font-bold text-blue-600">${wordCount}</div>
                            <div class="text-sm text-gray-600">单词练习次数</div>
                        </div>
                        <div class="bg-white rounded-lg p-3 text-center">
                            <div class="text-2xl font-bold text-green-600">${grammarCount}</div>
                            <div class="text-sm text-gray-600">语法练习次数</div>
                        </div>
                        <div class="bg-white rounded-lg p-3 text-center">
                            <div class="text-2xl font-bold text-purple-600">${avgAccuracy}%</div>
                            <div class="text-sm text-gray-600">平均正确率</div>
                        </div>
                        <div class="bg-white rounded-lg p-3 text-center">
                            <div class="text-2xl font-bold text-orange-600">${checkInDays}</div>
                            <div class="text-sm text-gray-600">累计打卡天数</div>
                        </div>
                    </div>
                </div>
                
                <!-- 权限管理 -->
                <div class="bg-green-50 rounded-lg p-4 mb-4">
                    <h4 class="font-bold text-gray-800 mb-3">
                        <i class="fas fa-crown text-yellow-500 mr-2"></i>会员权限
                    </h4>
                    <div class="flex items-center justify-between">
                        <div>
                            <span class="text-sm text-gray-600">当前状态：</span>
                            <span class="font-medium ${(student.membership === 'full' || student.membership === 'premium') ? 'text-green-600' : 'text-orange-600'}">
                                ${(student.membership === 'full' || student.membership === 'premium') ? '✓ 完整版' : '体验版'}
                            </span>
                        </div>
                        ${isAdmin ? `
                            <button 
                                onclick="Teacher.toggleMembership('${studentId}')"
                                class="px-4 py-2 ${(student.membership === 'full' || student.membership === 'premium') ? 'bg-orange-500 hover:bg-orange-600' : 'bg-green-500 hover:bg-green-600'} text-white rounded-lg transition-all">
                                <i class="fas fa-${(student.membership === 'full' || student.membership === 'premium') ? 'lock' : 'unlock'} mr-2"></i>
                                ${(student.membership === 'full' || student.membership === 'premium') ? '切换为体验版' : '升级为完整版'}
                            </button>
                        ` : `
                            <span class="text-xs text-gray-500">仅管理员可修改</span>
                        `}
                    </div>
                </div>
                
                <!-- 最近学习记录 -->
                <div class="bg-gray-50 rounded-lg p-4">
                    <h4 class="font-bold text-gray-800 mb-3">最近学习记录</h4>
                    ${records.length === 0 ? `
                        <div class="text-center text-gray-500 py-4">暂无学习记录</div>
                    ` : `
                        <div class="space-y-2 max-h-40 overflow-y-auto">
                            ${records.slice(0, 5).map(record => `
                                <div class="bg-white rounded p-2 text-sm">
                                    <div class="flex items-center justify-between">
                                        <div>
                                            <span class="font-medium">${record.type === 'word' ? '单词' : '语法'}练习</span>
                                            <span class="text-gray-500 ml-2">${record.textbook || ''} ${record.level || ''} ${record.unit || ''}</span>
                                        </div>
                                        <span class="${record.accuracy >= 80 ? 'text-green-600' : record.accuracy >= 60 ? 'text-blue-600' : 'text-orange-600'} font-medium">
                                            ${record.accuracy}%
                                        </span>
                                    </div>
                                    <div class="text-gray-400 text-xs mt-1">${record.date}</div>
                                </div>
                            `).join('')}
                        </div>
                    `}
                </div>
                
                <div class="mt-6 flex justify-end">
                    <button onclick="Teacher.closeModal()" class="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600">
                        关闭
                    </button>
                </div>
            </div>
        `;
            document.body.appendChild(modal);
        } catch (error) {
            console.error('❌ 查看学生详情失败:', error);
            console.error('错误堆栈:', error.stack);
            alert('查看学生详情时发生错误，请刷新页面后重试。\n\n错误信息: ' + error.message);
        }
    },
    
    // 显示添加学生表单
    showAddStudentForm() {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        modal.innerHTML = `
            <div class="bg-white rounded-xl p-6 max-w-md w-full mx-4">
                <div class="flex items-center justify-between mb-6">
                    <h3 class="text-2xl font-bold text-gray-800">添加学生</h3>
                    <button onclick="Teacher.closeModal()" class="text-gray-400 hover:text-gray-600">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>
                
                <form onsubmit="Teacher.handleAddStudent(event)" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            <i class="fas fa-user mr-2"></i>学生姓名 <span class="text-red-500">*</span>
                        </label>
                        <input 
                            type="text" 
                            id="studentName" 
                            required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="请输入学生姓名"
                        >
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            <i class="fas fa-id-card mr-2"></i>用户名 <span class="text-red-500">*</span>
                        </label>
                        <input 
                            type="text" 
                            id="studentUsername" 
                            required
                            pattern="[a-zA-Z0-9_]+"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="字母、数字或下划线"
                        >
                        <p class="text-xs text-gray-500 mt-1">用作登录账号</p>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            <i class="fas fa-lock mr-2"></i>密码 <span class="text-red-500">*</span>
                        </label>
                        <input 
                            type="password" 
                            id="studentPassword" 
                            required
                            minlength="6"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="至少6位字符"
                        >
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            <i class="fas fa-graduation-cap mr-2"></i>年级 <span class="text-red-500">*</span>
                        </label>
                        <input 
                            type="text" 
                            id="studentGrade" 
                            required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="例如：初一、高二"
                        >
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            <i class="fas fa-users mr-2"></i>班级 <span class="text-red-500">*</span>
                        </label>
                        <input 
                            type="text" 
                            id="studentClass" 
                            required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="例如：A班、1班"
                        >
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            <i class="fas fa-envelope mr-2"></i>邮箱（可选）
                        </label>
                        <input 
                            type="email" 
                            id="studentEmail" 
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="example@email.com"
                        >
                    </div>
                    
                    <div class="flex space-x-3 pt-4">
                        <button 
                            type="submit" 
                            class="flex-1 px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all"
                        >
                            <i class="fas fa-check mr-2"></i>确认添加
                        </button>
                        <button 
                            type="button"
                            onclick="Teacher.closeModal()" 
                            class="flex-1 px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all"
                        >
                            <i class="fas fa-times mr-2"></i>取消
                        </button>
                    </div>
                </form>
            </div>
        `;
        document.body.appendChild(modal);
    },
    
    // 处理添加学生
    handleAddStudent(event) {
        event.preventDefault();
        
        const name = document.getElementById('studentName').value.trim();
        const username = document.getElementById('studentUsername').value.trim();
        const password = document.getElementById('studentPassword').value;
        const grade = document.getElementById('studentGrade').value.trim();
        const classValue = document.getElementById('studentClass').value.trim();
        const email = document.getElementById('studentEmail').value.trim();
        
        const data = DataManager.getData();
        
        // 检查用户名是否已存在
        if (data.users.find(u => u.username === username)) {
            alert('❌ 用户名已存在，请使用其他用户名');
            return;
        }
        
        // 生成学生ID
        const studentCount = data.users.filter(u => u.role === 'student').length;
        const studentId = `student${String(studentCount + 1).padStart(3, '0')}`;
        
        // 创建新学生
        const newStudent = {
            id: studentId,
            username: username,
            password: password,
            role: 'student',
            name: name,
            grade: grade,
            class: classValue,
            email: email,
            createdAt: Date.now()
        };
        
        // 添加到数据库
        data.users.push(newStudent);
        DataManager.saveData(data);
        
        alert(`✅ 学生添加成功！\n\n姓名：${name}\n账号：${username}\n密码：${password}\n\n请妥善保管账号密码信息。`);
        
        // 关闭模态框并刷新页面
        this.closeModal();
        this.navigateTo('student-manage');
    },
    
    // 显示批量导入学生模态框
    showImportStudentsModal() {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        modal.innerHTML = `
            <div class="bg-white rounded-xl p-6 max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                <div class="flex items-center justify-between mb-6">
                    <h3 class="text-2xl font-bold text-gray-800">批量导入学生</h3>
                    <button onclick="Teacher.closeModal()" class="text-gray-400 hover:text-gray-600">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>
                
                <!-- 使用说明 -->
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <h4 class="font-bold text-blue-800 mb-2">
                        <i class="fas fa-info-circle mr-2"></i>使用说明
                    </h4>
                    <ul class="text-sm text-blue-700 space-y-1 ml-5">
                        <li>• 每行一个学生，字段之间用逗号分隔</li>
                        <li>• 格式：姓名,用户名,密码,年级,班级,邮箱（可选）</li>
                        <li>• 示例：张三,zhangsan,123456,初一,A班,zhangsan@example.com</li>
                        <li>• 用户名只能包含字母、数字、下划线</li>
                        <li>• 密码至少6位</li>
                    </ul>
                </div>
                
                <!-- 示例 -->
                <div class="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                    <h4 class="font-bold text-gray-800 mb-2">示例数据</h4>
                    <pre class="text-xs text-gray-600 bg-white p-2 rounded border overflow-x-auto">张三,zhangsan,123456,初一,A班,zhangsan@example.com
李四,lisi,123456,初二,B班
王五,wangwu,123456,初三,A班,wangwu@example.com</pre>
                </div>
                
                <!-- 输入区域 -->
                <div class="mb-4">
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                        学生数据（每行一个学生）
                    </label>
                    <textarea 
                        id="studentsImportData"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                        rows="10"
                        placeholder="姓名,用户名,密码,年级,班级,邮箱（可选）&#10;张三,zhangsan,123456,初一,A班&#10;李四,lisi,123456,初二,B班"
                    ></textarea>
                </div>
                
                <div class="flex space-x-3">
                    <button 
                        onclick="Teacher.handleImportStudents()" 
                        class="flex-1 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all"
                    >
                        <i class="fas fa-upload mr-2"></i>开始导入
                    </button>
                    <button 
                        onclick="Teacher.closeModal()" 
                        class="flex-1 px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all"
                    >
                        <i class="fas fa-times mr-2"></i>取消
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    },
    
    // 处理批量导入学生
    handleImportStudents() {
        const importData = document.getElementById('studentsImportData').value.trim();
        
        if (!importData) {
            alert('请输入要导入的学生数据');
            return;
        }
        
        const lines = importData.split('\n').filter(line => line.trim());
        const data = DataManager.getData();
        
        const results = {
            success: [],
            errors: []
        };
        
        let studentCount = data.users.filter(u => u.role === 'student').length;
        
        lines.forEach((line, index) => {
            const parts = line.split(',').map(p => p.trim());
            
            if (parts.length < 5) {
                results.errors.push(`第 ${index + 1} 行：字段不足（至少需要5个字段）`);
                return;
            }
            
            const [name, username, password, grade, classValue, email] = parts;
            
            // 验证用户名格式
            if (!/^[a-zA-Z0-9_]+$/.test(username)) {
                results.errors.push(`第 ${index + 1} 行：用户名"${username}"格式不正确（只能包含字母、数字、下划线）`);
                return;
            }
            
            // 验证密码长度
            if (password.length < 6) {
                results.errors.push(`第 ${index + 1} 行：密码长度不足6位`);
                return;
            }
            
            // 检查用户名是否已存在
            if (data.users.find(u => u.username === username)) {
                results.errors.push(`第 ${index + 1} 行：用户名"${username}"已存在`);
                return;
            }
            
            // 生成学生ID
            studentCount++;
            const studentId = `student${String(studentCount).padStart(3, '0')}`;
            
            // 创建新学生
            const newStudent = {
                id: studentId,
                username: username,
                password: password,
                role: 'student',
                name: name,
                grade: grade,
                class: classValue,
                email: email || '',
                createdAt: Date.now()
            };
            
            data.users.push(newStudent);
            results.success.push(`${name} (${username})`);
        });
        
        // 保存数据
        if (results.success.length > 0) {
            DataManager.saveData(data);
        }
        
        // 显示结果
        const message = `
导入完成！

✅ 成功导入：${results.success.length} 个学生
${results.success.length > 0 ? results.success.map(s => `  • ${s}`).join('\n') : ''}

${results.errors.length > 0 ? `❌ 失败：${results.errors.length} 条
${results.errors.map(e => `  • ${e}`).join('\n')}` : ''}
        `.trim();
        
        alert(message);
        
        if (results.success.length > 0) {
            this.closeModal();
            this.navigateTo('student-manage');
        }
    },
    
    // 渲染作业批改
    // ========================================
    // 学习记录模块 (v6.6) - Learning Records
    // ========================================
    
    currentRecordTab: 'words',  // 当前记录标签：words / grammar
    currentRecordFilter: {      // 筛选条件
        studentName: '',
        dateRange: 'all'         // all / today / week / month
    },
    
    renderLearningRecords() {
        const data = DataManager.getData();
        
        // 获取所有记录数据
        const wordRecords = data.submissions || [];
        const grammarRecords = this.getGrammarRecords();
        
        // 计算统计数据
        const stats = this.calculateLearningStats(wordRecords, grammarRecords);
        
        return `
            <div class="space-y-6">
                <!-- 统计概览卡片 -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-blue-100 text-sm mb-1">单词练习记录</p>
                                <p class="text-3xl font-bold">${stats.totalWords}</p>
                            </div>
                            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                                <i class="fas fa-book text-2xl"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-purple-100 text-sm mb-1">语法练习记录</p>
                                <p class="text-3xl font-bold">${stats.totalGrammar}</p>
                            </div>
                            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                                <i class="fas fa-spell-check text-2xl"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-green-100 text-sm mb-1">平均正确率</p>
                                <p class="text-3xl font-bold">${stats.avgAccuracy}%</p>
                            </div>
                            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                                <i class="fas fa-chart-line text-2xl"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-orange-100 text-sm mb-1">今日练习</p>
                                <p class="text-3xl font-bold">${stats.todayCount}</p>
                            </div>
                            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                                <i class="fas fa-calendar-day text-2xl"></i>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- 筛选工具栏 -->
                <div class="bg-white rounded-xl shadow-sm p-4">
                    <div class="flex flex-wrap items-center gap-4">
                        <div class="flex-1 min-w-[200px]">
                            <div class="relative">
                                <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                <input 
                                    type="text" 
                                    id="studentNameFilter"
                                    placeholder="搜索学生姓名..."
                                    class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value="${this.currentRecordFilter.studentName}"
                                    oninput="Teacher.updateRecordFilter('studentName', this.value)"
                                >
                            </div>
                        </div>
                        
                        <select 
                            class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            onchange="Teacher.updateRecordFilter('dateRange', this.value)"
                        >
                            <option value="all" ${this.currentRecordFilter.dateRange === 'all' ? 'selected' : ''}>全部时间</option>
                            <option value="today" ${this.currentRecordFilter.dateRange === 'today' ? 'selected' : ''}>今天</option>
                            <option value="week" ${this.currentRecordFilter.dateRange === 'week' ? 'selected' : ''}>本周</option>
                            <option value="month" ${this.currentRecordFilter.dateRange === 'month' ? 'selected' : ''}>本月</option>
                        </select>
                        
                        <button 
                            onclick="Teacher.resetRecordFilters()"
                            class="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-all"
                        >
                            <i class="fas fa-redo mr-2"></i>重置筛选
                        </button>
                    </div>
                </div>
                
                <!-- Tab切换 -->
                <div class="bg-white rounded-xl shadow-sm p-2 flex space-x-2">
                    <button 
                        onclick="Teacher.switchRecordTab('words')"
                        class="flex-1 py-3 px-6 rounded-lg font-medium transition-all record-tab ${this.currentRecordTab === 'words' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-gray-100'}"
                        data-tab="words"
                    >
                        <i class="fas fa-book mr-2"></i>单词练习记录 (${stats.totalWords})
                    </button>
                    <button 
                        onclick="Teacher.switchRecordTab('grammar')"
                        class="flex-1 py-3 px-6 rounded-lg font-medium transition-all record-tab ${this.currentRecordTab === 'grammar' ? 'bg-purple-500 text-white' : 'text-gray-600 hover:bg-gray-100'}"
                        data-tab="grammar"
                    >
                        <i class="fas fa-spell-check mr-2"></i>语法练习记录 (${stats.totalGrammar})
                    </button>
                </div>
                
                <!-- 记录列表 -->
                <div id="recordsList">
                    ${this.currentRecordTab === 'words' 
                        ? this.renderWordRecordsList(wordRecords)
                        : this.renderGrammarRecordsList(grammarRecords)
                    }
                </div>
            </div>
        `;
    },
    
    // 获取语法练习记录（从localStorage）
    getGrammarRecords() {
        try {
            // 正确的存储位置：exerciseRecords（学生答题记录）
            // 不是 grammarExercises（题库）
            const records = JSON.parse(localStorage.getItem('exerciseRecords') || '[]');
            return Array.isArray(records) ? records : [];
        } catch (error) {
            console.error('读取语法练习记录失败:', error);
            return [];
        }
    },
    
    // 计算学习统计数据
    calculateLearningStats(wordRecords, grammarRecords) {
        const data = DataManager.getData();
        const today = new Date().toDateString();
        
        // 筛选后的记录
        const filteredWordRecords = this.filterRecords(wordRecords, data.users);
        const filteredGrammarRecords = this.filterRecords(grammarRecords, data.users);
        
        // 今日记录
        const todayWordRecords = wordRecords.filter(r => 
            new Date(r.submitTime).toDateString() === today
        );
        const todayGrammarRecords = grammarRecords.filter(r => 
            new Date(r.submitTime).toDateString() === today
        );
        
        // 计算正确率
        const correctWords = wordRecords.filter(r => r.isCorrect || r.aiScore >= 8).length;
        const correctGrammar = grammarRecords.filter(r => r.isCorrect).length;
        const totalRecords = wordRecords.length + grammarRecords.length;
        const avgAccuracy = totalRecords > 0 
            ? Math.round(((correctWords + correctGrammar) / totalRecords) * 100)
            : 0;
        
        return {
            totalWords: filteredWordRecords.length,
            totalGrammar: filteredGrammarRecords.length,
            avgAccuracy: avgAccuracy,
            todayCount: todayWordRecords.length + todayGrammarRecords.length
        };
    },
    
    // 筛选记录
    filterRecords(records, users) {
        let filtered = records;
        
        // 按学生姓名筛选
        if (this.currentRecordFilter.studentName) {
            const searchTerm = this.currentRecordFilter.studentName.toLowerCase();
            filtered = filtered.filter(r => {
                const student = users.find(u => u.id === r.studentId);
                return student && student.name.toLowerCase().includes(searchTerm);
            });
        }
        
        // 按时间范围筛选
        if (this.currentRecordFilter.dateRange !== 'all') {
            const now = new Date();
            const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            
            filtered = filtered.filter(r => {
                const recordDate = new Date(r.submitTime);
                
                switch (this.currentRecordFilter.dateRange) {
                    case 'today':
                        return recordDate >= today;
                    case 'week':
                        const weekAgo = new Date(today);
                        weekAgo.setDate(weekAgo.getDate() - 7);
                        return recordDate >= weekAgo;
                    case 'month':
                        const monthAgo = new Date(today);
                        monthAgo.setMonth(monthAgo.getMonth() - 1);
                        return recordDate >= monthAgo;
                    default:
                        return true;
                }
            });
        }
        
        return filtered;
    },
    
    // 切换记录标签
    switchRecordTab(tab) {
        this.currentRecordTab = tab;
        const data = DataManager.getData();
        const wordRecords = data.submissions || [];
        const grammarRecords = this.getGrammarRecords();
        
        // 更新UI
        document.querySelectorAll('.record-tab').forEach(t => {
            if (t.dataset.tab === tab) {
                t.classList.remove('text-gray-600', 'hover:bg-gray-100');
                t.classList.add(tab === 'words' ? 'bg-blue-500' : 'bg-purple-500', 'text-white');
            } else {
                t.classList.remove('bg-blue-500', 'bg-purple-500', 'text-white');
                t.classList.add('text-gray-600', 'hover:bg-gray-100');
            }
        });
        
        // 更新记录列表
        document.getElementById('recordsList').innerHTML = tab === 'words'
            ? this.renderWordRecordsList(wordRecords)
            : this.renderGrammarRecordsList(grammarRecords);
    },
    
    // 更新筛选条件
    updateRecordFilter(key, value) {
        this.currentRecordFilter[key] = value;
        // 重新渲染当前记录列表
        const data = DataManager.getData();
        const wordRecords = data.submissions || [];
        const grammarRecords = this.getGrammarRecords();
        
        document.getElementById('recordsList').innerHTML = this.currentRecordTab === 'words'
            ? this.renderWordRecordsList(wordRecords)
            : this.renderGrammarRecordsList(grammarRecords);
    },
    
    // 重置筛选
    resetRecordFilters() {
        this.currentRecordFilter = {
            studentName: '',
            dateRange: 'all'
        };
        document.getElementById('studentNameFilter').value = '';
        this.navigateTo('learning-records');
    },
    
    // 渲染单词练习记录列表
    renderWordRecordsList(allRecords) {
        const data = DataManager.getData();
        const records = this.filterRecords(allRecords, data.users);
        
        if (records.length === 0) {
            return `
                <div class="bg-white rounded-xl shadow-sm p-12 text-center">
                    <i class="fas fa-inbox text-6xl text-gray-300 mb-4"></i>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">暂无记录</h3>
                    <p class="text-gray-500">当前筛选条件下没有找到单词练习记录</p>
                </div>
            `;
        }
        
        // 按时间倒序排列
        const sortedRecords = records.sort((a, b) => 
            new Date(b.submitTime) - new Date(a.submitTime)
        );
        
        return `
            <div class="bg-white rounded-xl shadow-sm overflow-hidden">
                <table class="min-w-full divide-y divide-gray-200">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">学生</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">单词</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">造句数量</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">AI评分</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">提交时间</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                        ${sortedRecords.map(record => {
                            const student = data.users.find(u => u.id === record.studentId);
                            const word = data.words.find(w => w.id === record.wordId);
                            const scoreColor = record.aiScore >= 8 ? 'text-green-600' : 
                                               record.aiScore >= 6 ? 'text-blue-600' : 
                                               'text-orange-600';
                            
                            return `
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex items-center">
                                            <div class="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                                                <i class="fas fa-user text-blue-600"></i>
                                            </div>
                                            <div>
                                                <div class="text-sm font-medium text-gray-900">${student ? student.name : '未知学生'}</div>
                                                <div class="text-xs text-gray-500">${student ? student.account : ''}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4">
                                        ${word ? `
                                            <div>
                                                <div class="text-sm font-medium text-gray-900">${word.word}</div>
                                                <div class="text-xs text-gray-500">${word.chineseMeaning || '（暂无释义）'}</div>
                                            </div>
                                        ` : '<span class="text-gray-400">单词已删除</span>'}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                            ${record.sentences ? record.sentences.length : 0} 个句子
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="text-2xl font-bold ${scoreColor}">${record.aiScore || 0}</span>
                                        <span class="text-xs text-gray-500">/10</span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        ${new Date(record.submitTime).toLocaleString('zh-CN', {
                                            year: 'numeric',
                                            month: '2-digit',
                                            day: '2-digit',
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button 
                                            onclick='Teacher.viewWordRecordDetail(${JSON.stringify(record).replace(/'/g, "&#39;")})'
                                            class="text-blue-600 hover:text-blue-900"
                                        >
                                            <i class="fas fa-eye mr-1"></i>查看详情
                                        </button>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
                
                <div class="bg-gray-50 px-6 py-3 border-t border-gray-200">
                    <p class="text-sm text-gray-600">
                        <i class="fas fa-info-circle mr-2"></i>
                        共 ${records.length} 条单词练习记录
                    </p>
                </div>
            </div>
        `;
    },
    
    // 渲染语法练习记录列表
    renderGrammarRecordsList(allRecords) {
        const data = DataManager.getData();
        const records = this.filterRecords(allRecords, data.users);
        
        // 调试：输出第一条记录的结构
        if (allRecords.length > 0) {
            console.log('🔍 语法记录示例:', allRecords[0]);
            console.log('📋 用户列表:', data.users.map(u => ({id: u.id, name: u.name})));
        }
        
        if (records.length === 0) {
            return `
                <div class="bg-white rounded-xl shadow-sm p-12 text-center">
                    <i class="fas fa-inbox text-6xl text-gray-300 mb-4"></i>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">暂无记录</h3>
                    <p class="text-gray-500">当前筛选条件下没有找到语法练习记录</p>
                </div>
            `;
        }
        
        // 按时间倒序排列 (支持 submitTime 和 submittedAt)
        const sortedRecords = records.sort((a, b) => {
            const timeA = a.submitTime || a.submittedAt || 0;
            const timeB = b.submitTime || b.submittedAt || 0;
            return new Date(timeB) - new Date(timeA);
        });
        
        // 获取题型名称
        const getTypeName = (type) => {
            const typeMap = {
                'fill-blank': '填空题',
                'single-choice': '单选题',
                'error-correction': '改错题',
                'sentence-rewrite': '句子改写',
                'translation': '翻译题'
            };
            return typeMap[type] || type;
        };
        
        // 获取语法点名称
        const getGrammarPointName = (record) => {
            // 如果有grammarPoint字段直接返回
            if (record.grammarPoint) return record.grammarPoint;
            
            // 否则根据grammarPointId查找
            if (record.grammarPointId && window.GrammarLibrary) {
                const point = GrammarLibrary.getAllGrammarPoints().find(p => p.id === record.grammarPointId);
                return point ? point.name : '未知';
            }
            
            return '未知';
        };
        
        return `
            <div class="bg-white rounded-xl shadow-sm overflow-hidden">
                <table class="min-w-full divide-y divide-gray-200">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">学生</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">语法点</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">题型</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">结果</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">得分</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">提交时间</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                        ${sortedRecords.map(record => {
                            // 查找学生信息（支持多种ID字段）
                            const student = data.users.find(u => 
                                u.id === record.studentId || 
                                u.id === record.userId ||
                                u.account === record.studentId
                            );
                            
                            // 调试：如果找不到学生，输出信息
                            if (!student) {
                                console.warn('⚠️ 找不到学生:', {
                                    recordId: record.id,
                                    studentId: record.studentId,
                                    userId: record.userId,
                                    availableUsers: data.users.map(u => u.id)
                                });
                            }
                            
                            return `
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex items-center">
                                            <div class="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                                                <i class="fas fa-user text-purple-600"></i>
                                            </div>
                                            <div>
                                                <div class="text-sm font-medium text-gray-900">${student ? student.name : '未知学生'}</div>
                                                <div class="text-xs text-gray-500">${student ? student.account : (record.studentId || '无ID')}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4">
                                        <div class="text-sm font-medium text-gray-900">${getGrammarPointName(record)}</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800">
                                            ${getTypeName(record.exerciseType || record.type)}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        ${record.isCorrect ? `
                                            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                <i class="fas fa-check-circle mr-1"></i>正确
                                            </span>
                                        ` : `
                                            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                <i class="fas fa-times-circle mr-1"></i>错误
                                            </span>
                                        `}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="text-2xl font-bold ${record.isCorrect ? 'text-green-600' : 'text-red-600'}">
                                            ${record.score || (record.isCorrect ? 10 : 0)}
                                        </span>
                                        <span class="text-xs text-gray-500">/10</span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        ${new Date(record.submitTime || record.submittedAt).toLocaleString('zh-CN', {
                                            year: 'numeric',
                                            month: '2-digit',
                                            day: '2-digit',
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button 
                                            onclick='Teacher.viewGrammarRecordDetail(${JSON.stringify(record).replace(/'/g, "&#39;")})'
                                            class="text-purple-600 hover:text-purple-900"
                                        >
                                            <i class="fas fa-eye mr-1"></i>查看详情
                                        </button>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
                
                <div class="bg-gray-50 px-6 py-3 border-t border-gray-200">
                    <p class="text-sm text-gray-600">
                        <i class="fas fa-info-circle mr-2"></i>
                        共 ${records.length} 条语法练习记录
                    </p>
                </div>
            </div>
        `;
    },
    
    // 查看单词记录详情
    viewWordRecordDetail(record) {
        const data = DataManager.getData();
        const student = data.users.find(u => u.id === record.studentId);
        const word = data.words.find(w => w.id === record.wordId);
        
        const modalContent = `
            <div class="p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-6">
                    <i class="fas fa-book text-blue-500 mr-2"></i>单词练习详情
                </h3>
                
                <!-- 学生信息 -->
                <div class="bg-blue-50 rounded-lg p-4 mb-6">
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <p class="text-sm text-gray-600 mb-1">学生姓名</p>
                            <p class="text-lg font-medium text-gray-800">${student ? student.name : '未知学生'}</p>
                        </div>
                        <div>
                            <p class="text-sm text-gray-600 mb-1">提交时间</p>
                            <p class="text-lg font-medium text-gray-800">${new Date(record.submitTime).toLocaleString('zh-CN')}</p>
                        </div>
                    </div>
                </div>
                
                <!-- 单词信息 -->
                ${word ? `
                    <div class="bg-white border border-gray-200 rounded-lg p-4 mb-6">
                        <h4 class="font-medium text-gray-700 mb-3">
                            <i class="fas fa-info-circle mr-2"></i>单词信息
                        </h4>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <p class="text-sm text-gray-600">单词</p>
                                <p class="text-xl font-bold text-gray-800">${word.word}</p>
                            </div>
                            <div>
                                <p class="text-sm text-gray-600">音标</p>
                                <p class="text-lg text-gray-800">${word.phonetic || '/'}</p>
                            </div>
                            <div class="col-span-2">
                                <p class="text-sm text-gray-600">中文释义</p>
                                <p class="text-lg text-gray-800">${word.chineseMeaning || '（暂无释义）'}</p>
                            </div>
                        </div>
                    </div>
                ` : '<p class="text-gray-500 mb-6">单词信息已删除</p>'}
                
                <!-- 学生造句 -->
                <div class="bg-white border border-gray-200 rounded-lg p-4 mb-6">
                    <h4 class="font-medium text-gray-700 mb-3">
                        <i class="fas fa-pen mr-2"></i>学生造句
                    </h4>
                    <div class="space-y-3">
                        ${record.sentences && record.sentences.length > 0 ? record.sentences.map((sentence, i) => `
                            <div class="flex items-start bg-gray-50 rounded p-3">
                                <span class="inline-flex items-center justify-center w-6 h-6 bg-blue-500 text-white rounded-full text-xs font-bold mr-3 flex-shrink-0">
                                    ${i + 1}
                                </span>
                                <p class="text-gray-800">${sentence}</p>
                            </div>
                        `).join('') : '<p class="text-gray-500">无造句内容</p>'}
                    </div>
                </div>
                
                <!-- AI评分 -->
                <div class="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-sm text-gray-600 mb-1">AI智能评分</p>
                            <p class="text-xs text-gray-500">根据句子质量、语法正确性、单词使用等综合评分</p>
                        </div>
                        <div class="text-center">
                            <p class="text-4xl font-bold ${record.aiScore >= 8 ? 'text-green-600' : record.aiScore >= 6 ? 'text-blue-600' : 'text-orange-600'}">
                                ${record.aiScore || 0}
                            </p>
                            <p class="text-sm text-gray-600">/10分</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        Utils.showModal(modalContent);
    },
    
    // 查看语法记录详情
    viewGrammarRecordDetail(record) {
        const data = DataManager.getData();
        // 支持多种ID字段
        const student = data.users.find(u => 
            u.id === record.studentId || 
            u.id === record.userId ||
            u.account === record.studentId
        );
        
        // 获取语法点名称
        let grammarPointName = record.grammarPoint || '未知';
        if (!record.grammarPoint && record.grammarPointId && window.GrammarLibrary) {
            const point = GrammarLibrary.getAllGrammarPoints().find(p => p.id === record.grammarPointId);
            if (point) grammarPointName = point.name;
        }
        
        const modalContent = `
            <div class="p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-6">
                    <i class="fas fa-spell-check text-purple-500 mr-2"></i>语法练习详情
                </h3>
                
                <!-- 学生信息 -->
                <div class="bg-purple-50 rounded-lg p-4 mb-6">
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <p class="text-sm text-gray-600 mb-1">学生姓名</p>
                            <p class="text-lg font-medium text-gray-800">${student ? student.name : '未知学生'}</p>
                            ${!student && record.studentId ? `<p class="text-xs text-red-500">ID: ${record.studentId}</p>` : ''}
                        </div>
                        <div>
                            <p class="text-sm text-gray-600 mb-1">提交时间</p>
                            <p class="text-lg font-medium text-gray-800">${new Date(record.submitTime || record.submittedAt).toLocaleString('zh-CN')}</p>
                        </div>
                    </div>
                </div>
                
                <!-- 练习信息 -->
                <div class="bg-white border border-gray-200 rounded-lg p-4 mb-6">
                    <h4 class="font-medium text-gray-700 mb-3">
                        <i class="fas fa-info-circle mr-2"></i>练习信息
                    </h4>
                    <div class="grid grid-cols-3 gap-4">
                        <div>
                            <p class="text-sm text-gray-600">语法点</p>
                            <p class="text-lg font-medium text-gray-800">${grammarPointName}</p>
                        </div>
                        <div>
                            <p class="text-sm text-gray-600">题型</p>
                            <p class="text-lg font-medium text-gray-800">${record.exerciseType || record.type || '未知'}</p>
                        </div>
                        <div>
                            <p class="text-sm text-gray-600">用时</p>
                            <p class="text-lg font-medium text-gray-800">${record.timeSpent || 0} 秒</p>
                        </div>
                    </div>
                </div>
                
                <!-- 答题情况 -->
                <div class="bg-white border border-gray-200 rounded-lg p-4 mb-6">
                    <h4 class="font-medium text-gray-700 mb-3">
                        <i class="fas fa-clipboard-check mr-2"></i>答题情况
                    </h4>
                    <div class="space-y-3">
                        <div class="flex items-start">
                            <span class="text-sm text-gray-600 w-24">学生答案：</span>
                            <span class="flex-1 text-gray-800 ${record.isCorrect ? 'text-green-600' : 'text-red-600'} font-medium">
                                ${record.studentAnswer || '无'}
                                ${record.isCorrect ? '<i class="fas fa-check-circle ml-2"></i>' : '<i class="fas fa-times-circle ml-2"></i>'}
                            </span>
                        </div>
                        ${record.correctAnswer ? `
                            <div class="flex items-start">
                                <span class="text-sm text-gray-600 w-24">正确答案：</span>
                                <span class="flex-1 text-green-600 font-medium">${record.correctAnswer}</span>
                            </div>
                        ` : ''}
                    </div>
                </div>
                
                <!-- 反馈与分析 -->
                ${record.feedback || record.mistakeAnalysis ? `
                    <div class="bg-blue-50 border-l-4 border-blue-500 rounded p-4 mb-6">
                        <h4 class="font-medium text-blue-800 mb-2">
                            <i class="fas fa-lightbulb mr-2"></i>系统反馈
                        </h4>
                        <p class="text-blue-900">${record.feedback || record.mistakeAnalysis}</p>
                    </div>
                ` : ''}
                
                <!-- 得分 -->
                <div class="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-sm text-gray-600 mb-1">本题得分</p>
                            <p class="text-xs text-gray-500">${record.isCorrect ? '回答正确，继续保持！' : '回答错误，需要加强练习'}</p>
                        </div>
                        <div class="text-center">
                            <p class="text-4xl font-bold ${record.isCorrect ? 'text-green-600' : 'text-red-600'}">
                                ${record.score || (record.isCorrect ? 10 : 0)}
                            </p>
                            <p class="text-sm text-gray-600">/10分</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        Utils.showModal(modalContent);
    },
    
    // 渲染题目详情（用于批改表单）
    renderQuestionDetailForGrading(question, submission) {
        const typeNames = {
            'single-choice': '单选题',
            'multiple-choice': '多选题',
            'fill-blank': '填空题',
            'correction': '改错题',
            'cloze': '完形填空',
            'translation-cn-en': '中译英',
            'translation-en-cn': '英译中'
        };
        
        let questionContent = '';
        let correctAnswerDisplay = '';
        
        switch(question.type) {
            case 'single-choice':
            case 'multiple-choice':
                questionContent = `
                    <p class="font-medium text-gray-800 mb-3">${question.question}</p>
                    <div class="ml-4 space-y-2">
                        ${question.options.map((opt, idx) => {
                            const letter = String.fromCharCode(65 + idx);
                            const isStudentChoice = submission.userAnswer.includes(letter);
                            const isCorrectChoice = question.correctAnswer.includes(letter);
                            
                            return `
                                <p class="text-gray-700 ${isStudentChoice ? 'font-bold' : ''} ${
                                    isStudentChoice && !isCorrectChoice ? 'text-red-600' : ''
                                } ${isCorrectChoice ? 'text-green-600' : ''}">
                                    <strong>${letter}.</strong> ${opt}
                                    ${isStudentChoice ? ' 👈 学生选择' : ''}
                                    ${isCorrectChoice ? ' ✅ 正确答案' : ''}
                                </p>
                            `;
                        }).join('')}
                    </div>
                `;
                correctAnswerDisplay = `选项 ${question.correctAnswer}`;
                break;
                
            case 'fill-blank':
                questionContent = `
                    <p class="font-medium text-gray-800 mb-2">${question.question}</p>
                `;
                correctAnswerDisplay = question.correctAnswer;
                break;
                
            case 'correction':
                questionContent = `
                    <p class="text-sm text-gray-600 mb-2">找出并改正句子中的错误：</p>
                    <div class="bg-red-50 border-l-4 border-red-500 p-3 mb-2">
                        <p class="text-red-700 font-mono">${question.incorrectSentence}</p>
                    </div>
                `;
                correctAnswerDisplay = question.correctSentence;
                break;
                
            case 'cloze':
                questionContent = `
                    <p class="font-medium text-gray-800 mb-2">${question.title}</p>
                    <div class="bg-blue-50 p-3 rounded mb-2">
                        <p class="text-gray-800 font-mono text-sm whitespace-pre-line">${question.passage}</p>
                    </div>
                `;
                correctAnswerDisplay = question.blanks.map(b => 
                    `(${b.number}) ${b.correctAnswer}`
                ).join(', ');
                break;
                
            case 'translation-cn-en':
            case 'translation-en-cn':
                questionContent = `
                    <p class="text-sm text-gray-600 mb-2">原文：</p>
                    <div class="bg-blue-50 border-l-4 border-blue-500 p-3 mb-2">
                        <p class="text-gray-800">${question.sourceText}</p>
                    </div>
                    <p class="text-xs text-gray-500 mt-2">关键词：${question.keywords.join(', ')}</p>
                `;
                correctAnswerDisplay = question.correctAnswer;
                break;
        }
        
        return `
            <div class="mb-6">
                <div class="bg-purple-50 rounded-lg p-4 mb-4">
                    <div class="flex items-center space-x-2 mb-3">
                        <span class="px-3 py-1 bg-purple-200 text-purple-800 rounded-full text-xs font-medium">
                            ${typeNames[question.type]}
                        </span>
                        <span class="px-3 py-1 bg-blue-200 text-blue-800 rounded-full text-xs font-medium">
                            ${question.grammarPoint}
                        </span>
                        <span class="text-xs text-gray-600">
                            ${question.textbook} ${question.level} ${question.unit}
                        </span>
                    </div>
                    
                    <h4 class="font-medium text-gray-700 mb-3">题目内容：</h4>
                    ${questionContent}
                </div>
                
                <div class="bg-white border-2 ${submission.isCorrect ? 'border-green-300' : 'border-red-300'} rounded-lg p-4 mb-4">
                    <div class="grid grid-cols-1 gap-4">
                        <div>
                            <p class="text-sm font-medium text-gray-700 mb-2">
                                <i class="fas fa-user mr-1"></i>学生答案：
                            </p>
                            <p class="text-lg font-medium ${submission.isCorrect ? 'text-green-600' : 'text-red-600'}">
                                ${submission.userAnswer}
                                <i class="fas fa-${submission.isCorrect ? 'check-circle' : 'times-circle'} ml-2"></i>
                            </p>
                        </div>
                        <div>
                            <p class="text-sm font-medium text-gray-700 mb-2">
                                <i class="fas fa-check mr-1"></i>正确答案：
                            </p>
                            <p class="text-lg font-medium text-green-600">${correctAnswerDisplay}</p>
                        </div>
                    </div>
                    
                    ${question.explanation || question.errorExplanation ? `
                        <div class="bg-blue-50 border-l-4 border-blue-500 p-3 mt-4">
                            <p class="text-sm text-blue-800">
                                <i class="fas fa-info-circle mr-2"></i>
                                <strong>解析：</strong>${question.explanation || question.errorExplanation}
                            </p>
                        </div>
                    ` : ''}
                    
                    ${!submission.isCorrect ? `
                        <div class="bg-orange-50 border-l-4 border-orange-500 p-3 mt-4">
                            <p class="text-sm text-orange-800">
                                <i class="fas fa-exclamation-triangle mr-2"></i>
                                <strong>建议：</strong>这道题回答错误，学生需要复习 ${question.grammarPoint} 相关知识点。
                            </p>
                        </div>
                    ` : `
                        <div class="bg-green-50 border-l-4 border-green-500 p-3 mt-4">
                            <p class="text-sm text-green-800">
                                <i class="fas fa-check-circle mr-2"></i>
                                <strong>回答正确！</strong>可以给予表扬和鼓励。
                            </p>
                        </div>
                    `}
                </div>
            </div>
        `;
    },
    
    // 渲染题目详情
    renderQuestionDetail(question, submission) {
        const typeNames = {
            'single-choice': '单选题',
            'multiple-choice': '多选题',
            'fill-blank': '填空题',
            'correction': '改错题',
            'cloze': '完形填空',
            'translation-cn-en': '中译英',
            'translation-en-cn': '英译中'
        };
        
        let questionContent = '';
        let correctAnswerDisplay = '';
        
        switch(question.type) {
            case 'single-choice':
            case 'multiple-choice':
                questionContent = `
                    <div class="mb-3">
                        <p class="font-medium text-gray-800 mb-2">${question.question}</p>
                        <div class="ml-4 space-y-1">
                            ${question.options.map((opt, idx) => `
                                <p class="text-gray-700">
                                    <strong>${String.fromCharCode(65 + idx)}.</strong> ${opt}
                                </p>
                            `).join('')}
                        </div>
                    </div>
                `;
                correctAnswerDisplay = `选项 ${question.correctAnswer}`;
                break;
                
            case 'fill-blank':
                questionContent = `
                    <p class="font-medium text-gray-800 mb-2">${question.question}</p>
                `;
                correctAnswerDisplay = question.correctAnswer;
                break;
                
            case 'correction':
                questionContent = `
                    <p class="text-gray-700 mb-2"><strong>错误句子：</strong></p>
                    <p class="text-red-600 font-mono mb-2">${question.incorrectSentence}</p>
                `;
                correctAnswerDisplay = question.correctSentence;
                break;
                
            case 'cloze':
                questionContent = `
                    <p class="font-medium text-gray-800 mb-2">${question.title}</p>
                    <div class="bg-blue-50 p-3 rounded mb-2">
                        <p class="text-gray-800 font-mono whitespace-pre-line">${question.passage}</p>
                    </div>
                `;
                correctAnswerDisplay = question.blanks.map((b, i) => 
                    `(${b.number}) ${b.correctAnswer}`
                ).join(', ');
                break;
                
            case 'translation-cn-en':
            case 'translation-en-cn':
                questionContent = `
                    <p class="text-gray-700 mb-2"><strong>原文：</strong></p>
                    <p class="text-gray-800 mb-2">${question.sourceText}</p>
                `;
                correctAnswerDisplay = question.correctAnswer;
                break;
        }
        
        return `
            <div class="bg-gray-50 rounded-lg p-4 mb-4">
                <div class="flex items-center space-x-2 mb-3">
                    <span class="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                        ${typeNames[question.type]}
                    </span>
                    <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                        ${question.grammarPoint}
                    </span>
                </div>
                
                <h5 class="font-medium text-gray-700 mb-3">题目内容：</h5>
                ${questionContent}
                
                <div class="border-t border-gray-200 pt-3 mt-3">
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <p class="text-sm font-medium text-gray-700 mb-1">学生答案：</p>
                            <p class="text-gray-800 font-medium ${submission.isCorrect ? 'text-green-600' : 'text-red-600'}">
                                ${submission.userAnswer}
                                <i class="fas fa-${submission.isCorrect ? 'check-circle' : 'times-circle'} ml-1"></i>
                            </p>
                        </div>
                        <div>
                            <p class="text-sm font-medium text-gray-700 mb-1">正确答案：</p>
                            <p class="text-green-600 font-medium">${correctAnswerDisplay}</p>
                        </div>
                    </div>
                </div>
                
                ${question.explanation || question.errorExplanation ? `
                    <div class="bg-blue-50 border-l-4 border-blue-500 p-3 mt-3">
                        <p class="text-sm text-blue-800">
                            <i class="fas fa-info-circle mr-2"></i>
                            <strong>解析：</strong>${question.explanation || question.errorExplanation}
                        </p>
                    </div>
                ` : ''}
                
                ${!submission.isCorrect ? `
                    <div class="bg-orange-50 border-l-4 border-orange-500 p-3 mt-3">
                        <p class="text-sm text-orange-800">
                            <i class="fas fa-exclamation-triangle mr-2"></i>
                            <strong>学生需要注意：</strong>这道题回答错误，建议复习 ${question.grammarPoint} 相关知识点。
                        </p>
                    </div>
                ` : ''}
            </div>
        `;
    },
    
    // 渲染提交列表
    renderSubmissionsList(submissions) {
        if (submissions.length === 0) {
            return `
                <div class="bg-white rounded-xl shadow-sm p-12 text-center">
                    <i class="fas fa-check-circle text-6xl text-green-500 mb-4"></i>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">全部完成</h3>
                    <p class="text-gray-500">目前没有需要批改的作业</p>
                </div>
            `;
        }
        
        const data = DataManager.getData();
        
        return `
            <div class="space-y-4">
                ${submissions.map(sub => {
                    const student = data.users.find(u => u.id === sub.studentId);
                    const word = sub.type === 'word' ? data.words.find(w => w.id === sub.wordId) : null;
                    const question = sub.type === 'grammar' ? data.grammarQuestions.find(q => q.id === sub.questionId) : null;
                    
                    return `
                        <div class="bg-white rounded-xl shadow-sm p-6">
                            <div class="flex items-start justify-between mb-4">
                                <div class="flex items-start space-x-4">
                                    <div class="w-12 h-12 rounded-lg ${
                                        sub.type === 'word' ? 'bg-blue-100' : 'bg-purple-100'
                                    } flex items-center justify-center">
                                        <i class="fas ${
                                            sub.type === 'word' ? 'fa-book text-blue-500' : 'fa-spell-check text-purple-500'
                                        } text-xl"></i>
                                    </div>
                                    <div>
                                        <h4 class="font-bold text-gray-800 text-lg">${student ? student.name : '未知学生'}</h4>
                                        <p class="text-sm text-gray-500">
                                            提交时间：${new Date(sub.submitTime).toLocaleString('zh-CN')}
                                        </p>
                                        ${sub.type === 'word' && word ? `
                                            <p class="text-sm text-gray-600 mt-1">
                                                <strong>单词：</strong>${word.word} - ${word.chineseMeaning || '（暂无释义）'}
                                            </p>
                                        ` : ''}
                                    </div>
                                </div>
                                ${sub.aiScore ? `
                                    <div class="text-center">
                                        <p class="text-sm text-gray-500 mb-1">AI评分</p>
                                        <p class="text-2xl font-bold text-blue-600">${sub.aiScore}</p>
                                    </div>
                                ` : ''}
                            </div>
                            
                            ${sub.type === 'word' ? `
                                <div class="bg-gray-50 rounded-lg p-4 mb-4">
                                    <h5 class="font-medium text-gray-700 mb-3">学生造句：</h5>
                                    <div class="space-y-2">
                                        ${sub.sentences.map((sentence, i) => `
                                            <div class="flex items-start">
                                                <span class="text-blue-600 font-medium mr-2">${i + 1}.</span>
                                                <p class="text-gray-800">${sentence}</p>
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : `
                                ${(() => {
                                    // 获取题目详情
                                    const question = data.grammarQuestions.find(q => q.id === sub.questionId);
                                    if (!question) {
                                        return `
                                            <div class="bg-gray-50 rounded-lg p-4 mb-4">
                                                <h5 class="font-medium text-gray-700 mb-2">学生答案：</h5>
                                                <p class="text-gray-800">${sub.userAnswer}</p>
                                                ${sub.isCorrect !== undefined ? `
                                                    <p class="mt-2 ${sub.isCorrect ? 'text-green-600' : 'text-red-600'} font-medium">
                                                        <i class="fas fa-${sub.isCorrect ? 'check' : 'times'} mr-2"></i>
                                                        ${sub.isCorrect ? '回答正确' : '回答错误'}
                                                    </p>
                                                ` : ''}
                                            </div>
                                        `;
                                    }
                                    
                                    // 渲染题目详情
                                    return this.renderQuestionDetail(question, sub);
                                })()}
                            `}
                            
                            ${sub.status === 'pending' ? `
                                <button 
                                    onclick="Teacher.showGradingForm('${sub.id}')"
                                    class="w-full btn-primary text-white py-3 rounded-lg font-medium"
                                >
                                    <i class="fas fa-edit mr-2"></i>开始批改
                                </button>
                            ` : `
                                <div class="bg-green-50 border-l-4 border-green-500 p-4">
                                    <div class="flex items-start justify-between">
                                        <div>
                                            <p class="font-medium text-green-800 mb-1">
                                                <i class="fas fa-check-circle mr-2"></i>已批改
                                            </p>
                                            ${sub.teacherScore ? `
                                                <p class="text-sm text-green-700">教师评分：${sub.teacherScore} 分</p>
                                            ` : ''}
                                            ${sub.teacherComment ? `
                                                <p class="text-sm text-gray-700 mt-2">
                                                    <strong>评语：</strong>${sub.teacherComment}
                                                </p>
                                            ` : ''}
                                        </div>
                                    </div>
                                </div>
                            `}
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    },
    
    // AI纠错功能
    analyzeGrammarErrors(sentences) {
        const errors = [];
        
        sentences.forEach((sentence, index) => {
            const issues = [];
            
            // 1. 检查句子开头大写
            if (sentence.length > 0 && sentence[0] !== sentence[0].toUpperCase()) {
                issues.push({
                    type: 'capitalization',
                    message: '句子开头应该大写',
                    severity: 'medium'
                });
            }
            
            // 2. 检查句子结尾标点
            const lastChar = sentence.trim().slice(-1);
            if (!['.', '!', '?'].includes(lastChar)) {
                issues.push({
                    type: 'punctuation',
                    message: '句子应该以句号、感叹号或问号结尾',
                    severity: 'high'
                });
            }
            
            // 3. 检查常见语法错误
            const lowerSentence = sentence.toLowerCase();
            
            // 检查主谓一致
            const subjectVerbErrors = [
                { pattern: /\bhe don't\b/i, correct: "he doesn't", message: '第三人称单数应使用doesn\'t' },
                { pattern: /\bshe don't\b/i, correct: "she doesn't", message: '第三人称单数应使用doesn\'t' },
                { pattern: /\bit don't\b/i, correct: "it doesn't", message: '第三人称单数应使用doesn\'t' },
                { pattern: /\bhe do\b/i, correct: "he does", message: '第三人称单数应使用does' },
                { pattern: /\bshe do\b/i, correct: "she does", message: '第三人称单数应使用does' },
                { pattern: /\bhe have\b/i, correct: "he has", message: '第三人称单数应使用has' },
                { pattern: /\bshe have\b/i, correct: "she has", message: '第三人称单数应使用has' },
            ];
            
            subjectVerbErrors.forEach(error => {
                if (error.pattern.test(sentence)) {
                    issues.push({
                        type: 'subject-verb',
                        message: error.message,
                        suggestion: error.correct,
                        severity: 'high'
                    });
                }
            });
            
            // 4. 检查冠词使用
            const articleErrors = [
                { pattern: /\ba university\b/i, correct: "a university", message: '元音音素前用an，但university是辅音音素开头' },
                { pattern: /\ban university\b/i, correct: "a university", message: 'university是辅音音素开头，应用a' },
                { pattern: /\ba hour\b/i, correct: "an hour", message: 'hour是元音音素开头，应用an' },
                { pattern: /\ba apple\b/i, correct: "an apple", message: '元音字母开头，应用an' },
                { pattern: /\ba elephant\b/i, correct: "an elephant", message: '元音字母开头，应用an' },
                { pattern: /\ba orange\b/i, correct: "an orange", message: '元音字母开头，应用an' },
            ];
            
            articleErrors.forEach(error => {
                if (error.pattern.test(sentence)) {
                    issues.push({
                        type: 'article',
                        message: error.message,
                        suggestion: error.correct,
                        severity: 'medium'
                    });
                }
            });
            
            // 5. 检查句子长度
            const wordCount = sentence.trim().split(/\s+/).length;
            if (wordCount < 5) {
                issues.push({
                    type: 'length',
                    message: `句子太短（${wordCount}个单词），建议至少5个单词`,
                    severity: 'low'
                });
            }
            
            // 6. 检查常见拼写错误
            const spellingErrors = [
                { pattern: /\bteh\b/i, correct: "the", message: '拼写错误' },
                { pattern: /\brecieve\b/i, correct: "receive", message: '拼写错误：i before e except after c' },
                { pattern: /\boccured\b/i, correct: "occurred", message: '拼写错误：需要双写r' },
                { pattern: /\bseperate\b/i, correct: "separate", message: '拼写错误' },
            ];
            
            spellingErrors.forEach(error => {
                if (error.pattern.test(sentence)) {
                    issues.push({
                        type: 'spelling',
                        message: error.message,
                        suggestion: error.correct,
                        severity: 'high'
                    });
                }
            });
            
            // 7. 检查重复单词
            const words = sentence.toLowerCase().split(/\s+/);
            for (let i = 0; i < words.length - 1; i++) {
                if (words[i] === words[i + 1] && words[i].length > 2) {
                    issues.push({
                        type: 'repetition',
                        message: `重复的单词: "${words[i]}"`,
                        severity: 'medium'
                    });
                    break;
                }
            }
            
            if (issues.length > 0) {
                errors.push({
                    sentenceIndex: index,
                    sentence: sentence,
                    issues: issues
                });
            }
        });
        
        return errors;
    },
    
    // 生成AI纠错建议
    generateAISuggestions(errors, aiScore) {
        if (errors.length === 0) {
            return `<div class="bg-green-50 border border-green-200 rounded-lg p-4">
                <p class="text-green-700">
                    <i class="fas fa-check-circle mr-2"></i>
                    <strong>AI分析：</strong>未发现明显错误，句子质量良好！
                </p>
            </div>`;
        }
        
        let html = `<div class="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <p class="text-orange-800 font-medium mb-3">
                <i class="fas fa-exclamation-triangle mr-2"></i>
                <strong>AI纠错分析：</strong>发现 ${errors.length} 个句子存在问题
            </p>
            <div class="space-y-3">`;
        
        errors.forEach(error => {
            html += `
                <div class="bg-white rounded-lg p-3 border-l-4 border-orange-400">
                    <p class="font-medium text-gray-800 mb-2">
                        句子 ${error.sentenceIndex + 1}: "${error.sentence}"
                    </p>
                    <ul class="space-y-1 ml-4">
                        ${error.issues.map(issue => {
                            const icon = issue.severity === 'high' ? 'fa-times-circle text-red-500' : 
                                       issue.severity === 'medium' ? 'fa-exclamation-circle text-orange-500' : 
                                       'fa-info-circle text-blue-500';
                            return `
                                <li class="text-sm text-gray-700">
                                    <i class="fas ${icon} mr-1"></i>
                                    <strong>${this.getErrorTypeName(issue.type)}：</strong>${issue.message}
                                    ${issue.suggestion ? `<br><span class="ml-5 text-green-600">建议：${issue.suggestion}</span>` : ''}
                                </li>
                            `;
                        }).join('')}
                    </ul>
                </div>
            `;
        });
        
        html += `</div></div>`;
        return html;
    },
    
    // 获取错误类型中文名称
    getErrorTypeName(type) {
        const names = {
            'capitalization': '大写',
            'punctuation': '标点',
            'subject-verb': '主谓一致',
            'article': '冠词',
            'length': '长度',
            'spelling': '拼写',
            'repetition': '重复'
        };
        return names[type] || type;
    },
    
    // 根据AI分析生成评语
    generateCommentFromAI(errors, aiScore) {
        let comment = '';
        
        if (errors.length === 0) {
            comment = '做得很好！句子整体质量不错，语法和拼写都没有明显错误。';
            if (aiScore >= 90) {
                comment += '继续保持！';
            } else if (aiScore >= 80) {
                comment += '可以尝试使用更复杂的句型来提高表达水平。';
            } else {
                comment += '建议多使用形容词和副词来丰富句子内容。';
            }
        } else {
            comment = '你的句子还有改进空间，主要问题如下：\n\n';
            
            // 统计错误类型
            const errorTypes = {};
            errors.forEach(error => {
                error.issues.forEach(issue => {
                    errorTypes[issue.type] = (errorTypes[issue.type] || 0) + 1;
                });
            });
            
            // 按严重程度排序
            const typeDescriptions = {
                'spelling': '拼写错误',
                'subject-verb': '主谓一致问题',
                'punctuation': '标点使用不当',
                'article': '冠词使用错误',
                'capitalization': '大小写问题',
                'length': '句子长度不足',
                'repetition': '单词重复'
            };
            
            Object.entries(errorTypes).forEach(([type, count]) => {
                comment += `• ${typeDescriptions[type]}（${count}处）\n`;
            });
            
            comment += '\n建议：\n';
            
            // 根据错误类型给建议
            if (errorTypes['spelling']) {
                comment += '• 注意单词拼写，可以使用拼写检查工具帮助记忆。\n';
            }
            if (errorTypes['subject-verb']) {
                comment += '• 复习主谓一致规则，特别是第三人称单数的变化。\n';
            }
            if (errorTypes['article']) {
                comment += '• 记住：元音音素前用an，辅音音素前用a。\n';
            }
            if (errorTypes['punctuation'] || errorTypes['capitalization']) {
                comment += '• 注意标点符号和大小写的正确使用。\n';
            }
            if (errorTypes['length']) {
                comment += '• 尝试写更长、更完整的句子，增加细节描述。\n';
            }
            
            comment += '\n继续努力，你会越来越好的！加油！';
        }
        
        return comment;
    },
    
    // 应用AI建议到评语框
    applyAISuggestion(submissionId) {
        const data = DataManager.getData();
        const submission = data.submissions.find(s => s.id === submissionId);
        
        if (submission.type === 'word' && submission.sentences) {
            const errors = this.analyzeGrammarErrors(submission.sentences);
            const comment = this.generateCommentFromAI(errors, submission.aiScore);
            
            const commentTextarea = document.getElementById('teacherComment');
            if (commentTextarea) {
                commentTextarea.value = comment;
                
                // 添加视觉反馈
                commentTextarea.classList.add('border-green-500', 'border-2');
                setTimeout(() => {
                    commentTextarea.classList.remove('border-green-500', 'border-2');
                }, 1000);
            }
        }
    },
    
    // 显示批改表单
    showGradingForm(submissionId) {
        const data = DataManager.getData();
        const submission = data.submissions.find(s => s.id === submissionId);
        const student = data.users.find(u => u.id === submission.studentId);
        
        // 如果是单词练习，进行AI纠错分析
        let aiAnalysis = '';
        if (submission.type === 'word' && submission.sentences) {
            const errors = this.analyzeGrammarErrors(submission.sentences);
            aiAnalysis = this.generateAISuggestions(errors, submission.aiScore);
        }
        
        const modal = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 fade-in">
                <div class="bg-white rounded-2xl p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto slide-in">
                    <h3 class="text-2xl font-bold text-gray-800 mb-2">批改作业</h3>
                    <p class="text-gray-600 mb-6">学生：${student.name}</p>
                    
                    ${submission.type === 'word' ? `
                        <div class="bg-blue-50 rounded-lg p-4 mb-4">
                            <h4 class="font-medium text-gray-700 mb-3">学生造句：</h4>
                            <div class="space-y-2">
                                ${submission.sentences.map((sentence, i) => `
                                    <div class="flex items-start">
                                        <span class="text-blue-600 font-medium mr-2">${i + 1}.</span>
                                        <p class="text-gray-800">${sentence}</p>
                                    </div>
                                `).join('')}
                            </div>
                            ${submission.aiScore ? `
                                <p class="text-sm text-blue-600 mt-3">
                                    <i class="fas fa-robot mr-2"></i>AI评分：${submission.aiScore}
                                </p>
                            ` : ''}
                        </div>
                        
                        <!-- AI纠错分析 -->
                        <div class="mb-6">
                            ${aiAnalysis}
                        </div>
                    ` : `
                        <!-- 语法题详情 -->
                        ${(() => {
                            const question = data.grammarQuestions.find(q => q.id === submission.questionId);
                            if (question) {
                                return this.renderQuestionDetailForGrading(question, submission);
                            }
                            return '';
                        })()}
                    `}
                    
                    <form onsubmit="Teacher.submitGrading(event, '${submissionId}')" class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                评分 (0-100) *
                            </label>
                            <input 
                                type="number" 
                                id="teacherScore"
                                min="0"
                                max="100"
                                required
                                value="${submission.aiScore || 75}"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg text-2xl font-bold text-center"
                            >
                        </div>
                        
                        <div>
                            <div class="flex items-center justify-between mb-2">
                                <label class="block text-sm font-medium text-gray-700">
                                    评语 *
                                </label>
                                ${submission.type === 'word' ? `
                                    <button 
                                        type="button"
                                        onclick="Teacher.applyAISuggestion('${submissionId}')"
                                        class="text-sm px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
                                    >
                                        <i class="fas fa-magic mr-1"></i>应用AI建议
                                    </button>
                                ` : ''}
                            </div>
                            <textarea 
                                id="teacherComment"
                                rows="4"
                                required
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg"
                                placeholder="请给学生一些建议和鼓励..."
                            ></textarea>
                        </div>
                        
                        <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <p class="text-sm text-yellow-800">
                                <i class="fas fa-lightbulb mr-2"></i>
                                <strong>批改建议：</strong>
                            </p>
                            <ul class="text-sm text-yellow-700 mt-2 ml-6 list-disc">
                                <li>注意语法和拼写错误</li>
                                <li>评价句子的自然度和流畅性</li>
                                <li>给予具体的改进建议</li>
                                <li>鼓励学生继续努力</li>
                            </ul>
                        </div>
                        
                        <div class="flex space-x-3 pt-4">
                            <button 
                                type="button"
                                onclick="Teacher.closeModal()"
                                class="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
                            >
                                取消
                            </button>
                            <button 
                                type="submit"
                                class="flex-1 btn-primary text-white px-6 py-3 rounded-lg font-medium"
                            >
                                <i class="fas fa-check mr-2"></i>提交批改
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modal);
    },
    
    // 提交批改
    submitGrading(event, submissionId) {
        event.preventDefault();
        
        const score = parseInt(document.getElementById('teacherScore').value);
        const comment = document.getElementById('teacherComment').value;
        
        const data = DataManager.getData();
        const submission = data.submissions.find(s => s.id === submissionId);
        
        submission.status = 'reviewed';
        submission.teacherScore = score;
        submission.teacherComment = comment;
        
        // 更新学习记录中的评分和评语
        const record = data.learningRecords.find(r => 
            r.studentId === submission.studentId &&
            r.date === submission.submitTime.split('T')[0] &&
            r.type === submission.type
        );
        
        if (record) {
            record.score = score;
            record.teacherComment = comment;
        }
        
        DataManager.saveData(data);
        
        this.closeModal();
        alert('批改完成！');
        this.navigateTo('grading');
    },
    
    // 渲染统计
    renderStatistics() {
        const data = DataManager.getData();
        
        return `
            <div class="space-y-6">
                <!-- 时间筛选 -->
                <div class="bg-white rounded-xl shadow-sm p-6">
                    <div class="flex items-center space-x-4">
                        <button class="px-4 py-2 bg-blue-500 text-white rounded-lg">今日</button>
                        <button class="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">本周</button>
                        <button class="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">本月</button>
                        <div class="flex-1"></div>
                        <input type="date" class="px-4 py-2 border border-gray-300 rounded-lg">
                        <span class="text-gray-500">至</span>
                        <input type="date" class="px-4 py-2 border border-gray-300 rounded-lg">
                    </div>
                </div>
                
                <!-- 统计卡片 -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div class="bg-white rounded-xl shadow-sm p-6">
                        <div class="flex items-center justify-between mb-2">
                            <p class="text-gray-500 text-sm">总练习次数</p>
                            <i class="fas fa-clipboard-list text-blue-500 text-xl"></i>
                        </div>
                        <p class="text-3xl font-bold text-gray-800">${data.learningRecords.length}</p>
                    </div>
                    
                    <div class="bg-white rounded-xl shadow-sm p-6">
                        <div class="flex items-center justify-between mb-2">
                            <p class="text-gray-500 text-sm">平均完成率</p>
                            <i class="fas fa-percentage text-green-500 text-xl"></i>
                        </div>
                        <p class="text-3xl font-bold text-gray-800">
                            ${Math.round(data.learningRecords.reduce((sum, r) => sum + r.accuracy, 0) / data.learningRecords.length)}%
                        </p>
                    </div>
                    
                    <div class="bg-white rounded-xl shadow-sm p-6">
                        <div class="flex items-center justify-between mb-2">
                            <p class="text-gray-500 text-sm">活跃学生数</p>
                            <i class="fas fa-users text-purple-500 text-xl"></i>
                        </div>
                        <p class="text-3xl font-bold text-gray-800">
                            ${[...new Set(data.learningRecords.map(r => r.studentId))].length}
                        </p>
                    </div>
                    
                    <div class="bg-white rounded-xl shadow-sm p-6">
                        <div class="flex items-center justify-between mb-2">
                            <p class="text-gray-500 text-sm">平均学习时长</p>
                            <i class="fas fa-clock text-orange-500 text-xl"></i>
                        </div>
                        <p class="text-3xl font-bold text-gray-800">25分钟</p>
                    </div>
                </div>
                
                <!-- 图表 -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div class="bg-white rounded-xl shadow-sm p-6">
                        <h3 class="text-lg font-bold text-gray-800 mb-4">学习趋势</h3>
                        <div style="height: 300px;">
                            <canvas id="trendChart"></canvas>
                        </div>
                    </div>
                    
                    <div class="bg-white rounded-xl shadow-sm p-6">
                        <h3 class="text-lg font-bold text-gray-800 mb-4">题型分布</h3>
                        <div style="height: 300px;">
                            <canvas id="typeChart"></canvas>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-xl shadow-sm p-6">
                    <h3 class="text-lg font-bold text-gray-800 mb-4">学生完成率</h3>
                    <div style="height: 300px;">
                        <canvas id="studentChart"></canvas>
                    </div>
                </div>
            </div>
        `;
    },
    
    // 初始化统计图表
    initStatisticsCharts() {
        const data = DataManager.getData();
        const students = data.users.filter(u => u.role === 'student');
        
        // 学习趋势图
        const last7Days = [];
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            last7Days.push(date.toISOString().split('T')[0]);
        }
        
        const trendData = last7Days.map(date => {
            return data.learningRecords.filter(r => r.date === date).length;
        });
        
        new Chart(document.getElementById('trendChart'), {
            type: 'line',
            data: {
                labels: last7Days.map(d => new Date(d).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })),
                datasets: [{
                    label: '练习次数',
                    data: trendData,
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                }
            }
        });
        
        // 题型分布图
        const wordCount = data.learningRecords.filter(r => r.type === 'word').length;
        const grammarCount = data.learningRecords.filter(r => r.type === 'grammar').length;
        
        new Chart(document.getElementById('typeChart'), {
            type: 'doughnut',
            data: {
                labels: ['单词练习', '语法练习'],
                datasets: [{
                    data: [wordCount, grammarCount],
                    backgroundColor: ['#667eea', '#764ba2']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
        
        // 学生完成率图
        const studentData = students.map(student => {
            const records = data.learningRecords.filter(r => r.studentId === student.id);
            return records.length;
        });
        
        new Chart(document.getElementById('studentChart'), {
            type: 'bar',
            data: {
                labels: students.map(s => s.name),
                datasets: [{
                    label: '练习次数',
                    data: studentData,
                    backgroundColor: '#667eea'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                }
            }
        });
    },
    
    // 关闭模态框
    closeModal() {
        const modal = document.querySelector('.fixed');
        if (modal) modal.remove();
    },
    
    // 重置学生密码
    resetStudentPassword(studentId) {
        const data = DataManager.getData();
        const student = data.users.find(u => u.id === studentId);
        
        if (!student) {
            alert('未找到该学生信息');
            return;
        }
        
        const newPassword = prompt(`重置密码\n\n学生：${student.name} (${student.username})\n\n请输入新密码（至少6位）：`);
        
        if (!newPassword) {
            return; // 用户取消
        }
        
        if (newPassword.length < 6) {
            alert('❌ 密码长度不足，至少需要6位字符');
            return;
        }
        
        // 更新密码
        student.password = newPassword;
        DataManager.saveData(data);
        
        alert(`✅ 密码重置成功！\n\n学生：${student.name}\n账号：${student.username}\n新密码：${newPassword}\n\n请将新密码告知学生。`);
    },
    
    // 切换学生会员权限（仅管理员）
    toggleMembership(studentId) {
        const currentUser = Auth.getCurrentUser();
        
        // 检查是否是管理员
        if (currentUser.role !== 'admin') {
            alert('⚠️ 权限不足\n\n只有管理员才能修改学生的会员权限。');
            return;
        }
        
        const data = DataManager.getData();
        const student = data.users.find(u => u.id === studentId);
        
        if (!student) {
            alert('未找到该学生信息');
            return;
        }
        
        const currentStatus = student.membership || 'trial';
        const newStatus = (currentStatus === 'premium' || currentStatus === 'full') ? 'trial' : 'premium';
        
        const confirmMsg = newStatus === 'premium'
            ? `确认将学生 ${student.name} (${student.username}) 升级为完整版？\n\n升级后，该学生将解锁：\n✓ 全部单词 Unit\n✓ 全部语法知识点\n✓ 全部语法练习`
            : `确认将学生 ${student.name} (${student.username}) 切换为体验版？\n\n切换后，该学生权限将限制为：\n• 单词：仅第1个Unit\n• 语法学习：仅前3个语法点\n• 语法练习：仅前3个语法点`;
        
        if (!confirm(confirmMsg)) {
            return;
        }
        
        // 更新会员状态
        student.membership = newStatus;
        DataManager.saveData(data);
        
        // 成功提示
        const successMsg = newStatus === 'premium'
            ? `✅ 升级成功！\n\n${student.name} 已升级为完整版会员`
            : `✅ 切换成功！\n\n${student.name} 已切换为体验版会员`;
        
        alert(successMsg);
        
        // 刷新详情页面
        this.closeModal();
        setTimeout(() => this.viewStudentDetail(studentId), 100);
    },
    
    // 检查管理员权限
    checkAdminPermission(action) {
        if (Auth.hasAdminPermission()) {
            // 有权限，执行对应操作
            if (action === 'showAddWordForm') {
                this.showAddWordForm();
            } else if (action === 'importWords') {
                window.open('data_import.html', '_blank');
            }
        } else {
            // 无权限，显示提示
            alert('⚠️ 权限不足\n\n此功能需要管理员权限才能操作。\n\n为了保护系统数据安全，添加单词和批量导入功能仅限管理员使用。\n\n如需使用此功能，请联系系统管理员。');
        }
    },
    
    // ✅ v6.5: 渲染教材查看（只读）
    renderMaterialView() {
        this.currentMaterialTab = this.currentMaterialTab || 'words';
        
        return `
            <div class="space-y-6">
                <!-- 只读提示 -->
                <div class="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4">
                    <div class="flex items-start">
                        <i class="fas fa-info-circle text-blue-500 text-xl mr-3 mt-0.5"></i>
                        <div>
                            <h4 class="font-bold text-blue-800 mb-1">📖 教材查看模式（只读）</h4>
                            <p class="text-sm text-blue-700">
                                您可以浏览系统中的单词库和语法点内容，但无法修改。
                                如需添加或修改教材内容，请联系管理员。
                            </p>
                        </div>
                    </div>
                </div>
                
                <!-- Tab 切换 -->
                <div class="bg-white rounded-xl shadow-sm p-2 flex space-x-2">
                    <button 
                        onclick="Teacher.switchMaterialTab('words')"
                        class="flex-1 py-3 px-6 rounded-lg font-medium transition-all material-tab ${
                            this.currentMaterialTab === 'words' ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                        }"
                        data-tab="words"
                    >
                        <i class="fas fa-book mr-2"></i>单词库
                    </button>
                    <button 
                        onclick="Teacher.switchMaterialTab('grammar')"
                        class="flex-1 py-3 px-6 rounded-lg font-medium transition-all material-tab ${
                            this.currentMaterialTab === 'grammar' ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                        }"
                        data-tab="grammar"
                    >
                        <i class="fas fa-graduation-cap mr-2"></i>语法点
                    </button>
                </div>
                
                <!-- 内容区域 -->
                <div id="materialViewArea">
                    ${this.currentMaterialTab === 'grammar' ? this.renderGrammarPointsView() : this.renderWordsView()}
                </div>
            </div>
        `;
    },
    
    // 切换教材标签
    switchMaterialTab(tab) {
        this.currentMaterialTab = tab;
        const contentArea = document.getElementById('materialViewArea');
        if (contentArea) {
            if (tab === 'grammar') {
                contentArea.innerHTML = this.renderGrammarPointsView();
            } else {
                contentArea.innerHTML = this.renderWordsView();
            }
            
            // 更新标签样式
            const tabs = document.querySelectorAll('.material-tab');
            tabs.forEach(t => {
                if (t.dataset.tab === tab) {
                    t.className = 'flex-1 py-3 px-6 rounded-lg font-medium transition-all material-tab ' + 
                                  (tab === 'words' ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white' : 'bg-gradient-to-r from-purple-500 to-pink-600 text-white');
                } else {
                    t.className = 'flex-1 py-3 px-6 rounded-lg font-medium transition-all material-tab text-gray-600 hover:bg-gray-100';
                }
            });
        }
    },
    
    // 渲染单词库视图（只读）
    renderWordsView() {
        const data = DataManager.getData();
        const words = data.words;
        
        // 动态获取教材、级别、单元列表
        const textbooks = Utils.getUniqueTextbooks(words);
        const allLevels = [...new Set(words.map(w => w.level))];
        const sortedLevels = Utils.sortLevels(allLevels);
        const allUnits = [...new Set(words.map(w => w.unit))];
        const sortedUnits = Utils.sortUnits(allUnits);
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <!-- 统计概览 -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div class="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600 mb-1">总单词数</p>
                                <h4 class="text-2xl font-bold text-gray-800">${words.length}</h4>
                            </div>
                            <i class="fas fa-book text-blue-500 text-3xl opacity-20"></i>
                        </div>
                    </div>
                    
                    <div class="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600 mb-1">教材数</p>
                                <h4 class="text-2xl font-bold text-gray-800">${textbooks.length}</h4>
                            </div>
                            <i class="fas fa-book-open text-green-500 text-3xl opacity-20"></i>
                        </div>
                    </div>
                    
                    <div class="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600 mb-1">级别数</p>
                                <h4 class="text-2xl font-bold text-gray-800">${sortedLevels.length}</h4>
                            </div>
                            <i class="fas fa-layer-group text-yellow-500 text-3xl opacity-20"></i>
                        </div>
                    </div>
                    
                    <div class="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600 mb-1">单元数</p>
                                <h4 class="text-2xl font-bold text-gray-800">${sortedUnits.length}</h4>
                            </div>
                            <i class="fas fa-th text-purple-500 text-3xl opacity-20"></i>
                        </div>
                    </div>
                </div>
                
                <!-- 搜索筛选 -->
                <div class="mb-6">
                    <h3 class="text-lg font-bold text-gray-800 mb-4">
                        <i class="fas fa-search text-blue-500 mr-2"></i>搜索与筛选
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <input 
                            type="text" 
                            id="materialWordSearch"
                            onkeyup="Teacher.filterMaterialWords()"
                            placeholder="搜索单词或释义..."
                            class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                        <select id="materialWordTextbook" onchange="Teacher.updateMaterialLevelFilter(); Teacher.filterMaterialWords()" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                            <option value="">全部教材</option>
                            ${textbooks.map(t => `<option value="${t}">${t}</option>`).join('')}
                        </select>
                        <select id="materialWordLevel" onchange="Teacher.updateMaterialUnitFilter(); Teacher.filterMaterialWords()" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                            <option value="">全部级别</option>
                            ${sortedLevels.map(l => `<option value="${l}">${Utils.formatLevel(l)}</option>`).join('')}
                        </select>
                        <select id="materialWordUnit" onchange="Teacher.filterMaterialWords()" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                            <option value="">全部单元</option>
                            ${sortedUnits.map(u => `<option value="${u}">${Utils.formatUnit(u)}</option>`).join('')}
                        </select>
                    </div>
                </div>
                
                <!-- 单词列表 -->
                <div>
                    <h3 class="text-lg font-bold text-gray-800 mb-4">
                        <i class="fas fa-list text-blue-500 mr-2"></i>单词列表
                    </h3>
                    <div id="materialWordsList">
                        ${this.renderMaterialWordsList(words)}
                    </div>
                </div>
            </div>
        `;
    },
    
    // 渲染单词列表（只读）
    renderMaterialWordsList(words) {
        if (words.length === 0) {
            return `
                <div class="text-center py-12 text-gray-500">
                    <i class="fas fa-inbox text-5xl mb-4"></i>
                    <p>没有找到单词</p>
                </div>
            `;
        }
        
        return `
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead>
                        <tr class="border-b-2 border-gray-200 bg-gray-50">
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">单词</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">音标</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">释义</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">词性</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">教材</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-700">级别/单元</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${words.slice(0, 100).map(word => `
                            <tr class="border-b hover:bg-blue-50 transition-colors">
                                <td class="py-3 px-4 font-medium text-gray-800">${word.word}</td>
                                <td class="py-3 px-4 text-sm text-gray-600">${word.phonetic || '-'}</td>
                                <td class="py-3 px-4 text-sm text-gray-600">${word.chineseMeaning || '（暂无释义）'}</td>
                                <td class="py-3 px-4">
                                    <span class="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
                                        ${word.partOfSpeech}
                                    </span>
                                </td>
                                <td class="py-3 px-4 text-sm text-gray-600">${word.textbook}</td>
                                <td class="py-3 px-4 text-sm text-gray-600">${word.level} / ${word.unit}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                ${words.length > 100 ? `
                    <div class="mt-4 text-center text-sm text-gray-500">
                        <i class="fas fa-info-circle mr-1"></i>
                        显示前 100 条记录，共 ${words.length} 条。使用搜索功能查看更多。
                    </div>
                ` : ''}
            </div>
        `;
    },
    
    // 筛选单词
    filterMaterialWords() {
        const search = document.getElementById('materialWordSearch').value.toLowerCase();
        const textbook = document.getElementById('materialWordTextbook').value;
        const level = document.getElementById('materialWordLevel').value;
        const unit = document.getElementById('materialWordUnit').value;
        
        const data = DataManager.getData();
        let filtered = data.words;
        
        if (search) {
            filtered = filtered.filter(w => 
                w.word.toLowerCase().includes(search) || 
                (w.chineseMeaning && w.chineseMeaning.includes(search))
            );
        }
        
        if (textbook) filtered = filtered.filter(w => w.textbook === textbook);
        if (level) filtered = filtered.filter(w => w.level === level);
        if (unit) filtered = filtered.filter(w => w.unit === unit);
        
        document.getElementById('materialWordsList').innerHTML = this.renderMaterialWordsList(filtered);
    },
    
    // 更新级别筛选器
    updateMaterialLevelFilter() {
        const textbook = document.getElementById('materialWordTextbook').value;
        const data = DataManager.getData();
        const levelFilter = document.getElementById('materialWordLevel');
        
        if (!textbook) {
            const allLevels = [...new Set(data.words.map(w => w.level))];
            const sortedLevels = Utils.sortLevels(allLevels);
            levelFilter.innerHTML = '<option value="">全部级别</option>' + 
                sortedLevels.map(l => `<option value="${l}">${Utils.formatLevel(l)}</option>`).join('');
        } else {
            const levels = [...new Set(data.words.filter(w => w.textbook === textbook).map(w => w.level))];
            const sortedLevels = Utils.sortLevels(levels);
            levelFilter.innerHTML = '<option value="">全部级别</option>' + 
                sortedLevels.map(l => `<option value="${l}">${Utils.formatLevel(l)}</option>`).join('');
        }
        
        levelFilter.value = '';
        this.updateMaterialUnitFilter();
    },
    
    // 更新单元筛选器
    updateMaterialUnitFilter() {
        const textbook = document.getElementById('materialWordTextbook').value;
        const level = document.getElementById('materialWordLevel').value;
        const data = DataManager.getData();
        const unitFilter = document.getElementById('materialWordUnit');
        
        let filteredWords = data.words;
        if (textbook) filteredWords = filteredWords.filter(w => w.textbook === textbook);
        if (level) filteredWords = filteredWords.filter(w => w.level === level);
        
        const units = [...new Set(filteredWords.map(w => w.unit))];
        const sortedUnits = Utils.sortUnits(units);
        
        unitFilter.innerHTML = '<option value="">全部单元</option>' + 
            sortedUnits.map(u => `<option value="${u}">${Utils.formatUnit(u)}</option>`).join('');
        unitFilter.value = '';
    },
    
    // 渲染语法点视图（只读）
    renderGrammarPointsView() {
        const grammarLibrary = window.GrammarLibrary;
        
        if (!grammarLibrary) {
            return `
                <div class="bg-white rounded-xl shadow-sm p-6">
                    <div class="text-center py-12">
                        <i class="fas fa-exclamation-triangle text-yellow-500 text-5xl mb-4"></i>
                        <p class="text-gray-600">语法库未加载</p>
                        <button onclick="location.reload()" class="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                            刷新页面
                        </button>
                    </div>
                </div>
            `;
        }
        
        const allGrammarPoints = grammarLibrary.getAllGrammarPoints();
        
        // 按分类分组
        const categories = [...new Set(allGrammarPoints.map(g => g.category))];
        const groupedGrammar = {};
        categories.forEach(cat => {
            groupedGrammar[cat] = allGrammarPoints.filter(g => g.category === cat);
        });
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <!-- 统计概览 -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div class="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600 mb-1">总语法点</p>
                                <h4 class="text-2xl font-bold text-gray-800">${allGrammarPoints.length}</h4>
                            </div>
                            <i class="fas fa-graduation-cap text-purple-500 text-3xl opacity-20"></i>
                        </div>
                    </div>
                    
                    <div class="bg-pink-50 rounded-lg p-4 border-l-4 border-pink-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600 mb-1">分类数</p>
                                <h4 class="text-2xl font-bold text-gray-800">${categories.length}</h4>
                            </div>
                            <i class="fas fa-folder text-pink-500 text-3xl opacity-20"></i>
                        </div>
                    </div>
                    
                    <div class="bg-indigo-50 rounded-lg p-4 border-l-4 border-indigo-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600 mb-1">难度级别</p>
                                <h4 class="text-2xl font-bold text-gray-800">3</h4>
                            </div>
                            <i class="fas fa-signal text-indigo-500 text-3xl opacity-20"></i>
                        </div>
                    </div>
                </div>
                
                <!-- 语法点列表 -->
                <div>
                    <h3 class="text-lg font-bold text-gray-800 mb-4">
                        <i class="fas fa-list text-purple-500 mr-2"></i>语法点列表（按分类）
                    </h3>
                    <div class="space-y-6">
                        ${categories.map(category => `
                            <div class="border rounded-lg p-4 bg-gray-50">
                                <h4 class="text-md font-bold text-gray-800 mb-3 flex items-center">
                                    <i class="fas fa-folder-open text-purple-500 mr-2"></i>
                                    ${category}
                                    <span class="ml-2 px-2 py-0.5 bg-purple-100 text-purple-700 rounded text-xs">
                                        ${groupedGrammar[category].length} 个
                                    </span>
                                </h4>
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    ${groupedGrammar[category].map(grammar => `
                                        <div class="bg-white rounded-lg p-3 border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                             onclick="Teacher.showGrammarDetail('${grammar.id}')">
                                            <div class="flex items-center justify-between mb-2">
                                                <h5 class="font-medium text-gray-800">${grammar.name || grammar.title}</h5>
                                                <span class="px-2 py-0.5 ${
                                                    grammar.level === 'Elementary' ? 'bg-green-100 text-green-700' :
                                                    grammar.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                                                    'bg-red-100 text-red-700'
                                                } rounded text-xs">
                                                    ${grammar.level === 'Elementary' ? '初级' : grammar.level === 'Intermediate' ? '中级' : '高级'}
                                                </span>
                                            </div>
                                            <p class="text-sm text-gray-600 line-clamp-2">${grammar.description || '暂无描述'}</p>
                                            <div class="mt-2 text-xs text-blue-600 hover:text-blue-800">
                                                <i class="fas fa-eye mr-1"></i>点击查看详情
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    },
    
    // 显示语法点详情
    showGrammarDetail(grammarId) {
        const grammarLibrary = window.GrammarLibrary;
        const grammar = grammarLibrary.getGrammarPointById(grammarId);
        
        if (!grammar) {
            alert('未找到该语法点');
            return;
        }
        
        const content = window.GrammarPointsContent ? window.GrammarPointsContent[grammarId] : null;
        
        const modalHTML = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 fade-in" onclick="Teacher.closeModal()">
                <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden" onclick="event.stopPropagation()">
                    <!-- Header -->
                    <div class="bg-gradient-to-r from-purple-500 to-pink-600 p-6 text-white">
                        <div class="flex items-center justify-between">
                            <div>
                                <h3 class="text-2xl font-bold mb-2">${grammar.name || grammar.title}</h3>
                                <p class="text-purple-100">${grammar.category}</p>
                            </div>
                            <button onclick="Teacher.closeModal()" class="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-all">
                                <i class="fas fa-times text-2xl"></i>
                            </button>
                        </div>
                    </div>
                    
                    <!-- Content -->
                    <div class="p-6 overflow-y-auto" style="max-height: calc(90vh - 140px);">
                        ${content ? `
                            <!-- 语法描述 -->
                            <div class="mb-6">
                                <h4 class="font-bold text-gray-800 mb-2 flex items-center">
                                    <i class="fas fa-info-circle text-blue-500 mr-2"></i>概述
                                </h4>
                                <p class="text-gray-700 leading-relaxed">${content.overview || content.description || grammar.description}</p>
                            </div>
                            
                            <!-- 语法规则 -->
                            ${content.rules && content.rules.length > 0 ? `
                                <div class="mb-6">
                                    <h4 class="font-bold text-gray-800 mb-2 flex items-center">
                                        <i class="fas fa-list-ol text-green-500 mr-2"></i>语法规则
                                    </h4>
                                    <div class="space-y-4">
                                        ${content.rules.map(rule => `
                                            <div class="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
                                                <h5 class="font-semibold text-gray-800 mb-2">${rule.title}</h5>
                                                <ul class="space-y-1 text-gray-700">
                                                    ${(rule.content || []).map(item => `
                                                        <li class="ml-4">• ${item}</li>
                                                    `).join('')}
                                                </ul>
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}
                            
                            <!-- 用法说明 -->
                            ${content.usage ? `
                                <div class="mb-6">
                                    <h4 class="font-bold text-gray-800 mb-2 flex items-center">
                                        <i class="fas fa-book text-green-500 mr-2"></i>用法说明
                                    </h4>
                                    <div class="bg-gray-50 rounded-lg p-4 text-gray-700">
                                        ${content.usage}
                                    </div>
                                </div>
                            ` : ''}
                            
                            <!-- 例句 -->
                            ${content.examples && content.examples.length > 0 ? `
                                <div class="mb-6">
                                    <h4 class="font-bold text-gray-800 mb-2 flex items-center">
                                        <i class="fas fa-quote-left text-purple-500 mr-2"></i>例句
                                    </h4>
                                    <div class="space-y-4">
                                        ${content.examples.map(exGroup => `
                                            <div>
                                                ${exGroup.situation ? `
                                                    <h5 class="text-sm font-semibold text-gray-700 mb-2">
                                                        <i class="fas fa-tag text-purple-500 mr-1"></i>${exGroup.situation}
                                                    </h5>
                                                ` : ''}
                                                <div class="space-y-2">
                                                    ${(exGroup.sentences || [exGroup]).map(sent => `
                                                        <div class="bg-purple-50 rounded-lg p-3 border-l-4 border-purple-500">
                                                            <p class="text-gray-800 font-medium">${sent.en || sent.sentence || ''}</p>
                                                            <p class="text-gray-600 text-sm mt-1">${sent.zh || sent.translation || ''}</p>
                                                        </div>
                                                    `).join('')}
                                                </div>
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}
                            
                            <!-- 常见错误 -->
                            ${content.commonMistakes && content.commonMistakes.length > 0 ? `
                                <div class="mb-6">
                                    <h4 class="font-bold text-gray-800 mb-2 flex items-center">
                                        <i class="fas fa-times-circle text-red-500 mr-2"></i>常见错误
                                    </h4>
                                    <div class="space-y-3">
                                        ${content.commonMistakes.map(mistake => `
                                            <div class="bg-red-50 rounded-lg p-3 border-l-4 border-red-500">
                                                <p class="text-red-700 font-medium mb-1">
                                                    <i class="fas fa-times mr-1"></i>错误：${mistake.wrong}
                                                </p>
                                                <p class="text-green-700 font-medium mb-1">
                                                    <i class="fas fa-check mr-1"></i>正确：${mistake.correct}
                                                </p>
                                                <p class="text-gray-600 text-sm">
                                                    <i class="fas fa-lightbulb mr-1"></i>${mistake.explanation}
                                                </p>
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}
                            
                            <!-- 学习提示 -->
                            ${content.tips && content.tips.length > 0 ? `
                                <div class="mb-6">
                                    <h4 class="font-bold text-gray-800 mb-2 flex items-center">
                                        <i class="fas fa-lightbulb text-yellow-500 mr-2"></i>学习提示
                                    </h4>
                                    <ul class="space-y-2">
                                        ${content.tips.map(tip => `
                                            <li class="flex items-start">
                                                <span class="text-yellow-500 mr-2">💡</span>
                                                <span class="text-gray-700">${tip.replace('💡 ', '')}</span>
                                            </li>
                                        `).join('')}
                                    </ul>
                                </div>
                            ` : ''}
                            
                            <!-- 时间标志词 -->
                            ${content.timeMarkers && content.timeMarkers.length > 0 ? `
                                <div class="mb-6">
                                    <h4 class="font-bold text-gray-800 mb-2 flex items-center">
                                        <i class="fas fa-clock text-blue-500 mr-2"></i>时间标志词
                                    </h4>
                                    <div class="flex flex-wrap gap-2">
                                        ${content.timeMarkers.map(marker => `
                                            <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm border border-blue-200">
                                                ${marker}
                                            </span>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}
                        ` : `
                            <div class="text-center py-8">
                                <i class="fas fa-file-alt text-gray-300 text-5xl mb-4"></i>
                                <p class="text-gray-500">详细内容暂未添加</p>
                            </div>
                        `}
                    </div>
                    
                    <!-- Footer -->
                    <div class="border-t px-6 py-4 bg-gray-50 flex items-center justify-between">
                        <div class="text-sm text-gray-600">
                            <span class="px-2 py-1 ${
                                grammar.level === 'Elementary' ? 'bg-green-100 text-green-700' :
                                grammar.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-red-100 text-red-700'
                            } rounded">
                                级别: ${grammar.level === 'Elementary' ? '初级' : grammar.level === 'Intermediate' ? '中级' : '高级'}
                            </span>
                            <span class="ml-2 px-2 py-1 bg-gray-200 text-gray-700 rounded">
                                ${grammar.textbook}
                            </span>
                        </div>
                        <button onclick="Teacher.closeModal()" class="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-all">
                            关闭
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }
};

// ✅ v5.0.1: 暴露到 window 对象，解决模块作用域问题
window.Teacher = Teacher;
