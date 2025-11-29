// 认证模块 - Authentication Module

const Auth = {
    // 当前登录用户
    currentUser: null,
    
    // 初始化标记（防止重复初始化）
    _initialized: false,
    
    // 初始化
    init() {
        // ✅ v5.2.4: 防止重复初始化
        if (this._initialized) {
            console.log('⚠️ Auth 已初始化，跳过重复初始化');
            return;
        }
        
        console.log('🔐 Auth 模块初始化...');
        
        // 检查是否有已登录用户
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            console.log('✅ 恢复登录状态:', this.currentUser.username);
        }
        
        this._initialized = true;
    },
    
    // 🔧 v8.1.2: 登录（优先从 Supabase 验证密码）
    async login(username, password, role) {
        try {
            // 🔧 v8.1.2: 优先从 Supabase 验证（包含密码）
            if (typeof SupabaseSync !== 'undefined' && SupabaseSync.isInitialized) {
                console.log('🔵 v8.1.2: 从 Supabase 验证用户...');
                const result = await SupabaseSync.findUserByUsername(username);
                
                if (result.success && result.user) {
                    const user = result.user;
                    console.log('✅ 找到用户：', username);
                    
                    // 验证角色
                    if (user.role !== role) {
                        console.log('❌ 角色不匹配');
                        return { success: false, message: '用户名或密码错误' };
                    }
                    
                    // ✅ v8.1.2: 直接验证云端密码
                    if (user.password === password) {
                        console.log('✅ 密码验证成功');
                        this.currentUser = user;
                        localStorage.setItem('currentUser', JSON.stringify(user));
                        return { success: true, user };
                    } else {
                        console.log('❌ 密码验证失败');
                        return { success: false, message: '用户名或密码错误' };
                    }
                } else {
                    console.log('⚠️ 云端未找到用户，尝试本地验证...');
                }
            }
            
            // 本地验证（兼容模式或 Supabase 未初始化）
            console.log('🔵 使用本地验证...');
            const data = DataManager.getData();
            const user = data.users.find(u => 
                u.username === username && 
                u.password === password && 
                u.role === role
            );
            
            if (user) {
                console.log('✅ 本地验证成功');
                this.currentUser = user;
                localStorage.setItem('currentUser', JSON.stringify(user));
                
                // ✅ v8.1.2: 同步到云端（如果云端没有）
                if (typeof SupabaseSync !== 'undefined' && SupabaseSync.isInitialized) {
                    console.log('📤 同步用户到云端...');
                    await SupabaseSync.uploadUser(user);
                }
                
                return { success: true, user };
            } else {
                console.log('❌ 本地验证失败');
                return { success: false, message: '用户名或密码错误' };
            }
        } catch (error) {
            console.error('❌ 登录失败：', error);
            return { success: false, message: '登录失败，请稍后重试' };
        }
    },
    
    // 登出
    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
    },
    
    // 检查是否已登录
    isLoggedIn() {
        return this.currentUser !== null;
    },
    
    // 获取当前用户
    getCurrentUser() {
        return this.currentUser;
    },
    
    // 检查是否是教师
    isTeacher() {
        return this.currentUser && this.currentUser.role === 'teacher';
    },
    
    // 检查是否是学生
    isStudent() {
        return this.currentUser && this.currentUser.role === 'student';
    },
    
    // 检查是否是管理员
    isAdmin() {
        return this.currentUser && this.currentUser.role === 'admin';
    },
    
    // 检查是否有管理员权限（管理员或教师管理员）
    hasAdminPermission() {
        return this.currentUser && this.currentUser.role === 'admin';
    },
    
    // 渲染登录页面
    renderLoginPage() {
        return `
            <div class="min-h-screen flex items-center justify-center login-page-bg subtle-pattern">
                <!-- 登录卡片 -->
                <div class="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md fade-in relative z-10">
                    <!-- Logo -->
                    <div class="text-center mb-8">
                        <div class="inline-block p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4">
                            <i class="fas fa-graduation-cap text-white text-4xl"></i>
                        </div>
                        <h1 class="text-3xl font-bold text-gray-800">E.H英语学习平台</h1>
                        <p class="text-gray-500 mt-2">E.H English Learning Platform</p>
                    </div>
                    
                    <!-- Role Tabs -->
                    <div class="grid grid-cols-3 gap-2 mb-6 bg-gray-100 p-1 rounded-lg">
                        <button 
                            class="py-2 px-3 rounded-lg font-medium transition-all duration-300 role-tab active text-sm"
                            data-role="student"
                            onclick="Auth.switchRole('student')"
                        >
                            <i class="fas fa-user-graduate mr-1"></i>学生
                        </button>
                        <button 
                            class="py-2 px-3 rounded-lg font-medium transition-all duration-300 role-tab text-sm"
                            data-role="teacher"
                            onclick="Auth.switchRole('teacher')"
                        >
                            <i class="fas fa-chalkboard-teacher mr-1"></i>教师
                        </button>
                        <button 
                            class="py-2 px-3 rounded-lg font-medium transition-all duration-300 role-tab text-sm"
                            data-role="admin"
                            onclick="Auth.switchRole('admin')"
                        >
                            <i class="fas fa-user-shield mr-1"></i>管理员
                        </button>
                    </div>
                    
                    <!-- Login Form -->
                    <form id="loginForm" class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                <i class="fas fa-user mr-2"></i>用户名
                            </label>
                            <input 
                                type="text" 
                                id="username" 
                                required
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                placeholder="请输入用户名"
                            >
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                <i class="fas fa-lock mr-2"></i>密码
                            </label>
                            <input 
                                type="password" 
                                id="password" 
                                required
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                placeholder="请输入密码"
                            >
                        </div>
                        
                        <div id="loginError" class="hidden text-red-500 text-sm text-center py-2 bg-red-50 rounded-lg">
                            用户名或密码错误
                        </div>
                        
                        <button 
                            type="submit" 
                            class="w-full btn-primary text-white py-3 rounded-lg font-medium"
                        >
                            <i class="fas fa-sign-in-alt mr-2"></i>登录
                        </button>
                    </form>
                    
                    <!-- Register Link -->
                    <div class="mt-6 text-center">
                        <p class="text-gray-600">
                            还没有账号？
                            <button 
                                onclick="Auth.showRegisterPage()"
                                class="text-blue-600 hover:text-blue-700 font-medium transition-colors"
                            >
                                立即注册
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        `;
    },
    
    // 切换角色标签
    switchRole(role) {
        const tabs = document.querySelectorAll('.role-tab');
        tabs.forEach(tab => {
            if (tab.dataset.role === role) {
                tab.classList.add('active', 'bg-white', 'shadow', 'text-blue-600');
                tab.classList.remove('text-gray-600');
            } else {
                tab.classList.remove('active', 'bg-white', 'shadow', 'text-blue-600');
                tab.classList.add('text-gray-600');
            }
        });
    },
    
    // 处理登录
    async handleLogin(event) {
        event.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const role = document.querySelector('.role-tab.active').dataset.role;
        
        const result = await this.login(username, password, role);  // ✅ 添加 await
        
        if (result.success) {
            // 🔧 v8.0.8.6: 登录成功，跳转到对应页面（异步）
            if (role === 'student') {
                await App.showStudentDashboard();
            } else {
                // 教师和管理员都进入教师端界面
                await App.showTeacherDashboard();
            }
        } else {
            // 显示错误信息
            const errorDiv = document.getElementById('loginError');
            errorDiv.classList.remove('hidden');
            errorDiv.textContent = result.message;
            
            setTimeout(() => {
                errorDiv.classList.add('hidden');
            }, 3000);
        }
    },
    
    // 🔧 v8.1.0: 注册新用户（同步到 Supabase）
    async register(username, password, role, displayName, email = '') {
        try {
            const data = DataManager.getData();
            
            // 检查本地用户名是否已存在
            const existingUser = data.users.find(u => u.username === username);
            if (existingUser) {
                return { success: false, message: '用户名已存在' };
            }
            
            // 🔧 v8.1.0: 检查云端用户名是否已存在
            if (typeof SupabaseSync !== 'undefined' && SupabaseSync.isInitialized) {
                const cloudResult = await SupabaseSync.findUserByUsername(username);
                if (cloudResult.success) {
                    return { success: false, message: '用户名已存在' };
                }
            }
            
            // 生成新用户ID（使用 UUID）
            const userId = role === 'student' 
                ? `student${String(data.users.filter(u => u.role === 'student').length + 1).padStart(3, '0')}`
                : `teacher${String(data.users.filter(u => u.role === 'teacher').length + 1).padStart(3, '0')}`;
            
            // 创建新用户
            const newUser = {
                id: userId,
                username: username,
                password: password,  // ⚠️ 密码仅存储在本地
                displayName: displayName,
                email: email,
                role: role,
                membership: 'trial',  // 默认试用版
                createdAt: Date.now()
            };
            
            // 添加到本地数据库
            data.users.push(newUser);
            DataManager.saveData(data);
            
            // 🔧 v8.1.0: 上传到 Supabase（不包含密码）
            if (typeof SupabaseSync !== 'undefined' && SupabaseSync.isInitialized) {
                const uploadResult = await SupabaseSync.uploadUser(newUser);
                if (uploadResult.success) {
                    console.log('✅ 用户已同步到云端');
                } else {
                    console.warn('⚠️ 用户上传到云端失败：', uploadResult.error);
                }
            }
            
            return { success: true, user: newUser };
        } catch (error) {
            console.error('❌ 注册失败：', error);
            return { success: false, message: '注册失败，请稍后重试' };
        }
    },
    
    // 渲染注册页面
    renderRegisterPage() {
        return `
            <div class="min-h-screen flex items-center justify-center login-page-bg subtle-pattern">
                <!-- 注册卡片 -->
                <div class="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md fade-in relative z-10">
                    <!-- Logo -->
                    <div class="text-center mb-8">
                        <div class="inline-block p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4">
                            <i class="fas fa-user-plus text-white text-4xl"></i>
                        </div>
                        <h1 class="text-3xl font-bold text-gray-800">账号注册</h1>
                        <p class="text-gray-500 mt-2">Create New Account</p>
                    </div>
                    
                    <!-- Role Tabs -->
                    <div class="flex mb-6 bg-gray-100 p-1 rounded-lg">
                        <button 
                            class="flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-300 role-tab active"
                            data-role="student"
                            onclick="Auth.switchRole('student')"
                        >
                            <i class="fas fa-user-graduate mr-2"></i>学生注册
                        </button>
                        <button 
                            class="flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-300 role-tab"
                            data-role="teacher"
                            onclick="Auth.switchRole('teacher')"
                        >
                            <i class="fas fa-chalkboard-teacher mr-2"></i>教师注册
                        </button>
                    </div>
                    
                    <!-- Register Form -->
                    <form id="registerForm" onsubmit="Auth.handleRegister(event)" class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                <i class="fas fa-user mr-2"></i>用户名 <span class="text-red-500">*</span>
                            </label>
                            <input 
                                type="text" 
                                id="reg_username" 
                                required
                                minlength="3"
                                maxlength="20"
                                pattern="[a-zA-Z0-9_]+"
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                placeholder="3-20位字母、数字或下划线"
                            >
                            <p class="text-xs text-gray-500 mt-1">用户名将作为登录账号</p>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                <i class="fas fa-id-card mr-2"></i>姓名 <span class="text-red-500">*</span>
                            </label>
                            <input 
                                type="text" 
                                id="reg_displayName" 
                                required
                                maxlength="50"
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                placeholder="请输入真实姓名"
                            >
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                <i class="fas fa-envelope mr-2"></i>邮箱 <span class="text-gray-400">(可选)</span>
                            </label>
                            <input 
                                type="email" 
                                id="reg_email" 
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                placeholder="example@email.com"
                            >
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                <i class="fas fa-lock mr-2"></i>密码 <span class="text-red-500">*</span>
                            </label>
                            <input 
                                type="password" 
                                id="reg_password" 
                                required
                                minlength="6"
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                placeholder="至少6位字符"
                            >
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                <i class="fas fa-lock mr-2"></i>确认密码 <span class="text-red-500">*</span>
                            </label>
                            <input 
                                type="password" 
                                id="reg_password_confirm" 
                                required
                                minlength="6"
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                placeholder="请再次输入密码"
                            >
                        </div>
                        
                        <div id="registerError" class="hidden text-red-500 text-sm text-center py-2 bg-red-50 rounded-lg">
                            注册失败
                        </div>
                        
                        <button 
                            type="submit" 
                            class="w-full btn-primary text-white py-3 rounded-lg font-medium"
                        >
                            <i class="fas fa-user-plus mr-2"></i>立即注册
                        </button>
                    </form>
                    
                    <!-- Back to Login -->
                    <div class="mt-6 text-center">
                        <button 
                            onclick="Auth.showLoginPage()"
                            class="text-blue-600 hover:text-blue-700 font-medium transition-colors"
                        >
                            <i class="fas fa-arrow-left mr-2"></i>返回登录
                        </button>
                    </div>
                </div>
            </div>
        `;
    },
    
    // 🔧 v8.1.0: 处理注册（异步）
    async handleRegister(event) {
        event.preventDefault();
        
        const username = document.getElementById('reg_username').value.trim();
        const displayName = document.getElementById('reg_displayName').value.trim();
        const email = document.getElementById('reg_email').value.trim();
        const password = document.getElementById('reg_password').value;
        const passwordConfirm = document.getElementById('reg_password_confirm').value;
        const role = document.querySelector('.role-tab.active').dataset.role;
        
        // 验证密码
        if (password !== passwordConfirm) {
            this.showRegisterError('两次输入的密码不一致');
            return;
        }
        
        // 🔧 v8.1.0: 异步注册用户
        const result = await this.register(username, password, role, displayName, email);
        
        if (result.success) {
            // 注册成功，显示成功消息并跳转到登录页
            alert(`注册成功！\n\n欢迎 ${displayName}！\n您的账号是：${username}\n\n请使用账号密码登录。`);
            this.showLoginPage();
        } else {
            // 显示错误信息
            this.showRegisterError(result.message);
        }
    },
    
    // 显示注册错误
    showRegisterError(message) {
        const errorDiv = document.getElementById('registerError');
        errorDiv.classList.remove('hidden');
        errorDiv.textContent = message;
        
        setTimeout(() => {
            errorDiv.classList.add('hidden');
        }, 3000);
    },
    
    // 显示登录页面
    showLoginPage() {
        App.render();
    },
    
    // 显示注册页面
    showRegisterPage() {
        document.getElementById('app').innerHTML = this.renderRegisterPage();
        this.switchRole('student'); // 默认选中学生
    }
};

// ✅ v5.0.1: 暴露到 window 对象，解决模块作用域问题
window.Auth = Auth;

// ❌ v5.2.4: 移除自动初始化，由 App.init() 统一调用
// 避免重复初始化导致的事件绑定失效和缓存问题
// Auth.init();
