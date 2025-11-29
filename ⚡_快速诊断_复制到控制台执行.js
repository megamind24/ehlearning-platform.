// ============================================================
// ⚡ 快速诊断脚本 - 复制到浏览器控制台执行
// ============================================================
// 
// 使用方法：
// 1. 打开你的应用网页
// 2. 按 F12 打开控制台
// 3. 复制本文件全部内容
// 4. 粘贴到控制台
// 5. 按 Enter 执行
// 6. 查看诊断结果
// ============================================================

console.log('============================================');
console.log('🔍 开始诊断跨设备登录问题...');
console.log('============================================');

// 1. 检查 SupabaseSync 是否存在
console.log('\n📋 1/5 检查 SupabaseSync 是否加载...');
if (typeof SupabaseSync === 'undefined') {
    console.error('❌ SupabaseSync 未定义！');
    console.log('   解决方案：检查 index.html 是否引入了 supabase_sync.js');
} else {
    console.log('✅ SupabaseSync 已加载');
    
    // 2. 检查是否已初始化
    console.log('\n📋 2/5 检查 Supabase 是否初始化...');
    if (SupabaseSync.isInitialized) {
        console.log('✅ Supabase 已初始化');
        console.log('   配置：', SupabaseSync.config);
    } else {
        console.warn('⚠️ Supabase 未初始化！');
        console.log('   正在尝试手动初始化...');
        
        // 手动初始化
        SupabaseSync.init(
            'https://duowsyddpkwfipgrcaki.supabase.co',
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR1b3dzeWRkcGt3ZmlwZ3JjYWtpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzOTYxMTIsImV4cCI6MjA3OTk3MjExMn0.VHNxlBBYOF8QTmqkLBD0mD2IweG1uKzWn5jvwBrqiQ0'
        );
        
        console.log('✅ 手动初始化完成');
    }
}

// 3. 测试查询用户
console.log('\n📋 3/5 测试从 Supabase 查询用户...');
setTimeout(async () => {
    try {
        const result = await SupabaseSync.findUserByUsername('student001');
        
        if (result.success) {
            console.log('✅ 成功查询到用户：', result.user);
            
            // 检查密码字段
            if (result.user.password) {
                console.log('✅ 密码字段存在：', result.user.password);
            } else {
                console.error('❌ 密码字段为空！');
                console.log('   解决方案：在 Supabase 中执行：');
                console.log('   UPDATE users SET password = \'123456\' WHERE username = \'student001\';');
            }
        } else {
            console.error('❌ 未找到用户！', result.error);
            console.log('   解决方案：');
            console.log('   1. 检查 Supabase users 表是否有数据');
            console.log('   2. 执行 v8.2.0 重建脚本插入默认用户');
        }
    } catch (error) {
        console.error('❌ 查询失败：', error);
    }
    
    // 4. 测试登录
    console.log('\n📋 4/5 测试登录功能...');
    try {
        const loginResult = await Auth.login('student001', '123456', 'student');
        
        if (loginResult.success) {
            console.log('✅ 登录成功！', loginResult.user);
            console.log('🎉 跨设备登录功能正常！');
        } else {
            console.error('❌ 登录失败！', loginResult.message);
            console.log('   可能的原因：');
            console.log('   1. 用户名或密码错误');
            console.log('   2. Supabase 中密码字段为空');
            console.log('   3. 代码未正确部署');
        }
    } catch (error) {
        console.error('❌ 登录异常：', error);
    }
    
    // 5. 总结
    console.log('\n============================================');
    console.log('📋 5/5 诊断总结');
    console.log('============================================');
    
    console.log('\n🔍 快速检查清单：');
    console.log('1. SupabaseSync 是否加载？', typeof SupabaseSync !== 'undefined' ? '✅' : '❌');
    console.log('2. Supabase 是否初始化？', SupabaseSync?.isInitialized ? '✅' : '❌');
    console.log('3. 能否查询到用户？', '见上方日志');
    console.log('4. 密码字段是否存在？', '见上方日志');
    console.log('5. 登录是否成功？', '见上方日志');
    
    console.log('\n📝 下一步操作：');
    console.log('根据上方的诊断结果，执行相应的解决方案。');
    console.log('如果仍有问题，请查看：🔍_诊断跨设备登录问题.md');
    console.log('\n============================================');
    
}, 1000);
