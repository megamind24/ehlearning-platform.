// 管理员端模块 - Admin Module
// Version: v6.7 - 单词质量智能检测与优化

const Admin = {
    currentPage: 'dashboard',
    currentContentTab: 'words',  // 内容管理默认显示单词管理
    
    // 渲染管理员端主界面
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
                        <div id="adminContent" class="fade-in">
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
            { id: 'dashboard', icon: 'fa-tachometer-alt', label: '系统概览' },
            { id: 'user-manage', icon: 'fa-users-cog', label: '用户管理' },
            { id: 'permission', icon: 'fa-shield-alt', label: '权限管理' },
            { id: 'content-manage', icon: 'fa-folder-open', label: '内容管理', badge: 'NEW' },
            { id: 'cloud-sync', icon: 'fa-cloud', label: '云同步', badge: 'v8.0' },
            { id: 'data-storage', icon: 'fa-database', label: '数据存储' },
            { id: 'backup', icon: 'fa-cloud-download-alt', label: '备份恢复' },
            { id: 'system-config', icon: 'fa-cogs', label: '系统配置' },
            { id: 'logs', icon: 'fa-file-alt', label: '系统日志' }
        ];
        
        return `
            <div class="w-64 bg-gradient-to-b from-gray-900 to-gray-800 shadow-2xl text-white">
                <div class="p-6 border-b border-gray-700">
                    <div class="flex items-center space-x-3">
                        <div class="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                            <i class="fas fa-user-shield text-white text-xl"></i>
                        </div>
                        <div>
                            <h2 class="font-bold text-white">系统管理</h2>
                            <p class="text-xs text-gray-400">Admin Portal</p>
                        </div>
                    </div>
                </div>
                
                <nav class="p-4">
                    ${menuItems.map(item => `
                        <button
                            onclick="Admin.navigateTo('${item.id}')"
                            class="w-full flex items-center justify-between px-4 py-3 mb-2 rounded-lg transition-all ${
                                this.currentPage === item.id 
                                    ? 'bg-gradient-to-r from-red-500 to-orange-600 shadow-lg transform scale-105' 
                                    : 'hover:bg-gray-700'
                            }"
                        >
                            <div class="flex items-center space-x-3">
                                <i class="fas ${item.icon} w-5"></i>
                                <span class="font-medium">${item.label}</span>
                            </div>
                            ${item.badge ? `<span class="px-2 py-0.5 bg-yellow-500 text-gray-900 text-xs rounded-full font-bold">${item.badge}</span>` : ''}
                        </button>
                    `).join('')}
                </nav>
                
                <div class="absolute bottom-0 w-64 p-4 border-t border-gray-700 bg-gray-900">
                    <div class="text-xs text-gray-400 text-center">
                        <i class="fas fa-shield-alt mr-1"></i>
                        管理员权限已激活
                    </div>
                </div>
            </div>
        `;
    },
    
    // 渲染顶部导航栏
    renderNavbar() {
        const user = Auth.getCurrentUser();
        const data = DataManager.getData();
        
        return `
            <div class="bg-white shadow-sm px-6 py-4 flex items-center justify-between border-b-2 border-red-500">
                <div>
                    <h1 class="text-2xl font-bold text-gray-800">
                        <i class="fas fa-crown text-yellow-500 mr-2"></i>
                        ${this.getPageTitle()}
                    </h1>
                    <p class="text-sm text-gray-500 mt-1">
                        ${this.getPageSubtitle()}
                    </p>
                </div>
                
                <div class="flex items-center space-x-4">
                    <!-- 系统状态指示器 -->
                    <div class="flex items-center space-x-2 px-4 py-2 bg-green-50 rounded-lg border border-green-200">
                        <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span class="text-sm text-green-700 font-medium">系统运行正常</span>
                    </div>
                    
                    <!-- 用户信息 -->
                    <div class="flex items-center space-x-3 px-4 py-2 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg border border-red-200">
                        <div class="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-user-shield text-white"></i>
                        </div>
                        <div>
                            <p class="text-sm font-bold text-gray-800">${user.username}</p>
                            <p class="text-xs text-red-600 font-medium">超级管理员</p>
                        </div>
                    </div>
                    
                    <!-- 退出按钮 -->
                    <button 
                        onclick="Auth.logout(); App.render();"
                        class="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-all"
                    >
                        <i class="fas fa-sign-out-alt mr-2"></i>退出
                    </button>
                </div>
            </div>
        `;
    },
    
    // 渲染页面内容
    renderContent() {
        switch(this.currentPage) {
            case 'dashboard':
                return this.renderDashboard();
            case 'user-manage':
                return this.renderUserManage();
            case 'permission':
                return this.renderPermissionManage();
            case 'content-manage':
                return this.renderContentManage();
            case 'cloud-sync':
                return this.renderCloudSync();
            case 'data-storage':
                return this.renderDataStorage();
            case 'backup':
                return this.renderBackup();
            case 'system-config':
                return this.renderSystemConfig();
            case 'logs':
                return this.renderLogs();
            default:
                return this.renderDashboard();
        }
    },
    
    // 渲染系统概览
    renderDashboard() {
        const data = DataManager.getData();
        const students = data.users.filter(u => u.role === 'student');
        const teachers = data.users.filter(u => u.role === 'teacher');
        const admins = data.users.filter(u => u.role === 'admin');
        
        // 会员统计
        const premiumUsers = students.filter(s => s.membership === 'premium').length;
        const trialUsers = students.filter(s => !s.membership || s.membership === 'trial').length;
        
        // 学习数据统计
        const totalWords = data.words.length;
        const totalSubmissions = data.submissions.length;
        
        // 存储空间统计（估算）
        const dataSize = JSON.stringify(data).length;
        const dataSizeMB = (dataSize / 1024 / 1024).toFixed(2);
        
        return `
            <div class="space-y-6">
                <!-- 欢迎信息 -->
                <div class="bg-gradient-to-r from-red-500 to-orange-600 rounded-2xl p-8 text-white shadow-xl">
                    <div class="flex items-center justify-between">
                        <div>
                            <h2 class="text-3xl font-bold mb-2">欢迎回来，管理员！</h2>
                            <p class="text-red-100">E.H英语学习平台 v6.2 - 系统管理控制台</p>
                        </div>
                        <div class="text-right">
                            <div class="text-sm text-red-100">当前时间</div>
                            <div class="text-xl font-bold">${new Date().toLocaleString('zh-CN')}</div>
                        </div>
                    </div>
                </div>
                
                <!-- 核心统计卡片 -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <!-- 总用户数 -->
                    <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-blue-500 hover:shadow-xl transition-all">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600 mb-1">总用户数</p>
                                <h3 class="text-3xl font-bold text-gray-800">${data.users.length}</h3>
                                <p class="text-xs text-gray-500 mt-2">
                                    学生 ${students.length} • 教师 ${teachers.length} • 管理员 ${admins.length}
                                </p>
                            </div>
                            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                                <i class="fas fa-users text-blue-500 text-2xl"></i>
                            </div>
                        </div>
                    </div>
                    
                    <!-- 会员统计 -->
                    <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-yellow-500 hover:shadow-xl transition-all">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600 mb-1">会员统计</p>
                                <h3 class="text-3xl font-bold text-gray-800">${premiumUsers}</h3>
                                <p class="text-xs text-gray-500 mt-2">
                                    完整版 ${premiumUsers} • 体验版 ${trialUsers}
                                </p>
                            </div>
                            <div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center">
                                <i class="fas fa-crown text-yellow-500 text-2xl"></i>
                            </div>
                        </div>
                    </div>
                    
                    <!-- 学习数据 -->
                    <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-green-500 hover:shadow-xl transition-all">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600 mb-1">学习数据</p>
                                <h3 class="text-3xl font-bold text-gray-800">${totalWords}</h3>
                                <p class="text-xs text-gray-500 mt-2">
                                    单词 ${totalWords} • 提交 ${totalSubmissions}
                                </p>
                            </div>
                            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                                <i class="fas fa-book text-green-500 text-2xl"></i>
                            </div>
                        </div>
                    </div>
                    
                    <!-- 存储空间 -->
                    <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-purple-500 hover:shadow-xl transition-all">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600 mb-1">存储空间</p>
                                <h3 class="text-3xl font-bold text-gray-800">${dataSizeMB} MB</h3>
                                <p class="text-xs text-gray-500 mt-2">
                                    LocalStorage 使用量
                                </p>
                            </div>
                            <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                                <i class="fas fa-database text-purple-500 text-2xl"></i>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- 快速操作 -->
                <div class="bg-white rounded-xl p-6 shadow-lg">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">
                        <i class="fas fa-bolt text-yellow-500 mr-2"></i>快速操作
                    </h3>
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <button 
                            onclick="Admin.navigateTo('user-manage')"
                            class="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-all text-center group"
                        >
                            <i class="fas fa-user-plus text-3xl text-blue-500 mb-2 group-hover:scale-110 transition-transform"></i>
                            <p class="text-sm font-medium text-gray-700">添加用户</p>
                        </button>
                        
                        <button 
                            onclick="Admin.navigateTo('permission')"
                            class="p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-all text-center group"
                        >
                            <i class="fas fa-key text-3xl text-yellow-500 mb-2 group-hover:scale-110 transition-transform"></i>
                            <p class="text-sm font-medium text-gray-700">权限管理</p>
                        </button>
                        
                        <button 
                            onclick="Admin.navigateTo('data-storage')"
                            class="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-all text-center group"
                        >
                            <i class="fas fa-database text-3xl text-purple-500 mb-2 group-hover:scale-110 transition-transform"></i>
                            <p class="text-sm font-medium text-gray-700">数据存储</p>
                        </button>
                        
                        <button 
                            onclick="Admin.navigateTo('backup')"
                            class="p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-all text-center group"
                        >
                            <i class="fas fa-cloud-download-alt text-3xl text-green-500 mb-2 group-hover:scale-110 transition-transform"></i>
                            <p class="text-sm font-medium text-gray-700">备份数据</p>
                        </button>
                    </div>
                </div>
                
                <!-- 系统状态 -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <!-- 最近活动 -->
                    <div class="bg-white rounded-xl p-6 shadow-lg">
                        <h3 class="text-xl font-bold text-gray-800 mb-4">
                            <i class="fas fa-clock text-blue-500 mr-2"></i>最近活动
                        </h3>
                        <div class="space-y-3">
                            ${this.getRecentActivities().map(activity => `
                                <div class="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                                    <i class="fas ${activity.icon} text-${activity.color}-500 mt-1"></i>
                                    <div class="flex-1">
                                        <p class="text-sm font-medium text-gray-800">${activity.title}</p>
                                        <p class="text-xs text-gray-500">${activity.time}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <!-- 系统信息 -->
                    <div class="bg-white rounded-xl p-6 shadow-lg">
                        <h3 class="text-xl font-bold text-gray-800 mb-4">
                            <i class="fas fa-info-circle text-purple-500 mr-2"></i>系统信息
                        </h3>
                        <div class="space-y-3">
                            <div class="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <span class="text-sm text-gray-600">系统版本</span>
                                <span class="text-sm font-bold text-gray-800">v6.2</span>
                            </div>
                            <div class="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <span class="text-sm text-gray-600">数据库类型</span>
                                <span class="text-sm font-bold text-gray-800">LocalStorage</span>
                            </div>
                            <div class="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <span class="text-sm text-gray-600">运行状态</span>
                                <span class="text-sm font-bold text-green-600">
                                    <i class="fas fa-circle text-green-500 mr-1"></i>正常
                                </span>
                            </div>
                            <div class="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <span class="text-sm text-gray-600">上次备份</span>
                                <span class="text-sm font-bold text-gray-800">未备份</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    // 渲染用户管理
    renderUserManage() {
        const data = DataManager.getData();
        const students = data.users.filter(u => u.role === 'student');
        const teachers = data.users.filter(u => u.role === 'teacher');
        const admins = data.users.filter(u => u.role === 'admin');
        
        return `
            <div class="space-y-6">
                <!-- 统计概览 -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-blue-600 font-medium">学生账号</p>
                                <h3 class="text-4xl font-bold text-blue-700 mt-2">${students.length}</h3>
                            </div>
                            <i class="fas fa-user-graduate text-5xl text-blue-300"></i>
                        </div>
                    </div>
                    
                    <div class="bg-green-50 rounded-xl p-6 border-2 border-green-200">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-green-600 font-medium">教师账号</p>
                                <h3 class="text-4xl font-bold text-green-700 mt-2">${teachers.length}</h3>
                            </div>
                            <i class="fas fa-chalkboard-teacher text-5xl text-green-300"></i>
                        </div>
                    </div>
                    
                    <div class="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-red-600 font-medium">管理员账号</p>
                                <h3 class="text-4xl font-bold text-red-700 mt-2">${admins.length}</h3>
                            </div>
                            <i class="fas fa-user-shield text-5xl text-red-300"></i>
                        </div>
                    </div>
                </div>
                
                <!-- 用户列表 -->
                <div class="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div class="p-6 bg-gradient-to-r from-gray-50 to-white border-b">
                        <div class="flex items-center justify-between">
                            <h3 class="text-xl font-bold text-gray-800">
                                <i class="fas fa-users mr-2"></i>用户列表
                            </h3>
                            <button 
                                onclick="Admin.showAddUserDialog()"
                                class="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
                            >
                                <i class="fas fa-plus mr-2"></i>添加用户
                            </button>
                        </div>
                    </div>
                    
                    <div class="overflow-x-auto">
                        <table class="w-full">
                            <thead class="bg-gray-100 border-b-2 border-gray-200">
                                <tr>
                                    <th class="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">ID</th>
                                    <th class="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">用户名</th>
                                    <th class="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">角色</th>
                                    <th class="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">会员</th>
                                    <th class="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">状态</th>
                                    <th class="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">操作</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-200">
                                ${data.users.map(user => `
                                    <tr class="hover:bg-gray-50 transition-colors">
                                        <td class="px-6 py-4 text-sm text-gray-600">${user.id.substring(0, 8)}...</td>
                                        <td class="px-6 py-4">
                                            <div class="flex items-center space-x-3">
                                                <div class="w-10 h-10 bg-gradient-to-br ${this.getRoleColor(user.role)} rounded-full flex items-center justify-center">
                                                    <i class="fas ${this.getRoleIcon(user.role)} text-white"></i>
                                                </div>
                                                <div>
                                                    <p class="font-medium text-gray-800">${user.username}</p>
                                                    <p class="text-xs text-gray-500">${user.name || '未设置姓名'}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td class="px-6 py-4">
                                            <span class="px-3 py-1 rounded-full text-xs font-bold ${this.getRoleBadgeClass(user.role)}">
                                                ${this.getRoleLabel(user.role)}
                                            </span>
                                        </td>
                                        <td class="px-6 py-4">
                                            ${user.role === 'student' ? `
                                                <span class="px-3 py-1 rounded-full text-xs font-bold ${
                                                    user.membership === 'premium' 
                                                        ? 'bg-yellow-100 text-yellow-700' 
                                                        : 'bg-gray-100 text-gray-700'
                                                }">
                                                    <i class="fas ${user.membership === 'premium' ? 'fa-crown' : 'fa-star'} mr-1"></i>
                                                    ${user.membership === 'premium' ? '完整版' : '体验版'}
                                                </span>
                                            ` : '<span class="text-gray-400 text-sm">-</span>'}
                                        </td>
                                        <td class="px-6 py-4">
                                            <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                                                <i class="fas fa-circle text-green-500 mr-1"></i>活跃
                                            </span>
                                        </td>
                                        <td class="px-6 py-4">
                                            <div class="flex items-center space-x-2">
                                                <button 
                                                    onclick="Admin.editUser('${user.id}')"
                                                    class="px-3 py-1 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-all text-sm"
                                                >
                                                    <i class="fas fa-edit"></i>
                                                </button>
                                                ${user.role !== 'admin' ? `
                                                    <button 
                                                        onclick="Admin.deleteUser('${user.id}')"
                                                        class="px-3 py-1 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-all text-sm"
                                                    >
                                                        <i class="fas fa-trash"></i>
                                                    </button>
                                                ` : ''}
                                            </div>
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
    
    // 渲染权限管理
    renderPermissionManage() {
        const data = DataManager.getData();
        const students = data.users.filter(u => u.role === 'student');
        
        // 统计会员数据
        const premiumCount = students.filter(s => s.membership === 'premium').length;
        const trialCount = students.filter(s => !s.membership || s.membership === 'trial').length;
        
        return `
            <div class="space-y-6">
                <div class="bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl p-8 text-white shadow-xl">
                    <h2 class="text-2xl font-bold mb-2">
                        <i class="fas fa-shield-alt mr-2"></i>权限管理中心
                    </h2>
                    <p class="text-yellow-100">管理学生会员权限 - 单独操作或批量管理</p>
                </div>
                
                <!-- 会员统计 -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-blue-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600 mb-1">学生总数</p>
                                <h3 class="text-3xl font-bold text-gray-800">${students.length}</h3>
                            </div>
                            <i class="fas fa-users text-blue-500 text-4xl opacity-20"></i>
                        </div>
                    </div>
                    
                    <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-yellow-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600 mb-1">完整版会员</p>
                                <h3 class="text-3xl font-bold text-yellow-600">${premiumCount}</h3>
                            </div>
                            <i class="fas fa-crown text-yellow-500 text-4xl opacity-20"></i>
                        </div>
                    </div>
                    
                    <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-gray-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600 mb-1">体验版用户</p>
                                <h3 class="text-3xl font-bold text-gray-600">${trialCount}</h3>
                            </div>
                            <i class="fas fa-star text-gray-500 text-4xl opacity-20"></i>
                        </div>
                    </div>
                </div>
                
                <!-- 学生会员管理列表 -->
                <div class="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div class="p-6 bg-gradient-to-r from-gray-50 to-white border-b">
                        <div class="flex items-center justify-between">
                            <div>
                                <h3 class="text-xl font-bold text-gray-800">
                                    <i class="fas fa-list mr-2"></i>学生会员管理
                                </h3>
                                <p class="text-sm text-gray-500 mt-1">单独调整每个学生的会员权限</p>
                            </div>
                            <!-- 搜索框 -->
                            <div class="relative">
                                <input 
                                    type="text" 
                                    id="permissionSearchInput"
                                    placeholder="搜索学生..." 
                                    class="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                                    oninput="Admin.filterPermissionList(this.value)"
                                >
                                <i class="fas fa-search absolute left-3 top-3 text-gray-400"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div class="overflow-x-auto">
                        <table class="w-full">
                            <thead class="bg-gray-100 border-b-2 border-gray-200">
                                <tr>
                                    <th class="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">学生</th>
                                    <th class="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">当前会员</th>
                                    <th class="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">权限详情</th>
                                    <th class="px-6 py-4 text-center text-xs font-bold text-gray-600 uppercase">操作</th>
                                </tr>
                            </thead>
                            <tbody id="permissionTableBody" class="divide-y divide-gray-200">
                                ${students.map(student => {
                                    const isPremium = student.membership === 'premium';
                                    return `
                                        <tr class="hover:bg-gray-50 transition-colors permission-row" data-username="${student.username.toLowerCase()}" data-name="${(student.name || '').toLowerCase()}">
                                            <td class="px-6 py-4">
                                                <div class="flex items-center space-x-3">
                                                    <div class="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                                                        <i class="fas fa-user-graduate text-white"></i>
                                                    </div>
                                                    <div>
                                                        <p class="font-medium text-gray-800">${student.username}</p>
                                                        <p class="text-xs text-gray-500">${student.name || '未设置姓名'}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td class="px-6 py-4">
                                                <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${
                                                    isPremium 
                                                        ? 'bg-yellow-100 text-yellow-700' 
                                                        : 'bg-gray-100 text-gray-700'
                                                }">
                                                    <i class="fas ${isPremium ? 'fa-crown' : 'fa-star'} mr-2"></i>
                                                    ${isPremium ? '完整版' : '体验版'}
                                                </span>
                                            </td>
                                            <td class="px-6 py-4">
                                                <div class="text-xs text-gray-600 space-y-1">
                                                    ${isPremium ? `
                                                        <div><i class="fas fa-check text-green-500 mr-1"></i>全部单词单元</div>
                                                        <div><i class="fas fa-check text-green-500 mr-1"></i>全部语法点</div>
                                                        <div><i class="fas fa-check text-green-500 mr-1"></i>全部练习题</div>
                                                    ` : `
                                                        <div><i class="fas fa-lock text-gray-400 mr-1"></i>每教材1个单元</div>
                                                        <div><i class="fas fa-lock text-gray-400 mr-1"></i>前3个语法点</div>
                                                        <div><i class="fas fa-lock text-gray-400 mr-1"></i>前3个练习</div>
                                                    `}
                                                </div>
                                            </td>
                                            <td class="px-6 py-4">
                                                <div class="flex items-center justify-center space-x-2">
                                                    ${isPremium ? `
                                                        <button 
                                                            onclick="Admin.downgradeToTrial('${student.id}')"
                                                            class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all text-sm font-medium"
                                                            title="降级为体验版"
                                                        >
                                                            <i class="fas fa-arrow-down mr-1"></i>降级
                                                        </button>
                                                    ` : `
                                                        <button 
                                                            onclick="Admin.upgradeToPremium('${student.id}')"
                                                            class="px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium"
                                                            title="升级为完整版"
                                                        >
                                                            <i class="fas fa-crown mr-1"></i>升级
                                                        </button>
                                                    `}
                                                    
                                                    <button 
                                                        onclick="Admin.toggleMembership('${student.id}')"
                                                        class="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-all text-sm font-medium"
                                                        title="快速切换"
                                                    >
                                                        <i class="fas fa-exchange-alt"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>
                    
                    ${students.length === 0 ? `
                        <div class="text-center py-12">
                            <i class="fas fa-user-slash text-gray-300 text-6xl mb-4"></i>
                            <p class="text-gray-500">暂无学生账号</p>
                        </div>
                    ` : ''}
                </div>
                
                <!-- 会员权限说明 -->
                <div class="bg-white rounded-xl p-6 shadow-lg">
                    <h3 class="text-xl font-bold text-gray-800 mb-6">
                        <i class="fas fa-info-circle text-blue-500 mr-2"></i>会员权限说明
                    </h3>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <!-- 体验版权限 -->
                        <div class="border-2 border-gray-200 rounded-xl p-6 hover:border-gray-400 transition-all">
                            <div class="flex items-center justify-between mb-4">
                                <h4 class="text-lg font-bold text-gray-800">
                                    <i class="fas fa-star text-gray-500 mr-2"></i>体验版
                                </h4>
                                <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">
                                    TRIAL
                                </span>
                            </div>
                            <div class="space-y-3">
                                <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <span class="text-sm text-gray-600">单词单元</span>
                                    <span class="text-sm font-bold text-gray-800">每个教材1个Unit</span>
                                </div>
                                <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <span class="text-sm text-gray-600">语法点</span>
                                    <span class="text-sm font-bold text-gray-800">前3个语法点</span>
                                </div>
                                <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <span class="text-sm text-gray-600">语法练习</span>
                                    <span class="text-sm font-bold text-gray-800">前3个语法点</span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- 完整版权限 -->
                        <div class="border-2 border-yellow-400 rounded-xl p-6 bg-gradient-to-br from-yellow-50 to-orange-50 hover:border-yellow-600 transition-all">
                            <div class="flex items-center justify-between mb-4">
                                <h4 class="text-lg font-bold text-gray-800">
                                    <i class="fas fa-crown text-yellow-500 mr-2"></i>完整版
                                </h4>
                                <span class="px-3 py-1 bg-yellow-500 text-white rounded-full text-xs font-bold">
                                    PREMIUM
                                </span>
                            </div>
                            <div class="space-y-3">
                                <div class="flex items-center justify-between p-3 bg-white rounded-lg">
                                    <span class="text-sm text-gray-600">单词单元</span>
                                    <span class="text-sm font-bold text-green-600">
                                        <i class="fas fa-check-circle mr-1"></i>全部开放
                                    </span>
                                </div>
                                <div class="flex items-center justify-between p-3 bg-white rounded-lg">
                                    <span class="text-sm text-gray-600">语法点</span>
                                    <span class="text-sm font-bold text-green-600">
                                        <i class="fas fa-check-circle mr-1"></i>全部开放
                                    </span>
                                </div>
                                <div class="flex items-center justify-between p-3 bg-white rounded-lg">
                                    <span class="text-sm text-gray-600">语法练习</span>
                                    <span class="text-sm font-bold text-green-600">
                                        <i class="fas fa-check-circle mr-1"></i>全部开放
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- 批量权限操作 -->
                <div class="bg-white rounded-xl p-6 shadow-lg">
                    <h3 class="text-xl font-bold text-gray-800 mb-6">
                        <i class="fas fa-magic text-purple-500 mr-2"></i>批量操作
                    </h3>
                    
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <button 
                            onclick="Admin.upgradeAllToTrial()"
                            class="p-4 bg-gray-50 hover:bg-gray-100 border-2 border-gray-200 rounded-xl transition-all text-center group"
                        >
                            <i class="fas fa-users text-3xl text-gray-500 mb-2 group-hover:scale-110 transition-transform"></i>
                            <p class="font-medium text-gray-700">全部设为体验版</p>
                            <p class="text-xs text-gray-500 mt-1">将所有学生设为体验版</p>
                        </button>
                        
                        <button 
                            onclick="Admin.upgradeAllToPremium()"
                            class="p-4 bg-yellow-50 hover:bg-yellow-100 border-2 border-yellow-200 rounded-xl transition-all text-center group"
                        >
                            <i class="fas fa-crown text-3xl text-yellow-500 mb-2 group-hover:scale-110 transition-transform"></i>
                            <p class="font-medium text-gray-700">全部升级完整版</p>
                            <p class="text-xs text-gray-500 mt-1">将所有学生升级为完整版</p>
                        </button>
                        
                        <button 
                            onclick="Admin.resetAllPermissions()"
                            class="p-4 bg-red-50 hover:bg-red-100 border-2 border-red-200 rounded-xl transition-all text-center group"
                        >
                            <i class="fas fa-redo text-3xl text-red-500 mb-2 group-hover:scale-110 transition-transform"></i>
                            <p class="font-medium text-gray-700">重置所有权限</p>
                            <p class="text-xs text-gray-500 mt-1">恢复默认权限配置</p>
                        </button>
                    </div>
                </div>
            </div>
        `;
    },
    
    // ✅ v6.3.2: 渲染内容管理（整合单词管理和语法练习管理）
    renderContentManage() {
        return `
            <div class="space-y-6">
                <div class="bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl p-8 text-white shadow-xl">
                    <h2 class="text-2xl font-bold mb-2">
                        <i class="fas fa-folder-open mr-2"></i>内容管理中心
                    </h2>
                    <p class="text-purple-100">管理单词库和语法练习题库</p>
                </div>
                
                <!-- Tab 切换 -->
                <div class="bg-white rounded-xl shadow-sm p-2 flex space-x-2">
                    <button 
                        onclick="Admin.switchContentTab('words')"
                        class="flex-1 py-3 px-6 rounded-lg font-medium transition-all content-tab ${this.currentContentTab === 'words' ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}"
                        data-tab="words"
                    >
                        <i class="fas fa-book mr-2"></i>单词管理
                    </button>
                    <button 
                        onclick="Admin.switchContentTab('grammar')"
                        class="flex-1 py-3 px-6 rounded-lg font-medium transition-all content-tab ${this.currentContentTab === 'grammar' ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white' : 'text-gray-600 hover:bg-gray-100'}"
                        data-tab="grammar"
                    >
                        <i class="fas fa-dumbbell mr-2"></i>语法练习管理
                    </button>
                </div>
                
                <!-- 内容区域 -->
                <div id="contentManageArea">
                    ${this.currentContentTab === 'grammar' ? this.renderGrammarManage() : this.renderWordManage()}
                </div>
            </div>
        `;
    },
    
    // 切换内容标签
    switchContentTab(tab) {
        this.currentContentTab = tab;
        const contentArea = document.getElementById('contentManageArea');
        if (tab === 'grammar') {
            contentArea.innerHTML = this.renderGrammarManage();
        } else {
            contentArea.innerHTML = this.renderWordManage();
        }
        
        // 更新标签样式
        const tabs = document.querySelectorAll('.content-tab');
        tabs.forEach(t => {
            if (t.dataset.tab === tab) {
                t.className = 'flex-1 py-3 px-6 rounded-lg font-medium transition-all content-tab ' + 
                              (tab === 'words' ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white' : 'bg-gradient-to-r from-purple-500 to-pink-600 text-white');
            } else {
                t.className = 'flex-1 py-3 px-6 rounded-lg font-medium transition-all content-tab text-gray-600 hover:bg-gray-100';
            }
        });
    },
    
    // 渲染单词管理
    renderWordManage() {
        const data = DataManager.getData();
        const words = data.words;
        
        return `
            <div class="bg-white rounded-xl shadow-lg p-6">
                <div class="flex items-center justify-between mb-6">
                    <h3 class="text-xl font-bold text-gray-800">
                        <i class="fas fa-book text-blue-500 mr-2"></i>单词库管理
                        <span class="text-sm font-normal text-gray-500 ml-2">(${words.length} 个单词)</span>
                    </h3>
                    <div class="flex space-x-3">
                        <button
                            onclick="Admin.startWordQualityCheck()"
                            class="px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
                        >
                            <i class="fas fa-magic mr-2"></i>智能检测
                        </button>
                        <a 
                            href="data_import.html"
                            target="_blank"
                            class="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
                        >
                            <i class="fas fa-upload mr-2"></i>批量导入
                        </a>
                        <a 
                            href="export_words_tool.html"
                            target="_blank"
                            class="px-4 py-2 border-2 border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50 transition-all"
                        >
                            <i class="fas fa-download mr-2"></i>导出数据
                        </a>
                    </div>
                </div>
                
                <!-- 统计卡片 -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div class="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600">总单词数</p>
                                <h4 class="text-2xl font-bold text-gray-800">${words.length}</h4>
                            </div>
                            <i class="fas fa-book text-blue-500 text-3xl opacity-20"></i>
                        </div>
                    </div>
                    
                    <div class="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600">教材数</p>
                                <h4 class="text-2xl font-bold text-gray-800">${[...new Set(words.map(w => w.textbook))].length}</h4>
                            </div>
                            <i class="fas fa-book-open text-green-500 text-3xl opacity-20"></i>
                        </div>
                    </div>
                    
                    <div class="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600">级别数</p>
                                <h4 class="text-2xl font-bold text-gray-800">${[...new Set(words.map(w => w.level))].length}</h4>
                            </div>
                            <i class="fas fa-layer-group text-yellow-500 text-3xl opacity-20"></i>
                        </div>
                    </div>
                    
                    <div class="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-gray-600">单元数</p>
                                <h4 class="text-2xl font-bold text-gray-800">${[...new Set(words.map(w => w.unit))].length}</h4>
                            </div>
                            <i class="fas fa-th text-purple-500 text-3xl opacity-20"></i>
                        </div>
                    </div>
                </div>
                
                <!-- 使用说明 -->
                <div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border-2 border-blue-200">
                    <h4 class="font-bold text-gray-800 mb-3">
                        <i class="fas fa-info-circle text-blue-500 mr-2"></i>单词管理说明
                    </h4>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                        <div>
                            <p class="font-medium text-blue-700 mb-2">📥 批量导入</p>
                            <ul class="space-y-1 ml-4">
                                <li>• 点击"批量导入"打开导入工具</li>
                                <li>• 支持 Excel、CSV 格式</li>
                                <li>• 自动去重和验证</li>
                            </ul>
                        </div>
                        <div>
                            <p class="font-medium text-blue-700 mb-2">📤 导出数据</p>
                            <ul class="space-y-1 ml-4">
                                <li>• 点击"导出数据"打开导出工具</li>
                                <li>• 可按教材、级别、单元筛选</li>
                                <li>• 导出为 JSON 或 CSV 格式</li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <!-- 快速访问 -->
                <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <a 
                        href="data_import.html"
                        target="_blank"
                        class="block p-6 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl hover:shadow-2xl transition-all group"
                    >
                        <div class="flex items-center justify-between">
                            <div>
                                <h5 class="text-lg font-bold mb-2">数据导入工具</h5>
                                <p class="text-sm text-blue-100">批量导入单词数据</p>
                            </div>
                            <i class="fas fa-arrow-right text-3xl opacity-50 group-hover:opacity-100 group-hover:translate-x-2 transition-all"></i>
                        </div>
                    </a>
                    
                    <a 
                        href="export_words_tool.html"
                        target="_blank"
                        class="block p-6 bg-gradient-to-br from-purple-500 to-pink-600 text-white rounded-xl hover:shadow-2xl transition-all group"
                    >
                        <div class="flex items-center justify-between">
                            <div>
                                <h5 class="text-lg font-bold mb-2">数据导出工具</h5>
                                <p class="text-sm text-purple-100">导出和备份单词数据</p>
                            </div>
                            <i class="fas fa-arrow-right text-3xl opacity-50 group-hover:opacity-100 group-hover:translate-x-2 transition-all"></i>
                        </div>
                    </a>
                </div>
            </div>
        `;
    },
    
    // 渲染语法练习管理
    renderGrammarManage() {
        if (window.TeacherGrammarExercise && typeof TeacherGrammarExercise.renderTeacherExerciseHome === 'function') {
            try {
                return `
                    <div class="bg-white rounded-xl shadow-lg p-6">
                        ${TeacherGrammarExercise.renderTeacherExerciseHome()}
                    </div>
                `;
            } catch (error) {
                return `
                    <div class="bg-white rounded-xl shadow-lg p-6">
                        <div class="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                            <i class="fas fa-exclamation-triangle text-red-500 text-3xl mb-4"></i>
                            <p class="text-gray-700 mb-2">语法练习模块加载失败</p>
                            <p class="text-sm text-gray-600">${error.message}</p>
                            <button onclick="location.reload()" class="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                                刷新页面
                            </button>
                        </div>
                    </div>
                `;
            }
        }
        
        return `
            <div class="bg-white rounded-xl shadow-lg p-6">
                <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
                    <i class="fas fa-dumbbell text-yellow-500 text-4xl mb-4"></i>
                    <h4 class="text-lg font-bold text-gray-800 mb-2">语法练习管理</h4>
                    <p class="text-gray-700 mb-4">TeacherGrammarExercise 模块加载中...</p>
                    <button onclick="location.reload()" class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                        刷新页面
                    </button>
                </div>
            </div>
        `;
    },
    
    // 渲染数据存储管理
    renderDataStorage() {
        const data = DataManager.getData();
        const dataSize = JSON.stringify(data).length;
        const dataSizeMB = (dataSize / 1024 / 1024).toFixed(2);
        const dataSizeKB = (dataSize / 1024).toFixed(2);
        
        // 计算各类数据占用
        const usersSize = JSON.stringify(data.users).length;
        const wordsSize = JSON.stringify(data.words).length;
        const submissionsSize = JSON.stringify(data.submissions).length;
        const recordsSize = JSON.stringify(data.learningRecords).length;
        
        // 获取语法练习数据（独立存储在 localStorage）
        let grammarExercisesSize = 0;
        let grammarExercisesCount = 0;
        try {
            const grammarExercises = localStorage.getItem('grammarExercises');
            if (grammarExercises) {
                grammarExercisesSize = grammarExercises.length;
                const exercisesData = JSON.parse(grammarExercises);
                grammarExercisesCount = Array.isArray(exercisesData) ? exercisesData.length : 0;
            }
        } catch (e) {
            console.warn('无法读取语法练习数据:', e);
        }
        
        const totalSize = usersSize + wordsSize + submissionsSize + recordsSize + grammarExercisesSize;
        
        return `
            <div class="space-y-6">
                <div class="bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl p-8 text-white shadow-xl">
                    <h2 class="text-2xl font-bold mb-2">
                        <i class="fas fa-database mr-2"></i>数据存储管理
                    </h2>
                    <p class="text-purple-100">监控和管理系统数据存储</p>
                </div>
                
                <!-- 存储概览 -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="bg-white rounded-xl p-6 shadow-lg">
                        <div class="flex items-center justify-between mb-4">
                            <h4 class="text-sm font-medium text-gray-600">总存储空间</h4>
                            <i class="fas fa-hdd text-purple-500 text-2xl"></i>
                        </div>
                        <p class="text-3xl font-bold text-gray-800">${dataSizeMB} MB</p>
                        <p class="text-xs text-gray-500 mt-2">${dataSizeKB} KB</p>
                    </div>
                    
                    <div class="bg-white rounded-xl p-6 shadow-lg">
                        <div class="flex items-center justify-between mb-4">
                            <h4 class="text-sm font-medium text-gray-600">数据项目</h4>
                            <i class="fas fa-cubes text-blue-500 text-2xl"></i>
                        </div>
                        <p class="text-3xl font-bold text-gray-800">${data.users.length + data.words.length + data.submissions.length + grammarExercisesCount}</p>
                        <p class="text-xs text-gray-500 mt-2">个数据条目</p>
                    </div>
                    
                    <div class="bg-white rounded-xl p-6 shadow-lg">
                        <div class="flex items-center justify-between mb-4">
                            <h4 class="text-sm font-medium text-gray-600">存储类型</h4>
                            <i class="fas fa-server text-green-500 text-2xl"></i>
                        </div>
                        <p class="text-3xl font-bold text-gray-800">Local</p>
                        <p class="text-xs text-gray-500 mt-2">LocalStorage</p>
                    </div>
                </div>
                
                <!-- 数据分布 -->
                <div class="bg-white rounded-xl p-6 shadow-lg">
                    <h3 class="text-xl font-bold text-gray-800 mb-6">
                        <i class="fas fa-chart-pie text-blue-500 mr-2"></i>数据分布
                    </h3>
                    
                    <div class="space-y-4">
                        ${[
                            { label: '用户数据', size: usersSize, count: data.users.length, color: 'blue', icon: 'fa-users' },
                            { label: '单词数据', size: wordsSize, count: data.words.length, color: 'green', icon: 'fa-book' },
                            { label: '语法练习', size: grammarExercisesSize, count: grammarExercisesCount, color: 'pink', icon: 'fa-dumbbell' },
                            { label: '提交记录', size: submissionsSize, count: data.submissions.length, color: 'yellow', icon: 'fa-clipboard-check' },
                            { label: '学习记录', size: recordsSize, count: data.learningRecords.length, color: 'purple', icon: 'fa-chart-line' }
                        ].map(item => {
                            const percentage = ((item.size / totalSize) * 100).toFixed(1);
                            const sizeKB = (item.size / 1024).toFixed(2);
                            return `
                                <div>
                                    <div class="flex items-center justify-between mb-2">
                                        <div class="flex items-center space-x-2">
                                            <i class="fas ${item.icon} text-${item.color}-500"></i>
                                            <span class="text-sm font-medium text-gray-700">${item.label}</span>
                                            <span class="text-xs text-gray-500">(${item.count} 条)</span>
                                        </div>
                                        <span class="text-sm font-bold text-gray-800">${sizeKB} KB (${percentage}%)</span>
                                    </div>
                                    <div class="w-full bg-gray-200 rounded-full h-3">
                                        <div class="bg-${item.color}-500 h-3 rounded-full transition-all" style="width: ${percentage}%"></div>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
                
                <!-- 存储操作 -->
                <div class="bg-white rounded-xl p-6 shadow-lg">
                    <h3 class="text-xl font-bold text-gray-800 mb-6">
                        <i class="fas fa-tools text-orange-500 mr-2"></i>存储操作
                    </h3>
                    
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <button 
                            onclick="Admin.clearOldData()"
                            class="p-4 bg-yellow-50 hover:bg-yellow-100 border-2 border-yellow-200 rounded-xl transition-all group"
                        >
                            <i class="fas fa-broom text-3xl text-yellow-500 mb-3 group-hover:scale-110 transition-transform"></i>
                            <p class="font-medium text-gray-700">清理旧数据</p>
                            <p class="text-xs text-gray-500 mt-1">删除过期的学习记录</p>
                        </button>
                        
                        <button 
                            onclick="Admin.compressData()"
                            class="p-4 bg-blue-50 hover:bg-blue-100 border-2 border-blue-200 rounded-xl transition-all group"
                        >
                            <i class="fas fa-compress text-3xl text-blue-500 mb-3 group-hover:scale-110 transition-transform"></i>
                            <p class="font-medium text-gray-700">压缩数据</p>
                            <p class="text-xs text-gray-500 mt-1">优化存储空间</p>
                        </button>
                        
                        <button 
                            onclick="Admin.viewStorageDetails()"
                            class="p-4 bg-purple-50 hover:bg-purple-100 border-2 border-purple-200 rounded-xl transition-all group"
                        >
                            <i class="fas fa-info-circle text-3xl text-purple-500 mb-3 group-hover:scale-110 transition-transform"></i>
                            <p class="font-medium text-gray-700">详细信息</p>
                            <p class="text-xs text-gray-500 mt-1">查看完整存储报告</p>
                        </button>
                    </div>
                </div>
            </div>
        `;
    },
    
    // 渲染备份恢复
    renderBackup() {
        return `
            <div class="space-y-6">
                <div class="bg-gradient-to-r from-green-500 to-teal-600 rounded-xl p-8 text-white shadow-xl">
                    <h2 class="text-2xl font-bold mb-2">
                        <i class="fas fa-cloud-download-alt mr-2"></i>数据备份与恢复
                    </h2>
                    <p class="text-green-100">保护您的数据安全</p>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <!-- 备份数据 -->
                    <div class="bg-white rounded-xl p-6 shadow-lg">
                        <h3 class="text-xl font-bold text-gray-800 mb-6">
                            <i class="fas fa-download text-green-500 mr-2"></i>备份数据
                        </h3>
                        
                        <div class="space-y-4">
                            <button 
                                onclick="Admin.backupAll()"
                                class="w-full p-4 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-xl hover:shadow-xl transition-all"
                            >
                                <i class="fas fa-database text-2xl mb-2"></i>
                                <p class="font-bold">完整备份</p>
                                <p class="text-xs text-green-100 mt-1">备份所有系统数据</p>
                            </button>
                            
                            <button 
                                onclick="Admin.backupUsers()"
                                class="w-full p-4 bg-blue-50 hover:bg-blue-100 border-2 border-blue-200 rounded-xl transition-all"
                            >
                                <i class="fas fa-users text-blue-500 text-xl mb-2"></i>
                                <p class="font-medium text-gray-700">备份用户数据</p>
                                <p class="text-xs text-gray-500 mt-1">仅备份用户账号信息</p>
                            </button>
                            
                            <button 
                                onclick="Admin.backupWords()"
                                class="w-full p-4 bg-purple-50 hover:bg-purple-100 border-2 border-purple-200 rounded-xl transition-all"
                            >
                                <i class="fas fa-book text-purple-500 text-xl mb-2"></i>
                                <p class="font-medium text-gray-700">备份单词数据</p>
                                <p class="text-xs text-gray-500 mt-1">仅备份单词库</p>
                            </button>
                        </div>
                    </div>
                    
                    <!-- 恢复数据 -->
                    <div class="bg-white rounded-xl p-6 shadow-lg">
                        <h3 class="text-xl font-bold text-gray-800 mb-6">
                            <i class="fas fa-upload text-blue-500 mr-2"></i>恢复数据
                        </h3>
                        
                        <div class="space-y-4">
                            <div class="p-4 bg-yellow-50 border-2 border-yellow-200 rounded-xl">
                                <div class="flex items-start space-x-3">
                                    <i class="fas fa-exclamation-triangle text-yellow-500 text-xl mt-1"></i>
                                    <div>
                                        <p class="font-medium text-yellow-800">警告</p>
                                        <p class="text-sm text-yellow-700 mt-1">
                                            恢复数据将覆盖当前所有数据，此操作不可撤销！
                                        </p>
                                    </div>
                                </div>
                            </div>
                            
                            <button 
                                onclick="Admin.showRestoreDialog()"
                                class="w-full p-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:shadow-xl transition-all"
                            >
                                <i class="fas fa-cloud-upload-alt text-2xl mb-2"></i>
                                <p class="font-bold">选择备份文件恢复</p>
                                <p class="text-xs text-blue-100 mt-1">从备份文件恢复数据</p>
                            </button>
                            
                            <input 
                                type="file" 
                                id="restoreFileInput" 
                                accept=".json"
                                class="hidden"
                                onchange="Admin.handleRestoreFile(event)"
                            />
                        </div>
                    </div>
                </div>
                
                <!-- 备份历史 -->
                <div class="bg-white rounded-xl p-6 shadow-lg">
                    <h3 class="text-xl font-bold text-gray-800 mb-6">
                        <i class="fas fa-history text-purple-500 mr-2"></i>备份历史
                    </h3>
                    
                    <div class="text-center py-12">
                        <i class="fas fa-inbox text-gray-300 text-6xl mb-4"></i>
                        <p class="text-gray-500">暂无备份记录</p>
                        <p class="text-sm text-gray-400 mt-2">创建第一个备份来保护您的数据</p>
                    </div>
                </div>
            </div>
        `;
    },
    
    // 渲染系统配置
    renderSystemConfig() {
        return `
            <div class="space-y-6">
                <div class="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-8 text-white shadow-xl">
                    <h2 class="text-2xl font-bold mb-2">
                        <i class="fas fa-cogs mr-2"></i>系统配置
                    </h2>
                    <p class="text-indigo-100">自定义系统设置</p>
                </div>
                
                <div class="bg-white rounded-xl p-6 shadow-lg">
                    <h3 class="text-xl font-bold text-gray-800 mb-6">
                        <i class="fas fa-sliders-h text-blue-500 mr-2"></i>基本设置
                    </h3>
                    
                    <div class="space-y-4">
                        <div class="p-4 border-2 border-gray-200 rounded-xl hover:border-gray-400 transition-all">
                            <div class="flex items-center justify-between">
                                <div>
                                    <p class="font-medium text-gray-800">系统名称</p>
                                    <p class="text-sm text-gray-500 mt-1">E.H英语学习平台</p>
                                </div>
                                <button class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all">
                                    修改
                                </button>
                            </div>
                        </div>
                        
                        <div class="p-4 border-2 border-gray-200 rounded-xl hover:border-gray-400 transition-all">
                            <div class="flex items-center justify-between">
                                <div>
                                    <p class="font-medium text-gray-800">系统版本</p>
                                    <p class="text-sm text-gray-500 mt-1">v6.2 - Admin角色修复版</p>
                                </div>
                                <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold">
                                    最新版
                                </span>
                            </div>
                        </div>
                        
                        <div class="p-4 border-2 border-gray-200 rounded-xl hover:border-gray-400 transition-all">
                            <div class="flex items-center justify-between">
                                <div>
                                    <p class="font-medium text-gray-800">自动备份</p>
                                    <p class="text-sm text-gray-500 mt-1">定期自动备份系统数据</p>
                                </div>
                                <label class="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" class="sr-only peer">
                                    <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- 危险操作 -->
                <div class="bg-white rounded-xl p-6 shadow-lg border-2 border-red-200">
                    <h3 class="text-xl font-bold text-red-600 mb-6">
                        <i class="fas fa-exclamation-triangle mr-2"></i>危险操作
                    </h3>
                    
                    <div class="space-y-4">
                        <button 
                            onclick="Admin.resetSystem()"
                            class="w-full p-4 bg-red-50 hover:bg-red-100 border-2 border-red-200 rounded-xl transition-all text-left"
                        >
                            <div class="flex items-center justify-between">
                                <div>
                                    <p class="font-medium text-red-700">重置系统</p>
                                    <p class="text-sm text-red-600 mt-1">清除所有数据，恢复初始状态</p>
                                </div>
                                <i class="fas fa-redo text-red-500 text-xl"></i>
                            </div>
                        </button>
                        
                        <button 
                            onclick="Admin.clearAllData()"
                            class="w-full p-4 bg-red-50 hover:bg-red-100 border-2 border-red-200 rounded-xl transition-all text-left"
                        >
                            <div class="flex items-center justify-between">
                                <div>
                                    <p class="font-medium text-red-700">清空所有数据</p>
                                    <p class="text-sm text-red-600 mt-1">删除所有用户和学习数据</p>
                                </div>
                                <i class="fas fa-trash text-red-500 text-xl"></i>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        `;
    },
    
    // 渲染系统日志
    renderLogs() {
        return `
            <div class="space-y-6">
                <div class="bg-gradient-to-r from-gray-700 to-gray-900 rounded-xl p-8 text-white shadow-xl">
                    <h2 class="text-2xl font-bold mb-2">
                        <i class="fas fa-file-alt mr-2"></i>系统日志
                    </h2>
                    <p class="text-gray-300">查看系统运行日志和操作记录</p>
                </div>
                
                <div class="bg-white rounded-xl p-6 shadow-lg">
                    <div class="flex items-center justify-between mb-6">
                        <h3 class="text-xl font-bold text-gray-800">
                            <i class="fas fa-list text-blue-500 mr-2"></i>操作日志
                        </h3>
                        <button class="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all">
                            <i class="fas fa-download mr-2"></i>导出日志
                        </button>
                    </div>
                    
                    <div class="text-center py-12">
                        <i class="fas fa-clipboard-list text-gray-300 text-6xl mb-4"></i>
                        <p class="text-gray-500">暂无日志记录</p>
                        <p class="text-sm text-gray-400 mt-2">系统操作日志将显示在这里</p>
                    </div>
                </div>
            </div>
        `;
    },
    
    // 工具方法
    async navigateTo(page) {
        this.currentPage = page;
        const adminContent = document.getElementById('adminContent');
        
        // 🔧 v8.0.8.1: 添加安全检查
        if (!adminContent) {
            console.error('❌ adminContent 元素不存在，重新渲染整个界面');
            // 重新渲染整个管理员界面
            const appContainer = document.getElementById('app');
            if (appContainer) {
                appContainer.innerHTML = this.render();
            }
            return;
        }
        
        // 🔧 v8.0.8.4: 处理异步渲染（云同步页面）
        if (page === 'cloud-sync') {
            adminContent.innerHTML = '<div class="p-6 text-center"><div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div><p class="mt-2 text-gray-600">加载中...</p></div>';
            const content = await this.renderCloudSync();
            adminContent.innerHTML = content;
        } else {
            adminContent.innerHTML = this.renderContent();
        }
        
        // 滚动到顶部
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    
    getPageTitle() {
        const titles = {
            'dashboard': '系统概览',
            'user-manage': '用户管理',
            'permission': '权限管理',
            'content-manage': '内容管理',
            'data-storage': '数据存储',
            'backup': '备份恢复',
            'system-config': '系统配置',
            'logs': '系统日志'
        };
        return titles[this.currentPage] || '系统管理';
    },
    
    getPageSubtitle() {
        const subtitles = {
            'dashboard': '实时监控系统运行状态',
            'user-manage': '管理所有用户账号和信息',
            'permission': '配置用户角色和会员权限',
            'content-manage': '管理单词库和语法练习题库',
            'data-storage': '监控和管理数据存储空间',
            'backup': '保护和恢复系统数据',
            'system-config': '自定义系统配置选项',
            'logs': '查看系统操作历史记录'
        };
        return subtitles[this.currentPage] || 'System Management';
    },
    
    getRecentActivities() {
        return [
            { icon: 'fa-user-plus', color: 'blue', title: '新用户注册', time: '2分钟前' },
            { icon: 'fa-shield-alt', color: 'yellow', title: '权限配置更新', time: '15分钟前' },
            { icon: 'fa-database', color: 'green', title: '数据备份完成', time: '1小时前' },
            { icon: 'fa-cog', color: 'purple', title: '系统配置修改', time: '2小时前' }
        ];
    },
    
    getRoleColor(role) {
        const colors = {
            'student': 'from-blue-400 to-blue-600',
            'teacher': 'from-green-400 to-green-600',
            'admin': 'from-red-400 to-red-600'
        };
        return colors[role] || 'from-gray-400 to-gray-600';
    },
    
    getRoleIcon(role) {
        const icons = {
            'student': 'fa-user-graduate',
            'teacher': 'fa-chalkboard-teacher',
            'admin': 'fa-user-shield'
        };
        return icons[role] || 'fa-user';
    },
    
    getRoleBadgeClass(role) {
        const classes = {
            'student': 'bg-blue-100 text-blue-700',
            'teacher': 'bg-green-100 text-green-700',
            'admin': 'bg-red-100 text-red-700'
        };
        return classes[role] || 'bg-gray-100 text-gray-700';
    },
    
    getRoleLabel(role) {
        const labels = {
            'student': '学生',
            'teacher': '教师',
            'admin': '管理员'
        };
        return labels[role] || role;
    },
    
    // 占位方法（待实现）
    showAddUserDialog() {
        alert('添加用户功能即将上线！');
    },
    
    editUser(userId) {
        alert(`编辑用户: ${userId}`);
    },
    
    deleteUser(userId) {
        if (confirm('确定要删除此用户吗？')) {
            alert(`删除用户: ${userId}`);
        }
    },
    
    // ✅ 单个用户：升级为完整版
    upgradeToPremium(userId) {
        const data = DataManager.getData();
        const user = data.users.find(u => u.id === userId);
        
        if (!user) {
            alert('❌ 用户不存在！');
            return;
        }
        
        if (confirm(`确定将 ${user.username} 升级为完整版会员吗？`)) {
            user.membership = 'premium';
            DataManager.saveData();
            
            // 刷新页面
            this.navigateTo('permission');
            
            alert(`✅ ${user.username} 已升级为完整版会员！`);
        }
    },
    
    // ✅ 单个用户：降级为体验版
    downgradeToTrial(userId) {
        const data = DataManager.getData();
        const user = data.users.find(u => u.id === userId);
        
        if (!user) {
            alert('❌ 用户不存在！');
            return;
        }
        
        if (confirm(`确定将 ${user.username} 降级为体验版吗？`)) {
            user.membership = 'trial';
            DataManager.saveData();
            
            // 刷新页面
            this.navigateTo('permission');
            
            alert(`✅ ${user.username} 已降级为体验版！`);
        }
    },
    
    // ✅ 单个用户：快速切换会员类型
    toggleMembership(userId) {
        const data = DataManager.getData();
        const user = data.users.find(u => u.id === userId);
        
        if (!user) {
            alert('❌ 用户不存在！');
            return;
        }
        
        const isPremium = user.membership === 'premium';
        const newType = isPremium ? 'trial' : 'premium';
        const newLabel = isPremium ? '体验版' : '完整版';
        
        user.membership = newType;
        DataManager.saveData();
        
        // 刷新页面
        this.navigateTo('permission');
        
        alert(`✅ ${user.username} 已切换为 ${newLabel}！`);
    },
    
    // ✅ 批量操作：全部设为体验版
    upgradeAllToTrial() {
        const data = DataManager.getData();
        const students = data.users.filter(u => u.role === 'student');
        
        if (students.length === 0) {
            alert('❌ 没有学生账号！');
            return;
        }
        
        if (confirm(`确定将所有 ${students.length} 个学生设为体验版吗？`)) {
            let count = 0;
            students.forEach(student => {
                student.membership = 'trial';
                count++;
            });
            
            DataManager.saveData();
            this.navigateTo('permission');
            
            alert(`✅ 成功！${count} 个学生已设为体验版！`);
        }
    },
    
    // ✅ 批量操作：全部升级为完整版
    upgradeAllToPremium() {
        const data = DataManager.getData();
        const students = data.users.filter(u => u.role === 'student');
        
        if (students.length === 0) {
            alert('❌ 没有学生账号！');
            return;
        }
        
        if (confirm(`确定将所有 ${students.length} 个学生升级为完整版吗？`)) {
            let count = 0;
            students.forEach(student => {
                student.membership = 'premium';
                count++;
            });
            
            DataManager.saveData();
            this.navigateTo('permission');
            
            alert(`✅ 成功！${count} 个学生已升级为完整版！`);
        }
    },
    
    // ✅ 批量操作：重置所有权限
    resetAllPermissions() {
        const data = DataManager.getData();
        const students = data.users.filter(u => u.role === 'student');
        
        if (students.length === 0) {
            alert('❌ 没有学生账号！');
            return;
        }
        
        if (confirm(`确定要重置所有 ${students.length} 个学生的权限吗？\n\n将恢复为默认配置（体验版）`)) {
            let count = 0;
            students.forEach(student => {
                student.membership = 'trial';
                count++;
            });
            
            DataManager.saveData();
            this.navigateTo('permission');
            
            alert(`✅ 成功！${count} 个学生权限已重置为体验版！`);
        }
    },
    
    // ✅ 搜索过滤学生列表
    filterPermissionList(query) {
        const rows = document.querySelectorAll('.permission-row');
        const searchTerm = query.toLowerCase().trim();
        
        rows.forEach(row => {
            const username = row.getAttribute('data-username');
            const name = row.getAttribute('data-name');
            
            if (username.includes(searchTerm) || name.includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    },
    
    clearOldData() {
        if (confirm('确定要清理旧数据吗？')) {
            alert('功能即将上线！');
        }
    },
    
    compressData() {
        alert('数据压缩功能即将上线！');
    },
    
    viewStorageDetails() {
        alert('详细存储报告功能即将上线！');
    },
    
    backupAll() {
        const data = DataManager.getData();
        const backup = {
            version: 'v6.2',
            timestamp: new Date().toISOString(),
            data: data
        };
        
        const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `eh-platform-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        alert('✅ 数据备份成功！');
    },
    
    backupUsers() {
        const data = DataManager.getData();
        const backup = {
            version: 'v6.2',
            timestamp: new Date().toISOString(),
            type: 'users',
            data: data.users
        };
        
        const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `eh-users-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        alert('✅ 用户数据备份成功！');
    },
    
    backupWords() {
        const data = DataManager.getData();
        const backup = {
            version: 'v6.2',
            timestamp: new Date().toISOString(),
            type: 'words',
            data: data.words
        };
        
        const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `eh-words-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        alert('✅ 单词数据备份成功！');
    },
    
    showRestoreDialog() {
        document.getElementById('restoreFileInput').click();
    },
    
    handleRestoreFile(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const backup = JSON.parse(e.target.result);
                if (confirm('确定要从备份恢复数据吗？这将覆盖当前所有数据！')) {
                    localStorage.setItem('platformData', JSON.stringify(backup.data));
                    alert('✅ 数据恢复成功！页面将刷新。');
                    location.reload();
                }
            } catch (error) {
                alert('❌ 备份文件格式错误！');
            }
        };
        reader.readAsText(file);
    },
    
    resetSystem() {
        if (confirm('⚠️ 警告：此操作将清除所有数据并恢复初始状态！确定继续吗？')) {
            if (confirm('请再次确认：真的要重置系统吗？')) {
                localStorage.clear();
                alert('✅ 系统已重置！页面将刷新。');
                location.reload();
            }
        }
    },
    
    clearAllData() {
        if (confirm('⚠️ 警告：此操作将删除所有数据！确定继续吗？')) {
            if (confirm('请再次确认：真的要清空所有数据吗？')) {
                localStorage.removeItem('platformData');
                alert('✅ 所有数据已清空！页面将刷新。');
                location.reload();
            }
        }
    },
    
    // ========================================
    // 单词质量智能检测与优化系统 (v6.7)
    // ========================================
    
    // 启动单词质量检测
    startWordQualityCheck() {
        const data = DataManager.getData();
        const words = data.words;
        
        if (!words || words.length === 0) {
            Utils.showModal(`
                <div class="p-6 text-center">
                    <i class="fas fa-inbox text-6xl text-gray-300 mb-4"></i>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">暂无单词数据</h3>
                    <p class="text-gray-600">请先导入单词数据后再进行检测</p>
                </div>
            `);
            return;
        }
        
        // 显示检测中提示
        Utils.showModal(`
            <div class="p-8 text-center">
                <div class="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mb-4"></div>
                <h3 class="text-xl font-bold text-gray-800 mb-2">正在检测单词质量...</h3>
                <p class="text-gray-600">正在分析 ${words.length} 个单词的数据完整性</p>
            </div>
        `);
        
        // 异步执行检测
        setTimeout(() => {
            const checkResult = this.analyzeWordQuality(words);
            this.showCheckResults(checkResult, words);
        }, 500);
    },
    
    // 分析单词质量
    analyzeWordQuality(words) {
        const issues = {
            missingPhonetic: [],      // 缺失音标
            missingMeaning: [],        // 缺失释义
            missingPartOfSpeech: [],   // 缺失词性
            missingExamples: [],       // 缺失例句
            incompleteExamples: [],    // 例句不完整（缺少中文翻译）
            missingUsage: [],          // 缺失用法说明
            missingPhrases: [],        // 缺失常用短语
            missingTextbook: [],       // 缺失教材信息
            missingLevel: [],          // 缺失级别
            missingUnit: [],           // 缺失单元
            duplicates: []             // 重复单词
        };
        
        const wordSet = new Map(); // 用于检测重复
        
        words.forEach((word, index) => {
            // 检查重复
            const key = `${word.word}-${word.textbook}-${word.level}`;
            if (wordSet.has(key)) {
                issues.duplicates.push({
                    word: word.word,
                    index: index,
                    duplicateIndex: wordSet.get(key)
                });
            } else {
                wordSet.set(key, index);
            }
            
            // 检查必填字段
            if (!word.phonetic || word.phonetic.trim() === '' || word.phonetic === '/') {
                issues.missingPhonetic.push(word);
            }
            
            if (!word.chineseMeaning || word.chineseMeaning.trim() === '') {
                issues.missingMeaning.push(word);
            }
            
            if (!word.partOfSpeech || word.partOfSpeech.trim() === '') {
                issues.missingPartOfSpeech.push(word);
            }
            
            if (!word.textbook || word.textbook.trim() === '') {
                issues.missingTextbook.push(word);
            }
            
            if (!word.level || word.level.trim() === '') {
                issues.missingLevel.push(word);
            }
            
            if (!word.unit || word.unit.trim() === '') {
                issues.missingUnit.push(word);
            }
            
            // 检查例句
            if (!word.exampleSentence || word.exampleSentence.trim() === '') {
                issues.missingExamples.push(word);
            } else if (!word.sentenceTranslation || word.sentenceTranslation.trim() === '') {
                // 检查例句是否有翻译
                issues.incompleteExamples.push(word);
            }
            
            // 注意：usage 和 phrases 字段在当前数据结构中不存在
            // 暂时注释掉这些检查，避免误报
            // if (!word.usage || word.usage.trim() === '') {
            //     issues.missingUsage.push(word);
            // }
            // 
            // if (!word.phrases || word.phrases.length === 0) {
            //     issues.missingPhrases.push(word);
            // }
        });
        
        // 计算统计信息
        // 注意：现在只检查 6 个关键字段（去掉了 usage 和 phrases）
        const totalIssues = Object.values(issues).reduce((sum, arr) => sum + arr.length, 0);
        const qualityScore = Math.max(0, Math.round((1 - totalIssues / (words.length * 6)) * 100));
        
        return {
            issues,
            totalWords: words.length,
            totalIssues,
            qualityScore
        };
    },
    
    // 显示检测结果
    showCheckResults(result, words) {
        const { issues, totalWords, totalIssues, qualityScore } = result;
        
        // 计算可优化的单词数量
        const optimizableWords = new Set();
        Object.keys(issues).forEach(key => {
            if (key !== 'duplicates') {
                issues[key].forEach(word => optimizableWords.add(word.id));
            }
        });
        
        const modalContent = `
            <div class="p-6 max-w-4xl">
                <h3 class="text-2xl font-bold text-gray-800 mb-6">
                    <i class="fas fa-clipboard-check text-purple-500 mr-2"></i>单词质量检测报告
                </h3>
                
                <!-- 质量评分 -->
                <div class="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 mb-6 border-2 border-purple-200">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-sm text-gray-600 mb-1">数据质量评分</p>
                            <div class="flex items-baseline">
                                <span class="text-5xl font-bold ${
                                    qualityScore >= 90 ? 'text-green-600' :
                                    qualityScore >= 70 ? 'text-blue-600' :
                                    qualityScore >= 50 ? 'text-yellow-600' : 'text-red-600'
                                }">${qualityScore}</span>
                                <span class="text-2xl text-gray-600 ml-2">/ 100</span>
                            </div>
                            <p class="text-xs text-gray-500 mt-2">
                                ${qualityScore >= 90 ? '✅ 优秀 - 数据完整度很高' :
                                  qualityScore >= 70 ? '👍 良好 - 大部分数据完整' :
                                  qualityScore >= 50 ? '⚠️ 一般 - 建议优化' : '❌ 较差 - 强烈建议优化'}
                            </p>
                        </div>
                        <div class="text-right">
                            <p class="text-sm text-gray-600 mb-1">检测概览</p>
                            <p class="text-3xl font-bold text-gray-800">${totalWords}</p>
                            <p class="text-xs text-gray-500 mt-1">个单词</p>
                        </div>
                    </div>
                    
                    <div class="mt-4 h-4 bg-gray-200 rounded-full overflow-hidden">
                        <div class="h-full ${
                            qualityScore >= 90 ? 'bg-green-500' :
                            qualityScore >= 70 ? 'bg-blue-500' :
                            qualityScore >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                        }" style="width: ${qualityScore}%; transition: width 1s ease-out;"></div>
                    </div>
                </div>
                
                <!-- 问题统计 -->
                <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                    ${this.renderIssueCard('音标缺失', issues.missingPhonetic.length, 'phonetic', 'blue')}
                    ${this.renderIssueCard('释义缺失', issues.missingMeaning.length, 'book', 'green')}
                    ${this.renderIssueCard('词性缺失', issues.missingPartOfSpeech.length, 'tag', 'yellow')}
                    ${this.renderIssueCard('例句缺失', issues.missingExamples.length, 'quote-left', 'purple')}
                    ${this.renderIssueCard('例句不完整', issues.incompleteExamples.length, 'exclamation-triangle', 'orange')}
                    ${this.renderIssueCard('用法缺失', issues.missingUsage.length, 'lightbulb', 'pink')}
                    ${this.renderIssueCard('短语缺失', issues.missingPhrases.length, 'link', 'indigo')}
                    ${this.renderIssueCard('教材缺失', issues.missingTextbook.length, 'book-open', 'red')}
                    ${this.renderIssueCard('级别缺失', issues.missingLevel.length, 'layer-group', 'teal')}
                    ${this.renderIssueCard('单元缺失', issues.missingUnit.length, 'th', 'cyan')}
                    ${this.renderIssueCard('重复单词', issues.duplicates.length, 'copy', 'gray')}
                </div>
                
                <!-- 问题详情 -->
                ${totalIssues > 0 ? `
                    <div class="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4 mb-6">
                        <h4 class="font-bold text-yellow-800 mb-2">
                            <i class="fas fa-exclamation-triangle mr-2"></i>发现 ${totalIssues} 个问题
                        </h4>
                        <p class="text-sm text-yellow-700">
                            有 ${optimizableWords.size} 个单词需要优化（${Math.round(optimizableWords.size / totalWords * 100)}%）
                        </p>
                    </div>
                ` : `
                    <div class="bg-green-50 border-2 border-green-200 rounded-lg p-4 mb-6">
                        <h4 class="font-bold text-green-800 mb-2">
                            <i class="fas fa-check-circle mr-2"></i>恭喜！未发现问题
                        </h4>
                        <p class="text-sm text-green-700">所有单词数据完整，无需优化</p>
                    </div>
                `}
                
                <!-- 🆕 v8.0.8: 准确性检测提示 -->
                <div class="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mb-6">
                    <h4 class="font-bold text-blue-800 mb-2">
                        <i class="fas fa-microscope mr-2"></i>🆕 准确性检测（v8.0.8新功能）
                    </h4>
                    <p class="text-sm text-blue-700 mb-3">
                        AI智能检测数据准确性，包括：音标错误、释义错误、例句不匹配、词性不一致等
                    </p>
                    <button
                        onclick="Admin.startAccuracyCheck()"
                        class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all text-sm"
                    >
                        <i class="fas fa-search mr-2"></i>开始准确性检测
                    </button>
                </div>
                
                <!-- 操作按钮 -->
                <div class="flex justify-end space-x-3">
                    <button
                        onclick="Utils.closeModal()"
                        class="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
                    >
                        关闭
                    </button>
                    ${optimizableWords.size > 0 ? `
                        <button
                            onclick="Admin.showOptimizationOptions(${JSON.stringify(Array.from(optimizableWords)).replace(/"/g, '&quot;')})"
                            class="px-6 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
                        >
                            <i class="fas fa-magic mr-2"></i>AI补全缺失 (${optimizableWords.size}个单词)
                        </button>
                    ` : ''}
                </div>
                
                <!-- 详细问题列表（折叠） -->
                ${this.renderDetailedIssues(issues)}
            </div>
        `;
        
        Utils.showModal(modalContent);
    },
    
    // 渲染问题卡片
    renderIssueCard(title, count, icon, color) {
        return `
            <div class="bg-${color}-50 border-l-4 border-${color}-500 rounded-lg p-4">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-xs text-${color}-700 mb-1">${title}</p>
                        <p class="text-2xl font-bold text-${color}-900">${count}</p>
                    </div>
                    <i class="fas fa-${icon} text-${color}-400 text-2xl opacity-50"></i>
                </div>
            </div>
        `;
    },
    
    // 渲染详细问题列表
    renderDetailedIssues(issues) {
        let html = '<div class="mt-6 space-y-4">';
        
        Object.keys(issues).forEach(key => {
            if (issues[key].length > 0) {
                const titles = {
                    missingPhonetic: '缺失音标的单词',
                    missingMeaning: '缺失释义的单词',
                    missingPartOfSpeech: '缺失词性的单词',
                    missingExamples: '缺失例句的单词',
                    incompleteExamples: '例句不完整的单词',
                    missingUsage: '缺失用法的单词',
                    missingPhrases: '缺失短语的单词',
                    missingTextbook: '缺失教材的单词',
                    missingLevel: '缺失级别的单词',
                    missingUnit: '缺失单元的单词',
                    duplicates: '重复的单词'
                };
                
                html += `
                    <details class="bg-white border border-gray-200 rounded-lg">
                        <summary class="px-4 py-3 cursor-pointer hover:bg-gray-50 font-medium text-gray-700">
                            <i class="fas fa-chevron-right mr-2 text-xs transition-transform"></i>
                            ${titles[key]} (${issues[key].length})
                        </summary>
                        <div class="px-4 py-3 border-t border-gray-200 max-h-60 overflow-y-auto">
                            <div class="space-y-2">
                                ${issues[key].slice(0, 20).map(item => {
                                    if (key === 'duplicates') {
                                        return `<p class="text-sm text-gray-600">• ${item.word} (索引: ${item.index}, 重复: ${item.duplicateIndex})</p>`;
                                    } else {
                                        return `<p class="text-sm text-gray-600">• ${item.word} ${item.chineseMeaning ? `- ${item.chineseMeaning}` : ''}</p>`;
                                    }
                                }).join('')}
                                ${issues[key].length > 20 ? `<p class="text-sm text-gray-400">... 还有 ${issues[key].length - 20} 个</p>` : ''}
                            </div>
                        </div>
                    </details>
                `;
            }
        });
        
        html += '</div>';
        return html;
    },
    
    // 显示优化选项
    showOptimizationOptions(wordIds) {
        Utils.showModal(`
            <div class="p-6 max-w-2xl">
                <h3 class="text-2xl font-bold text-gray-800 mb-6">
                    <i class="fas fa-magic text-purple-500 mr-2"></i>选择优化方式
                </h3>
                
                <div class="space-y-4 mb-6">
                    <!-- AI智能优化 -->
                    <div class="bg-gradient-to-r from-purple-50 to-indigo-50 border-2 border-purple-200 rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer ${AIService.hasApiKey() ? '' : 'opacity-75'}"
                         onclick="Admin.startAIOptimization(${JSON.stringify(wordIds).replace(/"/g, '&quot;')})">
                        <div class="flex items-start">
                            <div class="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0 mr-4">
                                <i class="fas fa-robot text-white text-xl"></i>
                            </div>
                            <div class="flex-1">
                                <h4 class="font-bold text-gray-800 mb-2">
                                    🤖 AI智能补全
                                    <span class="ml-2 px-2 py-0.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full">智谱AI</span>
                                </h4>
                                <p class="text-sm text-gray-600 mb-3">
                                    使用智谱AI (GLM-4) 自动补全音标、例句、用法说明、常用短语等信息
                                </p>
                                <ul class="text-xs text-gray-500 space-y-1">
                                    <li>✨ 自动生成地道例句（英文+中文）</li>
                                    <li>📚 智能补充用法说明和常用短语</li>
                                    <li>🎯 根据教材级别调整难度</li>
                                    <li>⚡ 批量处理，自动重试</li>
                                </ul>
                                ${AIService.hasApiKey() ? `
                                    <p class="text-xs text-green-600 mt-3">
                                        <i class="fas fa-check-circle mr-1"></i>API已配置，可直接使用
                                    </p>
                                ` : `
                                    <p class="text-xs text-orange-600 mt-3">
                                        <i class="fas fa-key mr-1"></i>需要配置API密钥（点击配置）
                                    </p>
                                `}
                            </div>
                        </div>
                    </div>
                    
                    <!-- 手动优化 -->
                    <div class="bg-white border-2 border-blue-200 rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer"
                         onclick="Admin.startManualOptimization(${JSON.stringify(wordIds).replace(/"/g, '&quot;')})">
                        <div class="flex items-start">
                            <div class="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0 mr-4">
                                <i class="fas fa-edit text-white text-xl"></i>
                            </div>
                            <div class="flex-1">
                                <h4 class="font-bold text-gray-800 mb-2">
                                    ✏️ 手动补全
                                    <span class="ml-2 px-2 py-0.5 bg-green-500 text-white text-xs rounded-full">推荐</span>
                                </h4>
                                <p class="text-sm text-gray-600 mb-3">
                                    导出问题单词列表，手动补充完整后重新导入
                                </p>
                                <ul class="text-xs text-gray-500 space-y-1">
                                    <li>📥 导出需要优化的单词（Excel/CSV）</li>
                                    <li>✏️ 使用Excel手动补充缺失信息</li>
                                    <li>📤 重新导入更新后的数据</li>
                                    <li>🎓 适合需要精确控制内容的情况</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    
                    <!-- 批量删除 -->
                    <div class="bg-red-50 border-2 border-red-200 rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer"
                         onclick="Admin.confirmBatchDelete(${JSON.stringify(wordIds).replace(/"/g, '&quot;')})">
                        <div class="flex items-start">
                            <div class="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center flex-shrink-0 mr-4">
                                <i class="fas fa-trash text-white text-xl"></i>
                            </div>
                            <div class="flex-1">
                                <h4 class="font-bold text-gray-800 mb-2">
                                    🗑️ 批量删除
                                    <span class="ml-2 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">谨慎</span>
                                </h4>
                                <p class="text-sm text-gray-600 mb-3">
                                    删除所有有问题的单词（不推荐）
                                </p>
                                <ul class="text-xs text-gray-500 space-y-1">
                                    <li>⚠️ 将删除 ${wordIds.length} 个有问题的单词</li>
                                    <li>❌ 此操作不可撤销</li>
                                    <li>💡 建议先导出备份再执行</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="flex justify-end">
                    <button
                        onclick="Utils.closeModal()"
                        class="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
                    >
                        取消
                    </button>
                </div>
            </div>
        `);
    },
    
    // 开始手动优化
    startManualOptimization(wordIds) {
        const data = DataManager.getData();
        const words = data.words.filter(w => wordIds.includes(w.id));
        
        // 导出为CSV
        this.exportProblematicWordsToCSV(words);
        
        Utils.showModal(`
            <div class="p-6 max-w-lg">
                <h3 class="text-2xl font-bold text-gray-800 mb-4">
                    <i class="fas fa-download text-green-500 mr-2"></i>导出成功
                </h3>
                
                <div class="bg-green-50 border-2 border-green-200 rounded-lg p-4 mb-6">
                    <p class="text-green-800 mb-2">
                        <i class="fas fa-check-circle mr-2"></i>已导出 ${words.length} 个需要优化的单词
                    </p>
                    <p class="text-sm text-green-700">文件已自动下载到您的电脑</p>
                </div>
                
                <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                    <h4 class="font-bold text-blue-800 mb-2">
                        <i class="fas fa-lightbulb mr-2"></i>下一步操作
                    </h4>
                    <ol class="text-sm text-blue-700 space-y-2 ml-4">
                        <li>1. 用Excel打开下载的CSV文件</li>
                        <li>2. 补充缺失的字段信息：
                            <ul class="ml-4 mt-1 space-y-1 text-xs">
                                <li>• phonetic（音标）</li>
                                <li>• chineseMeaning（中文释义）</li>
                                <li>• partOfSpeech（词性）</li>
                                <li>• exampleSentence（例句）</li>
                                <li>• sentenceTranslation（例句翻译）</li>
                            </ul>
                        </li>
                        <li>3. 保存文件</li>
                        <li>4. 在"批量导入"页面重新上传</li>
                    </ol>
                </div>
                
                <div class="flex justify-between">
                    <button
                        onclick="Utils.closeModal()"
                        class="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
                    >
                        我知道了
                    </button>
                    <a
                        href="data_import.html"
                        target="_blank"
                        class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
                    >
                        <i class="fas fa-upload mr-2"></i>前往批量导入
                    </a>
                </div>
            </div>
        `);
    },
    
    // 导出问题单词为CSV
    exportProblematicWordsToCSV(words) {
        // CSV 表头
        const headers = [
            'id', 'word', 'phonetic', 'chineseMeaning', 'partOfSpeech',
            'textbook', 'level', 'unit',
            'exampleSentence', 'sentenceTranslation'
        ];
        
        // 转换为CSV格式
        let csv = headers.join(',') + '\n';
        
        words.forEach(word => {
            const row = [
                word.id || '',
                `"${(word.word || '').replace(/"/g, '""')}"`,
                `"${(word.phonetic || '').replace(/"/g, '""')}"`,
                `"${(word.chineseMeaning || '').replace(/"/g, '""')}"`,
                `"${(word.partOfSpeech || '').replace(/"/g, '""')}"`,
                `"${(word.textbook || '').replace(/"/g, '""')}"`,
                `"${(word.level || '').replace(/"/g, '""')}"`,
                `"${(word.unit || '').replace(/"/g, '""')}"`,
                `"${(word.exampleSentence || '').replace(/"/g, '""')}"`,
                `"${(word.sentenceTranslation || '').replace(/"/g, '""')}"`
            ];
            csv += row.join(',') + '\n';
        });
        
        // 下载文件
        const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `需要优化的单词_${new Date().getTime()}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    },
    
    // 格式化例句为CSV格式
    formatExamplesForCSV(examples) {
        if (!examples || examples.length === 0) return '';
        return examples.map(ex => `${ex.en || ''}|${ex.zh || ''}`).join(';').replace(/"/g, '""');
    },
    
    // 格式化短语为CSV格式
    formatPhrasesForCSV(phrases) {
        if (!phrases || phrases.length === 0) return '';
        return phrases.join(';').replace(/"/g, '""');
    },
    
    // 确认批量删除
    confirmBatchDelete(wordIds) {
        Utils.showModal(`
            <div class="p-6 max-w-lg">
                <h3 class="text-2xl font-bold text-red-600 mb-4">
                    <i class="fas fa-exclamation-triangle mr-2"></i>警告
                </h3>
                
                <div class="bg-red-50 border-2 border-red-200 rounded-lg p-6 mb-6">
                    <p class="text-red-800 font-bold mb-3">确定要删除 ${wordIds.length} 个单词吗？</p>
                    <p class="text-sm text-red-700 mb-2">此操作将：</p>
                    <ul class="text-sm text-red-700 space-y-1 ml-4">
                        <li>• 永久删除这些单词</li>
                        <li>• 删除相关的学习记录</li>
                        <li>• 此操作不可撤销</li>
                    </ul>
                </div>
                
                <div class="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6">
                    <p class="text-sm text-yellow-800">
                        <i class="fas fa-lightbulb mr-2"></i>
                        <strong>建议：</strong>先导出备份，或使用手动优化方式
                    </p>
                </div>
                
                <div class="flex justify-between">
                    <button
                        onclick="Utils.closeModal()"
                        class="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all"
                    >
                        取消
                    </button>
                    <button
                        onclick="Admin.executeBatchDelete(${JSON.stringify(wordIds).replace(/"/g, '&quot;')})"
                        class="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
                    >
                        <i class="fas fa-trash mr-2"></i>确认删除
                    </button>
                </div>
            </div>
        `);
    },
    
    // 执行批量删除
    executeBatchDelete(wordIds) {
        const data = DataManager.getData();
        const beforeCount = data.words.length;
        
        // 删除单词
        data.words = data.words.filter(w => !wordIds.includes(w.id));
        
        const afterCount = data.words.length;
        const deletedCount = beforeCount - afterCount;
        
        // 保存数据
        DataManager.saveData(data);
        
        Utils.closeModal();
        
        setTimeout(() => {
            alert(`✅ 已删除 ${deletedCount} 个单词`);
            // 刷新界面
            Admin.navigateTo('content-manage');
        }, 300);
    },
    
    // ========================================
    // AI智能补全功能 (v6.8)
    // ========================================
    
    // 启动AI优化
    startAIOptimization(wordIds) {
        // 检查API密钥
        if (!AIService.hasApiKey()) {
            this.showAPIKeyConfig(wordIds);
            return;
        }
        
        // 确认开始
        const data = DataManager.getData();
        const words = data.words.filter(w => wordIds.includes(w.id));
        
        Utils.showModal(`
            <div class="p-6 max-w-lg">
                <h3 class="text-2xl font-bold text-gray-800 mb-6">
                    <i class="fas fa-robot text-purple-500 mr-2"></i>AI智能补全确认
                </h3>
                
                <div class="bg-purple-50 border-2 border-purple-200 rounded-lg p-6 mb-6">
                    <h4 class="font-bold text-purple-800 mb-3">即将开始AI补全</h4>
                    <div class="space-y-2 text-sm text-purple-700">
                        <p>• 需要补全的单词：<strong>${words.length} 个</strong></p>
                        <p>• 预计耗时：<strong>约 ${Math.ceil(words.length * 0.5)} 秒</strong></p>
                        <p>• 使用模型：<strong>智谱AI GLM-4-Flash</strong></p>
                        <p>• 每个单词约 0.5秒</p>
                    </div>
                </div>
                
                <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                    <h4 class="font-bold text-blue-800 mb-2">
                        <i class="fas fa-lightbulb mr-2"></i>补全内容
                    </h4>
                    <ul class="text-sm text-blue-700 space-y-1">
                        <li>✓ 音标（IPA国际音标）</li>
                        <li>✓ 例句（2个，带中英翻译）</li>
                        <li>✓ 用法说明</li>
                        <li>✓ 常用短语（3个）</li>
                    </ul>
                </div>
                
                <div class="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6">
                    <p class="text-sm text-yellow-800">
                        <i class="fas fa-exclamation-triangle mr-2"></i>
                        <strong>注意：</strong>AI补全会自动跳过已有完整信息的字段
                    </p>
                </div>
                
                <div class="flex justify-between">
                    <button
                        onclick="Utils.closeModal()"
                        class="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
                    >
                        取消
                    </button>
                    <button
                        onclick="Admin.executeAIOptimization(${JSON.stringify(wordIds).replace(/"/g, '&quot;')})"
                        class="px-6 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
                    >
                        <i class="fas fa-magic mr-2"></i>开始补全
                    </button>
                </div>
            </div>
        `);
    },
    
    // 显示API密钥配置
    showAPIKeyConfig(wordIds) {
        Utils.showModal(`
            <div class="p-6 max-w-lg">
                <h3 class="text-2xl font-bold text-gray-800 mb-6">
                    <i class="fas fa-key text-orange-500 mr-2"></i>配置智谱AI密钥
                </h3>
                
                <div class="bg-orange-50 border-2 border-orange-200 rounded-lg p-6 mb-6">
                    <h4 class="font-bold text-orange-800 mb-3">首次使用需要配置API密钥</h4>
                    <p class="text-sm text-orange-700 mb-4">
                        智谱AI提供免费额度，足够测试使用
                    </p>
                </div>
                
                <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                    <h4 class="font-bold text-blue-800 mb-2">
                        <i class="fas fa-info-circle mr-2"></i>如何获取API密钥？
                    </h4>
                    <ol class="text-sm text-blue-700 space-y-2 ml-4">
                        <li>1. 访问 <a href="https://open.bigmodel.cn" target="_blank" class="underline font-bold">open.bigmodel.cn</a></li>
                        <li>2. 注册/登录账号</li>
                        <li>3. 进入"API Keys"页面</li>
                        <li>4. 创建新密钥并复制</li>
                        <li>5. 粘贴到下方输入框</li>
                    </ol>
                </div>
                
                <div class="mb-6">
                    <label class="block text-sm font-bold text-gray-700 mb-2">
                        API密钥
                    </label>
                    <input
                        type="text"
                        id="aiApiKeyInput"
                        placeholder="请输入智谱AI的API密钥"
                        class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                    <p class="text-xs text-gray-500 mt-2">
                        密钥会安全保存在浏览器本地，不会上传到服务器
                    </p>
                </div>
                
                <div class="flex justify-between">
                    <button
                        onclick="Utils.closeModal()"
                        class="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
                    >
                        取消
                    </button>
                    <button
                        onclick="Admin.saveAPIKeyAndStart(${JSON.stringify(wordIds).replace(/"/g, '&quot;')})"
                        class="px-6 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
                    >
                        <i class="fas fa-save mr-2"></i>保存并开始
                    </button>
                </div>
            </div>
        `);
    },
    
    // 保存API密钥并开始
    async saveAPIKeyAndStart(wordIds) {
        const input = document.getElementById('aiApiKeyInput');
        const apiKey = input ? input.value.trim() : '';
        
        if (!apiKey) {
            alert('请输入API密钥');
            return;
        }
        
        // 保存密钥
        AIService.setApiKey(apiKey);
        
        // 测试连接
        Utils.showModal(`
            <div class="p-8 text-center">
                <div class="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mb-4"></div>
                <h3 class="text-xl font-bold text-gray-800 mb-2">正在测试API连接...</h3>
                <p class="text-gray-600">请稍候</p>
            </div>
        `);
        
        try {
            const testResult = await AIService.testConnection();
            
            if (testResult.success) {
                Utils.closeModal();
                setTimeout(() => {
                    alert('✅ API连接成功！');
                    this.startAIOptimization(wordIds);
                }, 300);
            } else {
                Utils.closeModal();
                setTimeout(() => {
                    alert(`❌ API连接失败：${testResult.message}\n\n请检查密钥是否正确`);
                    this.showAPIKeyConfig(wordIds);
                }, 300);
            }
        } catch (error) {
            Utils.closeModal();
            setTimeout(() => {
                alert(`❌ 测试失败：${error.message}`);
                this.showAPIKeyConfig(wordIds);
            }, 300);
        }
    },
    
    // 执行AI优化
    async executeAIOptimization(wordIds) {
        const data = DataManager.getData();
        const words = data.words.filter(w => wordIds.includes(w.id));
        
        // 显示进度
        let currentIndex = 0;
        const total = words.length;
        
        Utils.showModal(`
            <div class="p-8" id="aiProgressModal">
                <h3 class="text-2xl font-bold text-gray-800 mb-6 text-center">
                    <i class="fas fa-robot text-purple-500 mr-2"></i>AI正在智能补全...
                </h3>
                
                <div class="mb-6">
                    <div class="flex justify-between text-sm text-gray-600 mb-2">
                        <span>进度</span>
                        <span id="progressText">0 / ${total}</span>
                    </div>
                    <div class="h-4 bg-gray-200 rounded-full overflow-hidden">
                        <div id="progressBar" class="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500" style="width: 0%"></div>
                    </div>
                </div>
                
                <div class="bg-blue-50 rounded-lg p-4 mb-4">
                    <p class="text-sm text-blue-800" id="currentWord">准备开始...</p>
                </div>
                
                <div id="resultsArea" class="space-y-2 max-h-60 overflow-y-auto">
                    <!-- 结果列表 -->
                </div>
            </div>
        `);
        
        const enhancedWords = [];
        const errors = [];
        
        try {
            // 批量处理
            const results = await AIService.enhanceWordsBatch(words, (current, total, word) => {
                // 更新进度
                const percent = Math.round((current / total) * 100);
                document.getElementById('progressBar').style.width = `${percent}%`;
                document.getElementById('progressText').textContent = `${current} / ${total}`;
                document.getElementById('currentWord').textContent = `正在补全：${word.word} - ${word.chineseMeaning || ''}`;
                
                // 添加结果
                const resultsArea = document.getElementById('resultsArea');
                const resultItem = document.createElement('div');
                resultItem.className = 'flex items-center text-sm p-2 bg-white rounded';
                resultItem.innerHTML = `
                    <i class="fas fa-check-circle text-green-500 mr-2"></i>
                    <span class="text-gray-700">${word.word}</span>
                `;
                resultsArea.appendChild(resultItem);
                resultsArea.scrollTop = resultsArea.scrollHeight;
            });
            
            // 更新数据
            results.forEach(enhanced => {
                if (enhanced._error) {
                    errors.push({ word: enhanced.word, error: enhanced._error });
                } else {
                    enhancedWords.push(enhanced);
                    // 更新到数据库
                    const index = data.words.findIndex(w => w.id === enhanced.id);
                    if (index !== -1) {
                        data.words[index] = enhanced;
                    }
                }
            });
            
            // 保存数据
            DataManager.saveData(data);
            
            // 显示结果
            this.showAIOptimizationResults(enhancedWords, errors);
            
        } catch (error) {
            Utils.closeModal();
            setTimeout(() => {
                alert(`❌ AI补全失败：${error.message}`);
            }, 300);
        }
    },
    
    // 显示AI优化结果
    showAIOptimizationResults(enhanced, errors) {
        Utils.showModal(`
            <div class="p-6 max-w-2xl">
                <h3 class="text-2xl font-bold text-gray-800 mb-6">
                    <i class="fas fa-check-circle text-green-500 mr-2"></i>AI补全完成
                </h3>
                
                <div class="grid grid-cols-2 gap-4 mb-6">
                    <div class="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                        <p class="text-sm text-green-600 mb-1">成功补全</p>
                        <p class="text-3xl font-bold text-green-700">${enhanced.length}</p>
                    </div>
                    <div class="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                        <p class="text-sm text-red-600 mb-1">失败</p>
                        <p class="text-3xl font-bold text-red-700">${errors.length}</p>
                    </div>
                </div>
                
                ${errors.length > 0 ? `
                    <div class="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6">
                        <h4 class="font-bold text-yellow-800 mb-2">
                            <i class="fas fa-exclamation-triangle mr-2"></i>部分单词补全失败
                        </h4>
                        <div class="text-sm text-yellow-700 max-h-40 overflow-y-auto">
                            ${errors.map(e => `<p>• ${e.word}: ${e.error}</p>`).join('')}
                        </div>
                    </div>
                ` : ''}
                
                <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
                    <p class="text-sm text-blue-800">
                        <i class="fas fa-info-circle mr-2"></i>
                        数据已自动保存，建议重新运行智能检测查看最新质量评分
                    </p>
                </div>
                
                <div class="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6">
                    <p class="text-sm font-bold text-yellow-800 mb-2">
                        <i class="fas fa-bell mr-2"></i>重要提示：通知学生和教师
                    </p>
                    <p class="text-sm text-yellow-700">
                        单词库已更新！学生和教师需要<strong>刷新页面（按F5键）</strong>才能看到最新的单词内容。
                    </p>
                </div>
                
                <div class="flex justify-between">
                    <button
                        onclick="Utils.closeModal()"
                        class="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
                    >
                        关闭
                    </button>
                    <button
                        onclick="Utils.closeModal(); setTimeout(() => Admin.startWordQualityCheck(), 500);"
                        class="px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
                    >
                        <i class="fas fa-redo mr-2"></i>重新检测质量
                    </button>
                </div>
            </div>
        `);
    },
    
    // ==================== 云同步功能 (v8.0 - Supabase) ====================
    
    /**
     * 渲染云同步配置页面
     */
    async renderCloudSync() {
        // 🔧 v8.0.8.4: 尝试自动恢复配置
        if (!SupabaseSync.isInitialized) {
            const savedConfig = localStorage.getItem('supabase_config');
            if (savedConfig) {
                console.log('🔄 检测到保存的配置，尝试自动恢复...');
                await SupabaseSync.restoreFromStorage();
            }
        }
        
        const status = SupabaseSync.isInitialized ? {
            initialized: true,
            syncing: false,
            lastError: SupabaseSync.lastError
        } : {
            initialized: false
        };
        
        return `
            <div class="p-6">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-gray-800 flex items-center">
                        <i class="fas fa-cloud text-blue-500 mr-3"></i>
                        云同步配置
                    </h2>
                    <p class="text-sm text-gray-500 mt-2">
                        将数据保存到云端，实现多设备访问和数据备份
                    </p>
                </div>
                
                <!-- 功能说明 -->
                <div class="bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-500 p-6 mb-6 rounded-r-lg">
                    <h3 class="font-bold text-blue-800 mb-3 flex items-center">
                        <i class="fas fa-info-circle mr-2"></i>什么是云同步？
                    </h3>
                    <div class="text-sm text-blue-700 space-y-2">
                        <p>✅ <strong>多设备访问：</strong>在任何设备上都能访问您的数据</p>
                        <p>✅ <strong>自动备份：</strong>数据实时备份到云端，永不丢失</p>
                        <p>✅ <strong>实时同步：</strong>数据变化自动推送，无需手动刷新</p>
                        <p>✅ <strong>完全免费：</strong>使用Supabase免费版，无API限制</p>
                    </div>
                </div>
                
                ${status.initialized ? this.renderCloudSyncEnabled(status) : this.renderCloudSyncDisabled()}
            </div>
        `;
    },
    
    /**
     * 渲染已启用状态 (Supabase)
     */
    renderCloudSyncEnabled(status) {
        return `
            <!-- Supabase 云同步已启用 -->
            <div class="bg-white border-2 border-green-500 rounded-lg overflow-hidden mb-6">
                <div class="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-4">
                    <h3 class="font-bold text-lg flex items-center">
                        <i class="fas fa-check-circle mr-2"></i>云同步已启用
                    </h3>
                </div>
                
                <div class="p-6">
                    <!-- 🔧 v8.0.8.4: 显示配置信息 -->
                    <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                        <h4 class="font-bold text-blue-800 mb-3 flex items-center">
                            <i class="fas fa-info-circle mr-2"></i>当前配置信息
                        </h4>
                        <div class="space-y-2 text-sm">
                            <div>
                                <span class="text-gray-600">Project URL:</span>
                                <code class="ml-2 text-blue-700 font-mono text-xs">${SupabaseSync.config.url || '未知'}</code>
                            </div>
                            <div>
                                <span class="text-gray-600">API Key:</span>
                                <code class="ml-2 text-blue-700 font-mono text-xs">${SupabaseSync.config.key ? SupabaseSync.config.key.substring(0, 20) + '...' : '未知'}</code>
                            </div>
                            <p class="text-xs text-gray-500 mt-2">
                                <i class="fas fa-check-circle text-green-600 mr-1"></i>
                                配置已保存，刷新页面后自动恢复连接
                            </p>
                        </div>
                    </div>
                    
                    <!-- 状态信息 -->
                    <div class="grid grid-cols-2 gap-4 mb-6">
                        <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
                            <p class="text-xs text-gray-500 mb-1">云服务</p>
                            <p class="text-lg font-bold text-green-600">
                                <i class="fas fa-database mr-2"></i>
                                Supabase
                            </p>
                        </div>
                        
                        <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
                            <p class="text-xs text-gray-500 mb-1">实时订阅</p>
                            <p class="text-lg font-bold text-green-600">
                                <i class="fas fa-check-circle mr-2"></i>
                                已启用
                            </p>
                        </div>
                        
                        <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
                            <p class="text-xs text-gray-500 mb-1">API限制</p>
                            <p class="text-lg font-bold text-green-600">
                                <i class="fas fa-infinity mr-2"></i>
                                无限制
                            </p>
                        </div>
                        
                        <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
                            <p class="text-xs text-gray-500 mb-1">数据库</p>
                            <p class="text-lg font-bold text-blue-600">
                                <i class="fas fa-server mr-2"></i>
                                PostgreSQL
                            </p>
                        </div>
                    </div>
                    
                    ${status.lastError ? `
                        <div class="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
                            <p class="text-sm text-red-800">
                                <i class="fas fa-exclamation-triangle mr-2"></i>
                                <strong>最后错误：</strong>${status.lastError}
                            </p>
                        </div>
                    ` : ''}
                    
                    <!-- 数据统计 -->
                    <div id="cloudSyncStats" class="mb-6">
                        <div class="text-center py-4">
                            <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                            <p class="text-sm text-gray-500 mt-2">正在加载统计信息...</p>
                        </div>
                    </div>
                    
                    <!-- 操作按钮 -->
                    <div class="flex gap-3">
                        <button
                            onclick="Admin.manualCloudSync()"
                            class="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
                            ${status.syncing ? 'disabled' : ''}
                        >
                            <i class="fas fa-sync mr-2"></i>
                            ${status.syncing ? '同步中...' : '立即同步'}
                        </button>
                        
                        <button
                            onclick="Admin.viewCloudSyncLogs()"
                            class="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
                        >
                            <i class="fas fa-list mr-2"></i>同步日志
                        </button>
                        
                        <button
                            onclick="Admin.disableCloudSync()"
                            class="px-6 py-3 border-2 border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-all"
                        >
                            <i class="fas fa-times mr-2"></i>禁用云同步
                        </button>
                    </div>
                </div>
            </div>
            
            <script>
                // 加载统计信息
                (async () => {
                    const cloudStats = await SupabaseSync.getCloudStats();
                    const localData = DataManager.getData();
                    // 🔧 v8.0.8.2: 修复方法调用错误
                    const grammarLib = GrammarExerciseData.getAllExercises();
                    
                    document.getElementById('cloudSyncStats').innerHTML = \`
                        <h4 class="font-bold text-gray-800 mb-3">数据统计</h4>
                        <div class="grid grid-cols-2 gap-4">
                            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                <p class="text-xs text-blue-600 mb-1">☁️ 云端单词</p>
                                <p class="text-2xl font-bold text-blue-800">\${cloudStats.words}</p>
                            </div>
                            <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
                                <p class="text-xs text-purple-600 mb-1">☁️ 云端语法练习</p>
                                <p class="text-2xl font-bold text-purple-800">\${cloudStats.grammarExercises}</p>
                            </div>
                            <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                                <p class="text-xs text-green-600 mb-1">💾 本地单词</p>
                                <p class="text-2xl font-bold text-green-800">\${localData.words ? localData.words.length : 0}</p>
                            </div>
                            <div class="bg-orange-50 border border-orange-200 rounded-lg p-4">
                                <p class="text-xs text-orange-600 mb-1">💾 本地语法练习</p>
                                <p class="text-2xl font-bold text-orange-800">\${grammarLib ? grammarLib.length : 0}</p>
                            </div>
                        </div>
                    \`;
                })();
            </script>
        `;
    },
    
    /**
     * 渲染未启用状态
     */
    renderCloudSyncDisabled() {
        return `
            <!-- 云同步未启用 -->
            <div class="bg-white border-2 border-gray-300 rounded-lg p-6">
                <h3 class="font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-cog mr-2 text-green-600"></i>配置 Supabase 云服务
                </h3>
                
                <div class="space-y-4 mb-6">
                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-2">
                            Project URL <span class="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="supabaseUrl"
                            class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            placeholder="https://xxxxx.supabase.co"
                        />
                        <p class="text-xs text-gray-500 mt-1">
                            <i class="fas fa-info-circle mr-1"></i>
                            在 Supabase 项目的 Settings → API 中找到 Project URL
                        </p>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-2">
                            Anon Key <span class="text-red-500">*</span>
                        </label>
                        <textarea
                            id="supabaseKey"
                            rows="3"
                            class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent font-mono text-xs"
                            placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                        ></textarea>
                        <p class="text-xs text-gray-500 mt-1">
                            <i class="fas fa-info-circle mr-1"></i>
                            在 Supabase 项目的 Settings → API 中找到 <strong>anon public</strong> key（不是 service_role）
                        </p>
                    </div>
                </div>
                
                <button
                    onclick="Admin.enableCloudSync()"
                    class="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition-all font-bold"
                >
                    <i class="fas fa-cloud-upload-alt mr-2"></i>启用 Supabase 云同步
                </button>
            </div>
            
            <!-- 获取配置信息指南 -->
            <div class="mt-6 bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg">
                <h4 class="font-bold text-yellow-800 mb-3 flex items-center">
                    <i class="fas fa-question-circle mr-2"></i>如何获取 Supabase 配置？
                </h4>
                <ol class="text-sm text-yellow-700 space-y-2 ml-4">
                    <li><strong>1. 注册 Supabase 账号</strong></li>
                    <li class="ml-4">访问 <a href="https://supabase.com" target="_blank" class="underline font-bold">supabase.com</a></li>
                    <li class="ml-4">使用 GitHub 或邮箱注册（完全免费，无需信用卡）</li>
                    
                    <li class="mt-3"><strong>2. 创建项目</strong></li>
                    <li class="ml-4">点击 "New Project"</li>
                    <li class="ml-4">项目名：<code>english-learning-platform</code></li>
                    <li class="ml-4">地区选择：<strong>Singapore</strong>（离中国最近）</li>
                    <li class="ml-4">等待 1-2 分钟初始化</li>
                    
                    <li class="mt-3"><strong>3. 创建数据表</strong></li>
                    <li class="ml-4">点击 "SQL Editor" → "New query"</li>
                    <li class="ml-4">复制 <code>Supabase数据库表结构.sql</code> 的内容</li>
                    <li class="ml-4">粘贴并执行 SQL</li>
                    
                    <li class="mt-3"><strong>4. 获取配置</strong></li>
                    <li class="ml-4">进入 Settings → API</li>
                    <li class="ml-4">复制 <strong>Project URL</strong></li>
                    <li class="ml-4">复制 <strong>anon public</strong> key（不是 service_role）</li>
                    
                    <li class="mt-3"><strong>5. 启用云同步</strong></li>
                    <li class="ml-4">粘贴配置到上方输入框</li>
                    <li class="ml-4">点击"启用 Supabase 云同步"</li>
                </ol>
                
                <div class="mt-4 p-3 bg-white rounded border border-yellow-200">
                    <p class="text-xs text-yellow-800">
                        <i class="fas fa-book mr-1"></i>
                        详细教程请查看：<code>Supabase配置指南_5分钟快速开始.md</code>
                    </p>
                </div>
            </div>
            
            <!-- 常见问题 -->
            <div class="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-6">
                <h4 class="font-bold text-gray-800 mb-3 flex items-center">
                    <i class="fas fa-lightbulb mr-2 text-yellow-500"></i>常见问题
                </h4>
                <div class="space-y-3 text-sm text-gray-700">
                    <div>
                        <p class="font-bold">Q: Supabase 需要付费吗？</p>
                        <p class="ml-4 text-gray-600">A: 不需要。Supabase 提供永久免费版，500MB 数据库，<strong>无 API 限制</strong>。</p>
                    </div>
                    <div>
                        <p class="font-bold">Q: 数据安全吗？</p>
                        <p class="ml-4 text-gray-600">A: 非常安全。Supabase 基于 PostgreSQL，数据加密传输，多地域备份。</p>
                    </div>
                    <div>
                        <p class="font-bold">Q: 多设备如何同步？</p>
                        <p class="ml-4 text-gray-600">A: 在每个设备上配置相同的 Supabase 凭证，数据实时同步。</p>
                    </div>
                    <div>
                        <p class="font-bold">Q: 为什么选择 Supabase？</p>
                        <p class="ml-4 text-gray-600">A: ✅ 完全免费、✅ 无 API 限制、✅ 实时订阅、✅ PostgreSQL 数据库。</p>
                    </div>
                </div>
            </div>
        `;
    },
    
    /**
     * 启用云同步 (Supabase)
     */
    async enableCloudSync() {
        const url = document.getElementById('supabaseUrl').value.trim();
        const key = document.getElementById('supabaseKey').value.trim();
        
        // 验证输入
        if (!url || !key) {
            alert('❌ 请填写完整的配置信息');
            return;
        }
        
        // 验证URL格式
        if (!url.startsWith('https://') || !url.includes('.supabase.co')) {
            alert('❌ Project URL 格式错误\n\n应该类似于：https://xxxxx.supabase.co');
            return;
        }
        
        // 验证Key格式
        if (!key.startsWith('eyJ')) {
            alert('❌ Anon Key 格式错误\n\n应该以 eyJ 开头的长字符串');
            return;
        }
        
        // 显示加载动画
        Utils.showModal(`
            <div class="p-8 text-center">
                <div class="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
                <h3 class="text-xl font-bold text-gray-800 mb-2">正在初始化 Supabase 云同步...</h3>
                <p class="text-gray-600">测试连接中，请稍候...</p>
            </div>
        `);
        
        try {
            // 初始化 Supabase
            const result = await SupabaseSync.init(url, key);
            
            Utils.closeModal();
            
            if (result.success) {
                // 启用实时订阅
                SupabaseSync.enableRealtimeSync();
                
                // 显示成功消息
                Utils.showModal(`
                    <div class="p-8">
                        <div class="text-center mb-6">
                            <div class="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                                <i class="fas fa-check text-green-600 text-3xl"></i>
                            </div>
                            <h3 class="text-2xl font-bold text-gray-800 mb-2">✅ Supabase 云同步已启用！</h3>
                            <p class="text-gray-600">数据将实时同步到云端</p>
                        </div>
                        
                        <div class="bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-500 p-4 mb-6">
                            <h4 class="font-bold text-blue-800 mb-2">
                                <i class="fas fa-rocket mr-2"></i>新功能已启用
                            </h4>
                            <ul class="text-sm text-blue-700 space-y-1">
                                <li>✅ 实时订阅：数据变化自动推送</li>
                                <li>✅ 无限API：无任何调用限制</li>
                                <li>✅ 自动同步：多设备实时同步</li>
                                <li>✅ 永久免费：500MB数据库</li>
                            </ul>
                        </div>
                        
                        <button
                            onclick="Utils.closeModal(); Admin.navigateTo('cloud-sync');"
                            class="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
                        >
                            <i class="fas fa-check mr-2"></i>开始使用
                        </button>
                    </div>
                `);
            } else {
                alert(`❌ Supabase 连接失败：${result.error}\n\n请检查：\n1. Project URL 是否正确\n2. Anon Key 是否正确\n3. 数据表是否已创建`);
            }
        } catch (error) {
            Utils.closeModal();
            alert(`❌ 启用失败：${error.message}`);
        }
    },
    
    /**
     * 禁用云同步 (Supabase)
     */
    disableCloudSync() {
        if (!confirm('⚠️ 确定要禁用 Supabase 云同步吗？\n\n本地数据不会删除，但将停止实时同步。')) {
            return;
        }
        
        // 禁用实时订阅
        SupabaseSync.disableRealtimeSync();
        // 清除配置
        localStorage.removeItem('supabase_config');
        SupabaseSync.isInitialized = false;
        
        alert('✅ Supabase 云同步已禁用');
        this.navigateTo('cloud-sync');
    },
    
    /**
     * 手动触发云同步 (Supabase)
     */
    async manualCloudSync() {
        Utils.showModal(`
            <div class="p-8 text-center">
                <div class="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
                <h3 class="text-xl font-bold text-gray-800 mb-2">正在同步到 Supabase...</h3>
                <p class="text-gray-600">上传本地数据 + 下载云端数据</p>
            </div>
        `);
        
        try {
            const startTime = Date.now();
            const result = await SupabaseSync.syncAll();
            const duration = ((Date.now() - startTime) / 1000).toFixed(2);
            
            Utils.closeModal();
            
            if (result.success) {
                Utils.showModal(`
                    <div class="p-8">
                        <div class="text-center mb-6">
                            <div class="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                                <i class="fas fa-check text-green-600 text-3xl"></i>
                            </div>
                            <h3 class="text-2xl font-bold text-gray-800 mb-2">✅ 同步完成！</h3>
                        </div>
                        
                        <div class="grid grid-cols-2 gap-4 mb-6">
                            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                <p class="text-xs text-blue-600 mb-1">⬆️ 上传单词</p>
                                <p class="text-2xl font-bold text-blue-800">${result.results.words.uploaded}</p>
                            </div>
                            <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                                <p class="text-xs text-green-600 mb-1">⬇️ 下载单词</p>
                                <p class="text-2xl font-bold text-green-800">${result.results.words.downloaded}</p>
                            </div>
                            <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
                                <p class="text-xs text-purple-600 mb-1">⬆️ 上传练习</p>
                                <p class="text-2xl font-bold text-purple-800">${result.results.grammarExercises.uploaded}</p>
                            </div>
                            <div class="bg-orange-50 border border-orange-200 rounded-lg p-4">
                                <p class="text-xs text-orange-600 mb-1">⬇️ 下载练习</p>
                                <p class="text-2xl font-bold text-orange-800">${result.results.grammarExercises.downloaded}</p>
                            </div>
                        </div>
                        
                        ${result.results.errors.length > 0 ? `
                            <div class="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6">
                                <p class="text-sm font-bold text-yellow-800 mb-2">⚠️ 部分错误</p>
                                <div class="text-xs text-yellow-700 space-y-1">
                                    ${result.results.errors.map(e => `<p>• ${e}</p>`).join('')}
                                </div>
                            </div>
                        ` : ''}
                        
                        <div class="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
                            <p class="text-sm text-gray-700">
                                <i class="fas fa-clock mr-2"></i>
                                耗时: <strong>${duration} 秒</strong>
                            </p>
                        </div>
                        
                        <button
                            onclick="Utils.closeModal(); Admin.navigateTo('cloud-sync');"
                            class="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
                        >
                            <i class="fas fa-check mr-2"></i>确定
                        </button>
                    </div>
                `);
            } else {
                alert(`❌ 同步失败：${result.error}`);
            }
        } catch (error) {
            Utils.closeModal();
            alert(`❌ 同步失败：${error.message}`);
        }
    },
    
    /**
     * 查看同步状态 (Supabase)
     */
    async viewCloudSyncLogs() {
        Utils.showModal(`
            <div class="p-8 text-center">
                <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                <p class="text-gray-600">加载中...</p>
            </div>
        `);
        
        const cloudStats = await SupabaseSync.getCloudStats();
        const localData = DataManager.getData();
        // 🔧 v8.0.8.2: 修复方法调用错误
        const grammarLib = GrammarExerciseData.getAllExercises();
        
        Utils.showModal(`
            <div class="p-6 max-w-2xl">
                <h3 class="text-2xl font-bold text-gray-800 mb-6">
                    <i class="fas fa-chart-bar text-blue-500 mr-2"></i>Supabase 同步状态
                </h3>
                
                <div class="space-y-3">
                    <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                        <p class="text-sm text-green-600">连接状态</p>
                        <p class="font-bold text-green-800">
                            <i class="fas fa-check-circle mr-2"></i>已连接
                        </p>
                    </div>
                    
                    <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <p class="text-sm text-blue-600">实时订阅</p>
                        <p class="font-bold text-blue-800">
                            <i class="fas fa-broadcast-tower mr-2"></i>${SupabaseSync.realtimeChannel ? '已启用' : '未启用'}
                        </p>
                    </div>
                    
                    <div class="grid grid-cols-2 gap-3">
                        <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
                            <p class="text-xs text-gray-600 mb-1">云端单词</p>
                            <p class="text-xl font-bold text-gray-800">${cloudStats.words}</p>
                        </div>
                        <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
                            <p class="text-xs text-gray-600 mb-1">本地单词</p>
                            <p class="text-xl font-bold text-gray-800">${localData.words ? localData.words.length : 0}</p>
                        </div>
                        <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
                            <p class="text-xs text-gray-600 mb-1">云端练习</p>
                            <p class="text-xl font-bold text-gray-800">${cloudStats.grammarExercises}</p>
                        </div>
                        <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
                            <p class="text-xs text-gray-600 mb-1">本地练习</p>
                            <p class="text-xl font-bold text-gray-800">${grammarLib ? grammarLib.length : 0}</p>
                        </div>
                    </div>
                    
                    ${SupabaseSync.lastError ? `
                        <div class="bg-red-50 border border-red-200 rounded-lg p-4">
                            <p class="text-sm text-red-600">最后错误</p>
                            <p class="font-bold text-red-800">${SupabaseSync.lastError}</p>
                        </div>
                    ` : ''}
                    
                    <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
                        <p class="text-sm text-purple-600">API 限制</p>
                        <p class="font-bold text-purple-800">
                            <i class="fas fa-infinity mr-2"></i>无限制
                        </p>
                    </div>
                </div>
                
                <div class="mt-6 text-center">
                    <button
                        onclick="Utils.closeModal()"
                        class="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
                    >
                        关闭
                    </button>
                </div>
            </div>
        `);
    },
    
    /**
     * 🆕 v8.0.8: 开始准确性检测
     */
    async startAccuracyCheck() {
        // 检查API密钥
        if (!AIService.hasApiKey()) {
            Utils.showModal(`
                <div class="p-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">
                        <i class="fas fa-exclamation-triangle text-yellow-500 mr-2"></i>未配置AI API密钥
                    </h3>
                    <p class="text-gray-700 mb-4">
                        准确性检测需要使用AI服务。请先在"系统设置"中配置智谱AI API密钥。
                    </p>
                    <div class="flex justify-end space-x-3">
                        <button
                            onclick="Utils.closeModal()"
                            class="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                        >
                            取消
                        </button>
                        <button
                            onclick="Utils.closeModal(); Admin.navigateTo('settings')"
                            class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                        >
                            前往设置
                        </button>
                    </div>
                </div>
            `);
            return;
        }
        
        const data = DataManager.getData();
        const words = data.words || [];
        
        if (words.length === 0) {
            alert('❌ 没有单词数据');
            return;
        }
        
        // 询问检测范围
        Utils.showModal(`
            <div class="p-6">
                <h3 class="text-xl font-bold text-gray-800 mb-4">
                    <i class="fas fa-microscope text-blue-500 mr-2"></i>准确性检测
                </h3>
                <p class="text-gray-700 mb-4">
                    准确性检测将使用AI分析每个单词的数据准确性，包括：
                </p>
                <ul class="list-disc list-inside text-sm text-gray-600 mb-4 space-y-1">
                    <li>🔤 音标是否正确</li>
                    <li>📝 释义是否准确</li>
                    <li>📖 例句是否包含该单词</li>
                    <li>🎯 词性是否一致</li>
                    <li>🔄 释义与例句是否匹配</li>
                </ul>
                <div class="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-4">
                    <p class="text-sm text-yellow-700">
                        <i class="fas fa-info-circle mr-2"></i>
                        <strong>注意：</strong>检测${words.length}个单词大约需要${Math.ceil(words.length * 0.5 / 60)}分钟，消耗约${words.length * 2}个API tokens
                    </p>
                </div>
                <div class="flex justify-end space-x-3">
                    <button
                        onclick="Utils.closeModal()"
                        class="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    >
                        取消
                    </button>
                    <button
                        onclick="Admin.runAccuracyCheck()"
                        class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                        <i class="fas fa-play mr-2"></i>开始检测
                    </button>
                </div>
            </div>
        `);
    },
    
    /**
     * 🆕 v8.0.8: 执行准确性检测
     */
    async runAccuracyCheck() {
        const data = DataManager.getData();
        const words = data.words || [];
        
        // 显示进度
        Utils.showModal(`
            <div class="p-6">
                <h3 class="text-xl font-bold text-gray-800 mb-4">
                    <i class="fas fa-spinner fa-spin text-blue-500 mr-2"></i>正在检测准确性...
                </h3>
                <div class="mb-4">
                    <div class="flex justify-between text-sm text-gray-600 mb-2">
                        <span>检测进度</span>
                        <span id="accuracyProgress">0 / ${words.length}</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-4">
                        <div id="accuracyProgressBar" class="bg-blue-500 h-4 rounded-full transition-all" style="width: 0%"></div>
                    </div>
                </div>
                <p id="accuracyCurrentWord" class="text-sm text-gray-600">准备开始...</p>
                <p class="text-xs text-gray-500 mt-4">
                    <i class="fas fa-clock mr-1"></i>预计需要 ${Math.ceil(words.length * 0.5 / 60)} 分钟
                </p>
            </div>
        `);
        
        try {
            const results = await AIService.checkWordsAccuracy(words, (checked, total, currentWord) => {
                const progress = Math.round((checked / total) * 100);
                document.getElementById('accuracyProgress').textContent = `${checked} / ${total}`;
                document.getElementById('accuracyProgressBar').style.width = `${progress}%`;
                document.getElementById('accuracyCurrentWord').textContent = `正在检测: ${currentWord}`;
            });
            
            // 显示结果
            this.showAccuracyResults(results);
            
        } catch (error) {
            Utils.closeModal();
            alert(`❌ 检测失败: ${error.message}`);
        }
    },
    
    /**
     * 🆕 v8.0.8: 显示准确性检测结果
     */
    showAccuracyResults(results) {
        const totalIssues = results.issues.phoneticErrors.length + 
                           results.issues.meaningErrors.length + 
                           results.issues.exampleErrors.length + 
                           results.issues.partOfSpeechErrors.length + 
                           results.issues.consistencyErrors.length;
        
        const accuracyScore = Math.round((1 - totalIssues / (results.total * 5)) * 100);
        
        const modalContent = `
            <div class="p-6 max-w-4xl">
                <h3 class="text-2xl font-bold text-gray-800 mb-6">
                    <i class="fas fa-microscope text-blue-500 mr-2"></i>准确性检测报告
                </h3>
                
                <!-- 准确性评分 -->
                <div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-6 border-2 border-blue-200">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-sm text-gray-600 mb-1">数据准确性评分</p>
                            <div class="flex items-baseline">
                                <span class="text-5xl font-bold ${
                                    accuracyScore >= 90 ? 'text-green-600' :
                                    accuracyScore >= 70 ? 'text-blue-600' :
                                    accuracyScore >= 50 ? 'text-yellow-600' : 'text-red-600'
                                }">${accuracyScore}</span>
                                <span class="text-2xl text-gray-600 ml-2">/ 100</span>
                            </div>
                            <p class="text-xs text-gray-500 mt-2">
                                ${accuracyScore >= 90 ? '✅ 优秀 - 数据准确性很高' :
                                  accuracyScore >= 70 ? '👍 良好 - 大部分数据准确' :
                                  accuracyScore >= 50 ? '⚠️ 一般 - 建议纠正错误' : '❌ 较差 - 强烈建议纠正'}
                            </p>
                        </div>
                        <div class="text-right">
                            <p class="text-sm text-gray-600 mb-1">检测概览</p>
                            <p class="text-3xl font-bold text-gray-800">${results.checked}</p>
                            <p class="text-xs text-gray-500 mt-1">个单词</p>
                        </div>
                    </div>
                    
                    <div class="mt-4 h-4 bg-gray-200 rounded-full overflow-hidden">
                        <div class="h-full ${
                            accuracyScore >= 90 ? 'bg-green-500' :
                            accuracyScore >= 70 ? 'bg-blue-500' :
                            accuracyScore >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                        }" style="width: ${accuracyScore}%; transition: width 1s ease-out;"></div>
                    </div>
                </div>
                
                <!-- 问题统计 -->
                <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                    ${this.renderIssueCard('音标错误', results.issues.phoneticErrors.length, 'volume-up', 'red')}
                    ${this.renderIssueCard('释义错误', results.issues.meaningErrors.length, 'book', 'orange')}
                    ${this.renderIssueCard('例句错误', results.issues.exampleErrors.length, 'quote-left', 'yellow')}
                    ${this.renderIssueCard('词性不一致', results.issues.partOfSpeechErrors.length, 'tag', 'purple')}
                    ${this.renderIssueCard('释义例句不匹配', results.issues.consistencyErrors.length, 'exchange-alt', 'pink')}
                </div>
                
                <!-- 问题总结 -->
                ${totalIssues > 0 ? `
                    <div class="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4 mb-6">
                        <h4 class="font-bold text-yellow-800 mb-2">
                            <i class="fas fa-exclamation-triangle mr-2"></i>发现 ${totalIssues} 个准确性问题
                        </h4>
                        <p class="text-sm text-yellow-700">
                            建议使用AI自动纠错功能修正这些问题
                        </p>
                    </div>
                ` : `
                    <div class="bg-green-50 border-2 border-green-200 rounded-lg p-4 mb-6">
                        <h4 class="font-bold text-green-800 mb-2">
                            <i class="fas fa-check-circle mr-2"></i>恭喜！未发现准确性问题
                        </h4>
                        <p class="text-sm text-green-700">所有单词数据准确，无需纠正</p>
                    </div>
                `}
                
                <!-- 详细问题列表 -->
                ${this.renderAccuracyIssues(results.issues)}
                
                <!-- 操作按钮 -->
                <div class="flex justify-end space-x-3 mt-6">
                    <button
                        onclick="Admin.exportAccuracyReport(${JSON.stringify(results).replace(/"/g, '&quot;')})"
                        class="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
                    >
                        <i class="fas fa-download mr-2"></i>导出报告
                    </button>
                    ${totalIssues > 0 ? `
                        <button
                            onclick="Admin.startAutoCorrection(${JSON.stringify(results).replace(/"/g, '&quot;')})"
                            class="px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
                        >
                            <i class="fas fa-magic mr-2"></i>AI自动纠错 (${totalIssues}个问题)
                        </button>
                    ` : ''}
                    <button
                        onclick="Utils.closeModal()"
                        class="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all"
                    >
                        关闭
                    </button>
                </div>
            </div>
        `;
        
        Utils.showModal(modalContent);
    },
    
    /**
     * 🆕 v8.0.8: 渲染准确性问题详情
     */
    renderAccuracyIssues(issues) {
        let html = '<div class="space-y-4">';
        
        // 音标错误
        if (issues.phoneticErrors.length > 0) {
            html += `
                <details class="border border-red-200 rounded-lg overflow-hidden">
                    <summary class="bg-red-50 px-4 py-3 cursor-pointer hover:bg-red-100 transition-colors">
                        <span class="font-bold text-red-800">
                            <i class="fas fa-volume-up mr-2"></i>音标错误 (${issues.phoneticErrors.length})
                        </span>
                    </summary>
                    <div class="px-4 py-3 border-t border-red-200 max-h-60 overflow-y-auto">
                        <div class="space-y-2">
                            ${issues.phoneticErrors.slice(0, 20).map(item => `
                                <p class="text-sm text-gray-600">
                                    • <strong>${item.word.word}</strong>: ${item.issue}
                                    ${item.suggestion ? `<br><span class="text-green-600 ml-4">→ 建议: ${item.suggestion}</span>` : ''}
                                </p>
                            `).join('')}
                            ${issues.phoneticErrors.length > 20 ? `<p class="text-sm text-gray-400">... 还有 ${issues.phoneticErrors.length - 20} 个</p>` : ''}
                        </div>
                    </div>
                </details>
            `;
        }
        
        // 释义错误
        if (issues.meaningErrors.length > 0) {
            html += `
                <details class="border border-orange-200 rounded-lg overflow-hidden">
                    <summary class="bg-orange-50 px-4 py-3 cursor-pointer hover:bg-orange-100 transition-colors">
                        <span class="font-bold text-orange-800">
                            <i class="fas fa-book mr-2"></i>释义错误 (${issues.meaningErrors.length})
                        </span>
                    </summary>
                    <div class="px-4 py-3 border-t border-orange-200 max-h-60 overflow-y-auto">
                        <div class="space-y-2">
                            ${issues.meaningErrors.slice(0, 20).map(item => `
                                <p class="text-sm text-gray-600">
                                    • <strong>${item.word.word}</strong>: ${item.issue}
                                    ${item.suggestion ? `<br><span class="text-green-600 ml-4">→ 建议: ${item.suggestion}</span>` : ''}
                                </p>
                            `).join('')}
                            ${issues.meaningErrors.length > 20 ? `<p class="text-sm text-gray-400">... 还有 ${issues.meaningErrors.length - 20} 个</p>` : ''}
                        </div>
                    </div>
                </details>
            `;
        }
        
        // 例句错误
        if (issues.exampleErrors.length > 0) {
            html += `
                <details class="border border-yellow-200 rounded-lg overflow-hidden">
                    <summary class="bg-yellow-50 px-4 py-3 cursor-pointer hover:bg-yellow-100 transition-colors">
                        <span class="font-bold text-yellow-800">
                            <i class="fas fa-quote-left mr-2"></i>例句错误 (${issues.exampleErrors.length})
                        </span>
                    </summary>
                    <div class="px-4 py-3 border-t border-yellow-200 max-h-60 overflow-y-auto">
                        <div class="space-y-2">
                            ${issues.exampleErrors.slice(0, 20).map(item => `
                                <p class="text-sm text-gray-600">
                                    • <strong>${item.word.word}</strong>: ${item.issue}
                                    ${item.suggestion ? `<br><span class="text-green-600 ml-4">→ 建议: ${item.suggestion}</span>` : ''}
                                </p>
                            `).join('')}
                            ${issues.exampleErrors.length > 20 ? `<p class="text-sm text-gray-400">... 还有 ${issues.exampleErrors.length - 20} 个</p>` : ''}
                        </div>
                    </div>
                </details>
            `;
        }
        
        // 一致性错误
        if (issues.consistencyErrors.length > 0) {
            html += `
                <details class="border border-pink-200 rounded-lg overflow-hidden">
                    <summary class="bg-pink-50 px-4 py-3 cursor-pointer hover:bg-pink-100 transition-colors">
                        <span class="font-bold text-pink-800">
                            <i class="fas fa-exchange-alt mr-2"></i>释义例句不匹配 (${issues.consistencyErrors.length})
                        </span>
                    </summary>
                    <div class="px-4 py-3 border-t border-pink-200 max-h-60 overflow-y-auto">
                        <div class="space-y-2">
                            ${issues.consistencyErrors.slice(0, 20).map(item => `
                                <p class="text-sm text-gray-600">
                                    • <strong>${item.word.word}</strong>: ${item.issue}
                                </p>
                            `).join('')}
                            ${issues.consistencyErrors.length > 20 ? `<p class="text-sm text-gray-400">... 还有 ${issues.consistencyErrors.length - 20} 个</p>` : ''}
                        </div>
                    </div>
                </details>
            `;
        }
        
        html += '</div>';
        return html;
    },
    
    /**
     * 🆕 v8.0.8: 开始AI自动纠错
     */
    async startAutoCorrection(results) {
        Utils.showModal(`
            <div class="p-6">
                <h3 class="text-xl font-bold text-gray-800 mb-4">
                    <i class="fas fa-magic text-blue-500 mr-2"></i>AI自动纠错
                </h3>
                <p class="text-gray-700 mb-4">
                    AI将自动修正以下问题：
                </p>
                <ul class="list-disc list-inside text-sm text-gray-600 mb-4 space-y-1">
                    ${results.issues.phoneticErrors.length > 0 ? `<li>音标错误: ${results.issues.phoneticErrors.length}个</li>` : ''}
                    ${results.issues.meaningErrors.length > 0 ? `<li>释义错误: ${results.issues.meaningErrors.length}个</li>` : ''}
                    ${results.issues.exampleErrors.length > 0 ? `<li>例句错误: ${results.issues.exampleErrors.length}个</li>` : ''}
                    ${results.issues.consistencyErrors.length > 0 ? `<li>一致性问题: ${results.issues.consistencyErrors.length}个</li>` : ''}
                </ul>
                <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
                    <p class="text-sm text-blue-700">
                        <i class="fas fa-info-circle mr-2"></i>
                        <strong>提示：</strong>纠正后可以预览修改，确认无误后再保存
                    </p>
                </div>
                <div class="flex justify-end space-x-3">
                    <button
                        onclick="Utils.closeModal()"
                        class="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    >
                        取消
                    </button>
                    <button
                        onclick="Admin.runAutoCorrection(${JSON.stringify(results).replace(/"/g, '&quot;')})"
                        class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                        <i class="fas fa-play mr-2"></i>开始纠错
                    </button>
                </div>
            </div>
        `);
    },
    
    /**
     * 🆕 v8.0.8: 执行自动纠错
     */
    async runAutoCorrection(results) {
        // 显示进度
        Utils.showModal(`
            <div class="p-6">
                <h3 class="text-xl font-bold text-gray-800 mb-4">
                    <i class="fas fa-spinner fa-spin text-blue-500 mr-2"></i>正在自动纠错...
                </h3>
                <p class="text-sm text-gray-600">AI正在修正数据错误，请稍候...</p>
            </div>
        `);
        
        try {
            const data = DataManager.getData();
            const corrections = [];
            
            // 收集所有需要纠正的单词
            for (const detail of results.details) {
                if (!detail.overallCorrect) {
                    const word = data.words.find(w => w.id === detail.id);
                    if (word) {
                        const corrected = await AIService.correctWordErrors(word, detail);
                        corrections.push({
                            original: word,
                            corrected: corrected,
                            changes: this.findChanges(word, corrected)
                        });
                    }
                }
            }
            
            // 显示预览
            this.showCorrectionPreview(corrections);
            
        } catch (error) {
            Utils.closeModal();
            alert(`❌ 纠错失败: ${error.message}`);
        }
    },
    
    /**
     * 🆕 v8.0.8: 查找修改内容
     */
    findChanges(original, corrected) {
        const changes = [];
        
        if (original.phonetic !== corrected.phonetic) {
            changes.push({
                field: '音标',
                old: original.phonetic,
                new: corrected.phonetic
            });
        }
        
        if (original.chineseMeaning !== corrected.chineseMeaning) {
            changes.push({
                field: '释义',
                old: original.chineseMeaning,
                new: corrected.chineseMeaning
            });
        }
        
        if (original.exampleSentence !== corrected.exampleSentence) {
            changes.push({
                field: '例句',
                old: original.exampleSentence,
                new: corrected.exampleSentence
            });
        }
        
        if (original.partOfSpeech !== corrected.partOfSpeech) {
            changes.push({
                field: '词性',
                old: original.partOfSpeech,
                new: corrected.partOfSpeech
            });
        }
        
        return changes;
    },
    
    /**
     * 🆕 v8.0.8: 显示纠错预览
     */
    showCorrectionPreview(corrections) {
        const modalContent = `
            <div class="p-6 max-w-5xl max-h-screen overflow-y-auto">
                <h3 class="text-2xl font-bold text-gray-800 mb-6">
                    <i class="fas fa-eye text-blue-500 mr-2"></i>纠错预览
                </h3>
                
                <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                    <p class="text-sm text-blue-700">
                        <i class="fas fa-info-circle mr-2"></i>
                        共有 ${corrections.length} 个单词被修正，请仔细检查后确认保存
                    </p>
                </div>
                
                <div class="space-y-4 mb-6">
                    ${corrections.slice(0, 50).map((item, index) => `
                        <div class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                            <h4 class="font-bold text-gray-800 mb-2">
                                ${index + 1}. ${item.corrected.word}
                            </h4>
                            <div class="space-y-2">
                                ${item.changes.map(change => `
                                    <div class="text-sm">
                                        <span class="font-medium text-gray-700">${change.field}:</span>
                                        <div class="ml-4">
                                            <p class="text-red-600 line-through">❌ ${change.old || '(空)'}</p>
                                            <p class="text-green-600">✅ ${change.new || '(空)'}</p>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                    ${corrections.length > 50 ? `<p class="text-sm text-gray-400 text-center">... 还有 ${corrections.length - 50} 个单词</p>` : ''}
                </div>
                
                <div class="flex justify-end space-x-3">
                    <button
                        onclick="Utils.closeModal()"
                        class="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    >
                        取消
                    </button>
                    <button
                        onclick="Admin.applyCorrectionsSave(${JSON.stringify(corrections).replace(/"/g, '&quot;')})"
                        class="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                    >
                        <i class="fas fa-save mr-2"></i>确认保存 (${corrections.length}个修改)
                    </button>
                </div>
            </div>
        `;
        
        Utils.showModal(modalContent);
    },
    
    /**
     * 🆕 v8.0.8: 应用并保存纠正
     */
    applyCorrectionsSave(corrections) {
        try {
            const data = DataManager.getData();
            
            // 应用所有修正
            corrections.forEach(item => {
                const wordIndex = data.words.findIndex(w => w.id === item.original.id);
                if (wordIndex !== -1) {
                    data.words[wordIndex] = item.corrected;
                }
            });
            
            // 保存数据
            DataManager.saveData(data);
            
            Utils.closeModal();
            Utils.showModal(`
                <div class="p-6">
                    <h3 class="text-xl font-bold text-green-600 mb-4">
                        <i class="fas fa-check-circle mr-2"></i>纠错完成！
                    </h3>
                    <p class="text-gray-700 mb-4">
                        已成功修正 ${corrections.length} 个单词的数据错误
                    </p>
                    <div class="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
                        <p class="text-sm text-green-700">
                            <i class="fas fa-info-circle mr-2"></i>
                            数据已自动同步到云端（如果已配置Supabase）
                        </p>
                    </div>
                    <div class="flex justify-end">
                        <button
                            onclick="Utils.closeModal(); Admin.navigateTo('content-manage')"
                            class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                        >
                            返回内容管理
                        </button>
                    </div>
                </div>
            `);
            
        } catch (error) {
            alert(`❌ 保存失败: ${error.message}`);
        }
    },
    
    /**
     * 🆕 v8.0.8: 导出准确性报告
     */
    exportAccuracyReport(results) {
        try {
            const report = {
                检测时间: new Date().toLocaleString('zh-CN'),
                总单词数: results.total,
                检测完成数: results.checked,
                准确性评分: Math.round((1 - (results.issues.phoneticErrors.length + results.issues.meaningErrors.length + results.issues.exampleErrors.length + results.issues.consistencyErrors.length) / (results.total * 5)) * 100),
                问题统计: {
                    音标错误: results.issues.phoneticErrors.length,
                    释义错误: results.issues.meaningErrors.length,
                    例句错误: results.issues.exampleErrors.length,
                    词性不一致: results.issues.partOfSpeechErrors.length,
                    释义例句不匹配: results.issues.consistencyErrors.length
                },
                详细问题: results.details.filter(d => !d.overallCorrect)
            };
            
            const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `准确性检测报告_${new Date().toISOString().slice(0,10)}.json`;
            a.click();
            URL.revokeObjectURL(url);
            
            alert('✅ 报告已导出');
            
        } catch (error) {
            alert(`❌ 导出失败: ${error.message}`);
        }
    }
};

// 暴露到全局
window.Admin = Admin;

console.log('✅ Admin 模块已加载 - v6.2 独立管理员界面');
