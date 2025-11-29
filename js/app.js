// 主应用模块 - Main Application Module

const App = {
    // 初始化应用
    init() {
        // 初始化数据管理器
        DataManager.init();
        
        // 初始化认证模块
        Auth.init();
        
        // 渲染应用
        this.render();
    },
    
    // 渲染应用
    render() {
        const appContainer = document.getElementById('app');
        
        // 检查用户是否已登录
        if (!Auth.isLoggedIn()) {
            // 移除app背景类，准备显示登录页面
            document.body.classList.remove('app-loaded');
            
            // 显示登录页面
            appContainer.innerHTML = Auth.renderLoginPage();
            
            // ✅ v5.2.4: 绑定登录表单事件（避免内联事件失效）
            this.bindLoginEvents();
        } else {
            // 🔧 v8.0.8.6: 根据用户角色显示对应界面（异步）
            (async () => {
                if (Auth.isStudent()) {
                    await this.showStudentDashboard();
                } else if (Auth.isTeacher()) {
                    await this.showTeacherDashboard();
                } else if (Auth.isAdmin()) {
                    // ✅ v6.3: 独立管理员界面
                    this.showAdminDashboard();
                } else {
                    // 未知角色，退出登录
                    console.error('❌ 未知角色:', Auth.getCurrentUser()?.role);
                    Auth.logout();
                    this.render();
                }
            })();
        }
    },
    
    // ✅ v5.2.4: 绑定登录表单事件
    bindLoginEvents() {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            // 移除旧的事件监听器（如果有）
            loginForm.onsubmit = null;
            
            // 添加新的事件监听器
            loginForm.addEventListener('submit', (event) => {
                event.preventDefault();
                Auth.handleLogin(event);
            });
            
            console.log('✅ 登录表单事件已绑定');
        }
    },
    
    // 显示学生端Dashboard
    async showStudentDashboard() {
        console.log('🔵 开始显示学生端界面...');
        
        // 添加app背景类
        document.body.classList.add('app-loaded');
        console.log('✅ 1/5: 添加 app-loaded 类');
        
        // ✅ v8.0.8.8: 移除登录时同步（页面加载时已同步，避免重复）
        // 数据已在 DOMContentLoaded 时自动同步完成
        console.log('📱 学生端：使用已同步的云端数据');
        
        const appContainer = document.getElementById('app');
        console.log('✅ 2/5: 获取 app 容器');
        
        console.log('⏳ 3/5: 渲染学生端界面...');
        appContainer.innerHTML = Student.render();
        console.log('✅ 3/5: 学生端界面渲染完成');
        
        // 初始化语音引擎
        console.log('⏳ 4/5: 初始化语音引擎...');
        Student.initVoices();
        console.log('✅ 4/5: 语音引擎初始化完成');
        
        // 如果有需要初始化的图表，在这里初始化
        console.log('⏳ 5/5: 初始化图表...');
        this.initStudentCharts();
        console.log('✅ 5/5: 图表初始化完成');
        
        console.log('🎉 学生端界面显示完成！');
    },
    
    // 显示教师端Dashboard
    async showTeacherDashboard() {
        // 添加app背景类
        document.body.classList.add('app-loaded');
        
        // ✅ v8.0.8.8: 移除登录时同步（页面加载时已同步，避免重复）
        // 数据已在 DOMContentLoaded 时自动同步完成
        console.log('👨‍🏫 教师端：使用已同步的云端数据');
        
        const appContainer = document.getElementById('app');
        appContainer.innerHTML = Teacher.render();
    },
    
    // ✅ v6.4: 显示管理员端Dashboard
    showAdminDashboard() {
        console.log('🔧 showAdminDashboard 被调用');
        console.log('Admin 对象:', typeof Admin, Admin);
        
        // 验证 Admin 对象是否存在
        if (typeof Admin === 'undefined' || !Admin.render) {
            console.error('❌ Admin 对象未加载，回退到教师界面');
            alert('管理员界面加载失败，请刷新页面。\n\n如果问题持续，请清除浏览器缓存。');
            // 回退到教师界面
            this.showTeacherDashboard();
            return;
        }
        
        // 添加app背景类
        document.body.classList.add('app-loaded');
        
        const appContainer = document.getElementById('app');
        appContainer.innerHTML = Admin.render();
        
        console.log('✅ 管理员界面已渲染');
    },
    
    // 初始化学生端图表
    initStudentCharts() {
        // 检查是否在学习记录页面
        if (Student.currentPage === 'learning-records') {
            setTimeout(() => {
                const chartCanvas = document.getElementById('learningChart');
                if (chartCanvas) {
                    this.renderLearningChart();
                }
            }, 100);
        }
    },
    
    // 渲染学习趋势图表
    renderLearningChart() {
        const user = Auth.getCurrentUser();
        const data = DataManager.getData();
        const myRecords = data.learningRecords.filter(r => r.studentId === user.id);
        
        // 获取最近7天的数据
        const last7Days = [];
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            last7Days.push(date.toISOString().split('T')[0]);
        }
        
        const chartData = {
            labels: last7Days.map(d => {
                const date = new Date(d);
                return `${date.getMonth() + 1}/${date.getDate()}`;
            }),
            datasets: [
                {
                    label: '单词练习',
                    data: last7Days.map(date => {
                        return myRecords.filter(r => r.date === date && r.type === 'word').length;
                    }),
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: '语法练习',
                    data: last7Days.map(date => {
                        return myRecords.filter(r => r.date === date && r.type === 'grammar').length;
                    }),
                    borderColor: '#a855f7',
                    backgroundColor: 'rgba(168, 85, 247, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        };
        
        const config = {
            type: 'line',
            data: chartData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    },
                    tooltip: {
                        enabled: true
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        };
        
        const chartCanvas = document.getElementById('learningChart');
        if (chartCanvas) {
            new Chart(chartCanvas, config);
        }
    }
};

// ✅ v5.0.1: 暴露到 window 对象，解决模块作用域问题
window.App = App;

// 当页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// 防止表单默认刷新
document.addEventListener('submit', (e) => {
    if (e.target.tagName === 'FORM') {
        // 某些表单可能需要阻止默认行为
        // e.preventDefault();
    }
});

// 全局错误处理
window.addEventListener('error', (e) => {
    console.error('Application error:', e);
});

// 页面可见性变化处理
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // 页面隐藏时可以保存数据
        console.log('Page hidden, data auto-saved');
    } else {
        // 页面显示时可以刷新数据
        console.log('Page visible, checking for updates');
    }
});

// 离开页面前保存数据
window.addEventListener('beforeunload', (e) => {
    // 确保数据已保存
    const data = DataManager.getData();
    if (data) {
        DataManager.saveData(data);
    }
});
