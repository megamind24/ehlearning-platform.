// ========================================
// Supabase 云同步模块
// Version: v8.1.0 - 完整云同步（用户、学习记录、签到记录）
// 替换 LeanCloud，使用 Supabase 实现云同步
// ========================================

const SupabaseSync = {
    client: null,
    isInitialized: false,
    config: {
        // 🔧 v8.1.0: 硬编码 Supabase 配置（所有设备自动连接）
        url: 'https://duowsyddpkwfipgrcaki.supabase.co',
        key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR1b3dzeWRkcGt3ZmlwZ3JjYWtpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzOTYxMTIsImV4cCI6MjA3OTk3MjExMn0.VHNxlBBYOF8QTmqkLBD0mD2IweG1uKzWn5jvwBrqiQ0'
    },
    lastError: null,
    realtimeChannel: null,
    lastSyncTime: 0,  // 🔧 v8.0.8.7: 记录上次同步时间，避免重复同步
    syncInProgress: false,  // 🔧 v8.0.8.7: 标记是否正在同步
    
    /**
     * 初始化 Supabase 客户端
     */
    async init(url, key) {
        try {
            console.log('🔄 初始化 Supabase 云同步...');
            
            // 保存配置
            this.config.url = url;
            this.config.key = key;
            
            // 检查 Supabase SDK 是否已加载
            if (typeof window.supabase === 'undefined' || typeof window.supabase.createClient === 'undefined') {
                throw new Error('Supabase SDK 未加载，请检查网络连接或使用其他 CDN');
            }
            
            // 创建 Supabase 客户端
            this.client = window.supabase.createClient(url, key);
            
            // 测试连接
            const { data, error } = await this.client
                .from('words')
                .select('count', { count: 'exact', head: true });
            
            if (error) {
                // 如果是表不存在的错误，也算连接成功（表可能还没创建）
                if (!error.message.includes('relation') && !error.message.includes('does not exist')) {
                    throw error;
                }
            }
            
            this.isInitialized = true;
            this.lastError = null;
            
            // 保存配置到 localStorage
            localStorage.setItem('supabase_config', JSON.stringify({
                url: url,
                key: key
            }));
            
            console.log('✅ Supabase 云同步初始化成功！');
            return { success: true };
            
        } catch (error) {
            console.error('❌ Supabase 初始化失败：', error);
            this.isInitialized = false;
            this.lastError = error.message;
            return { success: false, error: error.message };
        }
    },
    
    /**
     * 从 localStorage 恢复配置
     */
    async restoreFromStorage() {
        try {
            const savedConfig = localStorage.getItem('supabase_config');
            if (!savedConfig) {
                return { success: false, error: '未找到保存的配置' };
            }
            
            const config = JSON.parse(savedConfig);
            return await this.init(config.url, config.key);
            
        } catch (error) {
            console.error('❌ 恢复配置失败：', error);
            return { success: false, error: error.message };
        }
    },
    
    /**
     * 检查是否已初始化
     */
    checkInit() {
        if (!this.isInitialized || !this.client) {
            throw new Error('Supabase 未初始化，请先配置云同步');
        }
    },
    
    /**
     * 上传单词数据
     */
    async uploadWords(words) {
        try {
            this.checkInit();
            console.log(`📤 开始上传 ${words.length} 个单词...`);
            
            // 转换数据格式：localStorage 格式 → Supabase 格式
            const supabaseWords = words.map(word => ({
                id: word.id,
                word: word.word,
                phonetic: word.phonetic || null,
                part_of_speech: word.partOfSpeech || null,
                chinese_meaning: word.chineseMeaning || word.meaning || null,
                textbook: word.textbook || null,
                level: word.level || null,
                unit: word.unit || null,
                example_sentence: word.exampleSentence || null,
                sentence_translation: word.sentenceTranslation || null,
                examples: word.examples || [],
                usage: word.usage || null,
                phrases: word.phrases || []
            }));
            
            // 使用 upsert 批量上传（insert or update）
            const { data, error } = await this.client
                .from('words')
                .upsert(supabaseWords, { 
                    onConflict: 'id',
                    returning: 'minimal' 
                });
            
            if (error) throw error;
            
            console.log(`✅ 成功上传 ${words.length} 个单词`);
            return { success: true, count: words.length };
            
        } catch (error) {
            console.error('❌ 上传单词失败：', error);
            this.lastError = error.message;
            return { success: false, error: error.message };
        }
    },
    
    /**
     * 下载单词数据
     */
    async downloadWords() {
        try {
            this.checkInit();
            console.log('📥 开始下载单词数据...');
            
            const { data, error } = await this.client
                .from('words')
                .select('*')
                .order('created_at', { ascending: false });
            
            if (error) throw error;
            
            // 转换数据格式：Supabase 格式 → localStorage 格式
            const localWords = data.map(word => ({
                id: word.id,
                word: word.word,
                phonetic: word.phonetic || '',
                partOfSpeech: word.part_of_speech || '',
                chineseMeaning: word.chinese_meaning || '',
                meaning: word.chinese_meaning || '',
                textbook: word.textbook || '',
                level: word.level || '',
                unit: word.unit || '',
                exampleSentence: word.example_sentence || '',
                sentenceTranslation: word.sentence_translation || '',
                examples: word.examples || [],
                usage: word.usage || '',
                phrases: word.phrases || []
            }));
            
            console.log(`✅ 成功下载 ${localWords.length} 个单词`);
            return { success: true, data: localWords, count: localWords.length };
            
        } catch (error) {
            console.error('❌ 下载单词失败：', error);
            this.lastError = error.message;
            return { success: false, error: error.message };
        }
    },
    
    /**
     * 上传语法练习数据
     */
    async uploadGrammarExercises(exercises) {
        try {
            this.checkInit();
            console.log(`📤 开始上传 ${exercises.length} 个语法练习...`);
            
            // 转换数据格式
            const supabaseExercises = exercises.map(ex => ({
                id: ex.id,
                grammar_point: ex.grammarPoint || '',
                question: ex.question || '',
                question_type: ex.type || 'multiple-choice',
                options: ex.options || [],
                correct_answer: ex.correctAnswer || '',
                explanation: ex.explanation || '',
                difficulty: ex.difficulty || 'medium',
                tags: ex.tags || []
            }));
            
            const { data, error } = await this.client
                .from('grammar_exercises')
                .upsert(supabaseExercises, { 
                    onConflict: 'id',
                    returning: 'minimal' 
                });
            
            if (error) throw error;
            
            console.log(`✅ 成功上传 ${exercises.length} 个语法练习`);
            return { success: true, count: exercises.length };
            
        } catch (error) {
            console.error('❌ 上传语法练习失败：', error);
            this.lastError = error.message;
            return { success: false, error: error.message };
        }
    },
    
    /**
     * 下载语法练习数据
     */
    async downloadGrammarExercises() {
        try {
            this.checkInit();
            console.log('📥 开始下载语法练习数据...');
            
            const { data, error } = await this.client
                .from('grammar_exercises')
                .select('*')
                .order('created_at', { ascending: false });
            
            if (error) throw error;
            
            // 转换数据格式
            const localExercises = data.map(ex => ({
                id: ex.id,
                grammarPoint: ex.grammar_point || '',
                question: ex.question || '',
                type: ex.question_type || 'multiple-choice',
                options: ex.options || [],
                correctAnswer: ex.correct_answer || '',
                explanation: ex.explanation || '',
                difficulty: ex.difficulty || 'medium',
                tags: ex.tags || []
            }));
            
            console.log(`✅ 成功下载 ${localExercises.length} 个语法练习`);
            return { success: true, data: localExercises, count: localExercises.length };
            
        } catch (error) {
            console.error('❌ 下载语法练习失败：', error);
            this.lastError = error.message;
            return { success: false, error: error.message };
        }
    },
    
    /**
     * 同步所有数据（上传 + 下载）
     */
    async syncAll() {
        try {
            this.checkInit();
            console.log('🔄 开始全量同步...');
            
            const results = {
                words: { uploaded: 0, downloaded: 0 },
                grammarExercises: { uploaded: 0, downloaded: 0 },
                errors: []
            };
            
            // 1. 上传本地数据到云端
            const localData = DataManager.getData();
            
            // 上传单词
            if (localData.words && localData.words.length > 0) {
                const uploadResult = await this.uploadWords(localData.words);
                if (uploadResult.success) {
                    results.words.uploaded = uploadResult.count;
                } else {
                    results.errors.push(`单词上传失败: ${uploadResult.error}`);
                }
            }
            
            // 上传语法练习
            // 🔧 v8.0.8.2: 修复方法调用错误
            const grammarExercises = GrammarExerciseData.getAllExercises();
            if (grammarExercises && grammarExercises.length > 0) {
                const uploadResult = await this.uploadGrammarExercises(grammarExercises);
                if (uploadResult.success) {
                    results.grammarExercises.uploaded = uploadResult.count;
                } else {
                    results.errors.push(`语法练习上传失败: ${uploadResult.error}`);
                }
            }
            
            // 2. 从云端下载数据
            const downloadWordsResult = await this.downloadWords();
            if (downloadWordsResult.success) {
                results.words.downloaded = downloadWordsResult.count;
                // 更新本地数据
                localData.words = downloadWordsResult.data;
                DataManager.saveData(localData);
            } else {
                results.errors.push(`单词下载失败: ${downloadWordsResult.error}`);
            }
            
            const downloadExercisesResult = await this.downloadGrammarExercises();
            if (downloadExercisesResult.success) {
                results.grammarExercises.downloaded = downloadExercisesResult.count;
                // 🔧 v8.0.8.2: 修复方法调用错误 - 更新本地语法练习库
                GrammarExerciseData.saveExercises(downloadExercisesResult.data);
            } else {
                results.errors.push(`语法练习下载失败: ${downloadExercisesResult.error}`);
            }
            
            console.log('✅ 全量同步完成！', results);
            return { success: true, results };
            
        } catch (error) {
            console.error('❌ 全量同步失败：', error);
            this.lastError = error.message;
            return { success: false, error: error.message };
        }
    },
    
    /**
     * 启用实时订阅（监听数据变化）
     */
    enableRealtimeSync() {
        try {
            this.checkInit();
            
            if (this.realtimeChannel) {
                console.log('⚠️ 实时订阅已启用');
                return { success: true };
            }
            
            console.log('🔔 启用实时订阅...');
            
            // 创建实时频道
            this.realtimeChannel = this.client
                .channel('db-changes')
                .on('postgres_changes',
                    { event: '*', schema: 'public', table: 'words' },
                    (payload) => {
                        console.log('📢 单词数据变化！', payload);
                        this.handleWordsChange(payload);
                    }
                )
                .on('postgres_changes',
                    { event: '*', schema: 'public', table: 'grammar_exercises' },
                    (payload) => {
                        console.log('📢 语法练习数据变化！', payload);
                        this.handleGrammarExercisesChange(payload);
                    }
                )
                .subscribe((status) => {
                    if (status === 'SUBSCRIBED') {
                        console.log('✅ 实时订阅已启用！');
                    }
                });
            
            return { success: true };
            
        } catch (error) {
            console.error('❌ 启用实时订阅失败：', error);
            this.lastError = error.message;
            return { success: false, error: error.message };
        }
    },
    
    /**
     * 禁用实时订阅
     */
    disableRealtimeSync() {
        try {
            if (this.realtimeChannel) {
                this.client.removeChannel(this.realtimeChannel);
                this.realtimeChannel = null;
                console.log('✅ 实时订阅已禁用');
            }
            return { success: true };
        } catch (error) {
            console.error('❌ 禁用实时订阅失败：', error);
            return { success: false, error: error.message };
        }
    },
    
    /**
     * 🔧 v8.0.8.5: 页面加载时自动同步（智能合并）
     * 🔧 v8.0.8.7: 添加防重复同步逻辑
     */
    async autoSyncOnLoad(force = false) {
        try {
            this.checkInit();
            
            // 🔧 v8.0.8.7: 防止重复同步（30秒内不重复）
            const now = Date.now();
            const syncInterval = 30000; // 30秒
            
            if (!force && this.syncInProgress) {
                console.log('⚠️ 同步正在进行中，跳过本次请求');
                return { success: true, skipped: true, reason: '同步进行中' };
            }
            
            if (!force && (now - this.lastSyncTime) < syncInterval) {
                const waitTime = Math.ceil((syncInterval - (now - this.lastSyncTime)) / 1000);
                console.log(`⚠️ 距离上次同步不足30秒，跳过本次同步（还需等待 ${waitTime} 秒）`);
                return { success: true, skipped: true, reason: `需等待${waitTime}秒` };
            }
            
            this.syncInProgress = true;
            console.log('🔄 开始自动同步...');
            
            const localData = DataManager.getData();
            const results = {
                words: { local: 0, cloud: 0, merged: 0 },
                grammarExercises: { local: 0, cloud: 0, merged: 0 },
                users: { local: 0, cloud: 0, merged: 0 }  // 🔧 v8.1.0: 新增用户统计
            };
            
            // 1. 下载云端数据
            const cloudWords = await this.downloadWords();
            const cloudExercises = await this.downloadGrammarExercises();
            const cloudUsers = await this.downloadUsers();  // 🔧 v8.1.0: 下载用户数据
            
            // 2. 智能合并单词数据
            if (cloudWords.success) {
                if (cloudWords.data.length > 0) {
                    const merged = this.mergeWords(localData.words || [], cloudWords.data);
                    results.words.local = localData.words?.length || 0;
                    results.words.cloud = cloudWords.data.length;
                    results.words.merged = merged.length;
                    localData.words = merged;
                    console.log(`📊 单词合并：本地 ${results.words.local} + 云端 ${results.words.cloud} = 合并后 ${results.words.merged}`);
                } else {
                    console.log('ℹ️ 云端单词库为空');
                }
            }
            
            // 3. 智能合并语法练习数据
            if (cloudExercises.success) {
                if (cloudExercises.data.length > 0) {
                    const merged = this.mergeGrammarExercises(
                        GrammarExerciseData.getAllExercises() || [], 
                        cloudExercises.data
                    );
                    results.grammarExercises.local = GrammarExerciseData.getAllExercises()?.length || 0;
                    results.grammarExercises.cloud = cloudExercises.data.length;
                    results.grammarExercises.merged = merged.length;
                    GrammarExerciseData.saveExercises(merged);
                    console.log(`📊 语法练习合并：本地 ${results.grammarExercises.local} + 云端 ${results.grammarExercises.cloud} = 合并后 ${results.grammarExercises.merged}`);
                } else {
                    console.log('ℹ️ 云端语法练习库为空');
                }
            }
            
            // 🔧 v8.1.0: 4. 智能合并用户数据
            if (cloudUsers.success) {
                if (cloudUsers.data.length > 0) {
                    const merged = this.mergeUsers(localData.users || [], cloudUsers.data);
                    results.users.local = localData.users?.length || 0;
                    results.users.cloud = cloudUsers.data.length;
                    results.users.merged = merged.length;
                    localData.users = merged;
                    console.log(`📊 用户合并：本地 ${results.users.local} + 云端 ${results.users.cloud} = 合并后 ${results.users.merged}`);
                } else {
                    console.log('ℹ️ 云端用户库为空');
                }
            }
            
            // 5. 保存合并后的数据
            DataManager.saveData(localData);
            
            // 🔧 v8.0.8.7: 更新同步状态
            this.lastSyncTime = Date.now();
            this.syncInProgress = false;
            
            console.log('✅ 自动同步完成！', results);
            return { success: true, results };
            
        } catch (error) {
            console.error('❌ 自动同步失败：', error);
            this.syncInProgress = false;  // 🔧 v8.0.8.7: 失败时也要重置标志
            return { success: false, error: error.message };
        }
    },
    
    /**
     * 🔧 v8.0.8.5: 智能合并单词数据（去重 + 按更新时间合并）
     */
    mergeWords(localWords, cloudWords) {
        const wordMap = new Map();
        
        // 先添加本地数据
        localWords.forEach(word => {
            wordMap.set(word.id, word);
        });
        
        // 再添加云端数据（云端优先，因为可能是其他设备更新的）
        cloudWords.forEach(word => {
            wordMap.set(word.id, word);
        });
        
        return Array.from(wordMap.values());
    },
    
    /**
     * 🔧 v8.0.8.5: 智能合并语法练习数据
     */
    mergeGrammarExercises(localExercises, cloudExercises) {
        const exerciseMap = new Map();
        
        // 先添加本地数据
        localExercises.forEach(ex => {
            exerciseMap.set(ex.id, ex);
        });
        
        // 再添加云端数据（云端优先）
        cloudExercises.forEach(ex => {
            exerciseMap.set(ex.id, ex);
        });
        
        return Array.from(exerciseMap.values());
    },
    
    /**
     * 🔧 v8.1.0: 智能合并用户数据
     */
    mergeUsers(localUsers, cloudUsers) {
        const userMap = new Map();
        
        // 先添加本地数据（包含密码）
        localUsers.forEach(user => {
            userMap.set(user.id, user);
        });
        
        // 再添加云端数据（不包含密码，但有最新的其他信息）
        cloudUsers.forEach(cloudUser => {
            const existingUser = userMap.get(cloudUser.id);
            if (existingUser) {
                // 合并：保留本地密码，更新云端的其他信息
                userMap.set(cloudUser.id, {
                    ...cloudUser,
                    password: existingUser.password || ''  // 保留本地密码
                });
            } else {
                // 云端的新用户
                userMap.set(cloudUser.id, cloudUser);
            }
        });
        
        return Array.from(userMap.values());
    },
    
    /**
     * 处理单词数据变化
     */
    async handleWordsChange(payload) {
        try {
            console.log('🔄 同步单词数据变化...');
            
            // 重新下载所有单词
            const result = await this.downloadWords();
            if (result.success) {
                const localData = DataManager.getData();
                localData.words = result.data;
                DataManager.saveData(localData);
                
                // 显示通知（如果用户在学生/教师端）
                if (typeof Student !== 'undefined' && Student.currentPage) {
                    this.showUpdateNotification('单词库已更新！');
                }
                if (typeof Teacher !== 'undefined' && Teacher.currentPage) {
                    this.showUpdateNotification('单词库已更新！');
                }
            }
        } catch (error) {
            console.error('❌ 处理单词变化失败：', error);
        }
    },
    
    /**
     * 处理语法练习数据变化
     */
    async handleGrammarExercisesChange(payload) {
        try {
            console.log('🔄 同步语法练习数据变化...');
            
            const result = await this.downloadGrammarExercises();
            if (result.success) {
                // 🔧 v8.0.8.2: 修复方法调用错误
                GrammarExerciseData.saveExercises(result.data);
                
                // 显示通知
                if (typeof Student !== 'undefined' && Student.currentPage) {
                    this.showUpdateNotification('语法练习已更新！');
                }
                if (typeof Teacher !== 'undefined' && Teacher.currentPage) {
                    this.showUpdateNotification('语法练习已更新！');
                }
            }
        } catch (error) {
            console.error('❌ 处理语法练习变化失败：', error);
        }
    },
    
    /**
     * 显示更新通知
     */
    showUpdateNotification(message) {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in';
        notification.innerHTML = `
            <div class="flex items-center space-x-2">
                <i class="fas fa-cloud-download-alt"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // 3秒后自动消失
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    },
    
    /**
     * 获取云端数据统计
     */
    async getCloudStats() {
        try {
            this.checkInit();
            
            // 统计单词数量
            const { count: wordsCount, error: wordsError } = await this.client
                .from('words')
                .select('*', { count: 'exact', head: true });
            
            if (wordsError) throw wordsError;
            
            // 统计语法练习数量
            const { count: exercisesCount, error: exercisesError } = await this.client
                .from('grammar_exercises')
                .select('*', { count: 'exact', head: true });
            
            if (exercisesError) throw exercisesError;
            
            return {
                success: true,
                words: wordsCount || 0,
                grammarExercises: exercisesCount || 0
            };
            
        } catch (error) {
            console.error('❌ 获取云端统计失败：', error);
            return {
                success: false,
                error: error.message,
                words: 0,
                grammarExercises: 0
            };
        }
    },
    
    /**
     * 清空云端数据（谨慎使用）
     */
    async clearCloudData() {
        try {
            this.checkInit();
            
            console.warn('⚠️ 清空云端数据...');
            
            // 删除所有单词
            const { error: wordsError } = await this.client
                .from('words')
                .delete()
                .neq('id', '00000000-0000-0000-0000-000000000000'); // 删除所有记录
            
            if (wordsError) throw wordsError;
            
            // 删除所有语法练习
            const { error: exercisesError } = await this.client
                .from('grammar_exercises')
                .delete()
                .neq('id', '00000000-0000-0000-0000-000000000000');
            
            if (exercisesError) throw exercisesError;
            
            console.log('✅ 云端数据已清空');
            return { success: true };
            
        } catch (error) {
            console.error('❌ 清空云端数据失败：', error);
            return { success: false, error: error.message };
        }
    },
    
    // ========================================
    // 🔧 v8.1.0: 用户数据同步（users 表）
    // ========================================
    
    /**
     * 上传单个用户到云端
     */
    async uploadUser(user) {
        try {
            this.checkInit();
            console.log(`📤 上传用户：${user.username}`);
            
            // 转换数据格式：localStorage 格式 → Supabase 格式
            const supabaseUser = {
                id: user.id,
                'user-id': user.id,  // 兼容 Supabase 表字段名
                username: user.username,
                display_name: user.displayName || user.username,
                role: user.role || 'student',
                membership: user.membership || 'trial',
                password: user.password || '',  // 🔧 v8.1.2: 上传密码到云端
                created_at: user.createdAt ? new Date(user.createdAt).toISOString() : new Date().toISOString()
            };
            
            // 使用 upsert（insert or update）
            const { data, error } = await this.client
                .from('users')
                .upsert(supabaseUser, { 
                    onConflict: 'id',
                    ignoreDuplicates: false
                });
            
            if (error) throw error;
            
            console.log(`✅ 用户上传成功：${user.username}`);
            return { success: true, user: supabaseUser };
            
        } catch (error) {
            console.error('❌ 用户上传失败：', error);
            return { success: false, error: error.message };
        }
    },
    
    /**
     * 批量上传用户到云端
     */
    async uploadUsers(users) {
        try {
            this.checkInit();
            console.log(`📤 批量上传 ${users.length} 个用户...`);
            
            // 转换数据格式
            const supabaseUsers = users.map(user => ({
                id: user.id,
                'user-id': user.id,
                username: user.username,
                display_name: user.displayName || user.username,
                role: user.role || 'student',
                membership: user.membership || 'trial',
                password: user.password || '',  // 🔧 v8.1.2: 上传密码到云端
                created_at: user.createdAt ? new Date(user.createdAt).toISOString() : new Date().toISOString()
            }));
            
            // 批量 upsert
            const { data, error } = await this.client
                .from('users')
                .upsert(supabaseUsers, { 
                    onConflict: 'id',
                    ignoreDuplicates: false
                });
            
            if (error) throw error;
            
            console.log(`✅ 成功上传 ${users.length} 个用户`);
            return { success: true, count: users.length };
            
        } catch (error) {
            console.error('❌ 批量上传用户失败：', error);
            return { success: false, error: error.message };
        }
    },
    
    /**
     * 从云端下载所有用户
     */
    async downloadUsers() {
        try {
            this.checkInit();
            console.log('📥 下载用户数据...');
            
            const { data, error } = await this.client
                .from('users')
                .select('*')
                .order('created_at', { ascending: false });
            
            if (error) throw error;
            
            // 转换数据格式：Supabase 格式 → localStorage 格式
            const localUsers = data.map(user => ({
                id: user.id,
                username: user.username,
                displayName: user.display_name || user.username,
                role: user.role || 'student',
                membership: user.membership || 'trial',
                password: user.password || '',  // 🔧 v8.1.2: 从云端获取密码
                createdAt: new Date(user.created_at).getTime()
            }));
            
            console.log(`✅ 成功下载 ${localUsers.length} 个用户`);
            return { success: true, data: localUsers, count: localUsers.length };
            
        } catch (error) {
            console.error('❌ 下载用户失败：', error);
            return { success: false, error: error.message, data: [] };
        }
    },
    
    /**
     * 通过用户名查找用户（用于登录验证）
     */
    async findUserByUsername(username) {
        try {
            this.checkInit();
            
            const { data, error } = await this.client
                .from('users')
                .select('*')
                .eq('username', username)
                .single();
            
            if (error) {
                if (error.code === 'PGRST116') {
                    // 未找到用户
                    return { success: false, error: '用户不存在' };
                }
                throw error;
            }
            
            // 转换格式
            const localUser = {
                id: data.id,
                username: data.username,
                displayName: data.display_name || data.username,
                role: data.role || 'student',
                membership: data.membership || 'trial',
                password: data.password || '',  // 🔧 v8.1.2: 从云端获取密码
                createdAt: new Date(data.created_at).getTime()
            };
            
            return { success: true, user: localUser };
            
        } catch (error) {
            console.error('❌ 查找用户失败：', error);
            return { success: false, error: error.message };
        }
    },
    
    // ========================================
    // 🔧 v8.1.0: 学习记录同步（learning_records 表）
    // ========================================
    
    /**
     * 上传学习记录到云端
     */
    async uploadLearningRecord(record) {
        try {
            this.checkInit();
            
            // 转换数据格式
            const supabaseRecord = {
                id: record.id || `${record.userId}_${record.wordId}_${Date.now()}`,
                'user-id': record.userId,
                'word-id': record.wordId,
                word: record.word || '',
                textbook: record.textbook || '',
                level: record.level || '',
                unit: record.unit || '',
                'mastery-level': record.masteryLevel || 0,
                'practice-count': record.practiceCount || 0,
                'last-practiced-date': record.lastPracticedDate ? new Date(record.lastPracticedDate).toISOString() : new Date().toISOString(),
                'created-at': record.createdAt ? new Date(record.createdAt).toISOString() : new Date().toISOString()
            };
            
            const { data, error } = await this.client
                .from('learning-records')
                .upsert(supabaseRecord, { 
                    onConflict: 'id',
                    ignoreDuplicates: false
                });
            
            if (error) throw error;
            
            return { success: true };
            
        } catch (error) {
            console.error('❌ 上传学习记录失败：', error);
            return { success: false, error: error.message };
        }
    },
    
    /**
     * 下载指定用户的学习记录
     */
    async downloadLearningRecords(userId) {
        try {
            this.checkInit();
            console.log(`📥 下载用户 ${userId} 的学习记录...`);
            
            const { data, error } = await this.client
                .from('learning-records')
                .select('*')
                .eq('user-id', userId)
                .order('last-practiced-date', { ascending: false });
            
            if (error) throw error;
            
            // 转换格式
            const localRecords = data.map(record => ({
                id: record.id,
                userId: record['user-id'],
                wordId: record['word-id'],
                word: record.word || '',
                textbook: record.textbook || '',
                level: record.level || '',
                unit: record.unit || '',
                masteryLevel: record['mastery-level'] || 0,
                practiceCount: record['practice-count'] || 0,
                lastPracticedDate: new Date(record['last-practiced-date']).getTime(),
                createdAt: new Date(record['created-at']).getTime()
            }));
            
            console.log(`✅ 成功下载 ${localRecords.length} 条学习记录`);
            return { success: true, data: localRecords, count: localRecords.length };
            
        } catch (error) {
            console.error('❌ 下载学习记录失败：', error);
            return { success: false, error: error.message, data: [] };
        }
    },
    
    // ========================================
    // 🔧 v8.1.0: 签到记录同步（check_in_records 表）
    // ========================================
    
    /**
     * 上传签到记录到云端
     */
    async uploadCheckInRecord(record) {
        try {
            this.checkInit();
            
            const supabaseRecord = {
                id: record.id || `${record.userId}_${Date.now()}`,
                'user-id': record.userId,
                'check-in-date': record.checkInDate,  // 已经是 YYYY-MM-DD 格式
                'words-practiced': record.wordsPracticed || 0,
                'grammar-practiced': record.grammarPracticed || 0,
                'study-duration': record.studyDuration || 0
            };
            
            const { data, error } = await this.client
                .from('check_in_records')
                .upsert(supabaseRecord, { 
                    onConflict: 'id',
                    ignoreDuplicates: false
                });
            
            if (error) throw error;
            
            return { success: true };
            
        } catch (error) {
            console.error('❌ 上传签到记录失败：', error);
            return { success: false, error: error.message };
        }
    },
    
    /**
     * 下载指定用户的签到记录
     */
    async downloadCheckInRecords(userId) {
        try {
            this.checkInit();
            console.log(`📥 下载用户 ${userId} 的签到记录...`);
            
            const { data, error } = await this.client
                .from('check_in_records')
                .select('*')
                .eq('user-id', userId)
                .order('check-in-date', { ascending: false });
            
            if (error) throw error;
            
            // 转换格式
            const localRecords = data.map(record => ({
                id: record.id,
                userId: record['user-id'],
                checkInDate: record['check-in-date'],
                wordsPracticed: record['words-practiced'] || 0,
                grammarPracticed: record['grammar-practiced'] || 0,
                studyDuration: record['study-duration'] || 0
            }));
            
            console.log(`✅ 成功下载 ${localRecords.length} 条签到记录`);
            return { success: true, data: localRecords, count: localRecords.length };
            
        } catch (error) {
            console.error('❌ 下载签到记录失败：', error);
            return { success: false, error: error.message, data: [] };
        }
    }
};

// 🔧 v8.1.0: 自动初始化 Supabase（使用硬编码配置）
async function initSupabaseSync() {
    console.log('🔵 v8.1.0: initSupabaseSync() 被调用（硬编码配置模式）');
    
    // ⏳ 等待 Supabase SDK 加载完成（最多等待 10 秒）
    console.log('⏳ 等待 Supabase SDK 加载...');
    let waitCount = 0;
    while (typeof window.supabase === 'undefined' && waitCount < 100) {
        await new Promise(resolve => setTimeout(resolve, 100));
        waitCount++;
    }
    
    if (typeof window.supabase === 'undefined') {
        console.error('❌ Supabase SDK 加载超时（10秒），跳过云同步');
        window.dispatchEvent(new Event('supabase-sync-failed'));
        console.log('✅ supabase_sync.js 初始化完成（SDK 未加载）');
        return;
    }
    
    console.log(`✅ Supabase SDK 加载完成（等待了 ${waitCount * 100}ms）`);
    
    try {
        // 🔧 v8.1.0: 直接使用硬编码配置初始化
        console.log('⏳ 步骤 1/4: 初始化 Supabase 连接...');
        const result = await SupabaseSync.init(
            SupabaseSync.config.url, 
            SupabaseSync.config.key
        );
        console.log('✅ 步骤 1/4 完成：', result.success ? '成功' : '失败');
        
        if (result.success) {
            console.log('✅ Supabase 自动连接成功！');
            
            // 🔧 v8.1.0: 自动下载云端数据并合并（包括用户数据）
            console.log('⏳ 步骤 2/4: 同步云端数据...');
            const syncStartTime = Date.now();
            const syncResult = await SupabaseSync.autoSyncOnLoad();
            const syncDuration = Date.now() - syncStartTime;
            console.log(`✅ 步骤 2/4 完成：耗时 ${syncDuration}ms`);
            
            if (syncResult.success) {
                if (syncResult.skipped) {
                    console.log('⏭️ 跳过同步（' + syncResult.reason + '），直接初始化应用');
                } else {
                    console.log('✅ 云端数据同步完成！');
                }
                // 发送完成事件
                console.log('📡 发送事件：supabase-sync-completed');
                window.dispatchEvent(new Event('supabase-sync-completed'));
            } else {
                console.log('⚠️ 云端数据同步失败：', syncResult.error);
                // 发送同步失败事件
                console.log('📡 发送事件：supabase-sync-failed');
                window.dispatchEvent(new Event('supabase-sync-failed'));
            }
            
            // 自动启用实时订阅
            console.log('⏳ 步骤 3/4: 启用实时订阅...');
            SupabaseSync.enableRealtimeSync();
            console.log('✅ 步骤 3/4 完成');
        } else {
            console.log('⚠️ Supabase 自动连接失败：', result.error);
            // 发送同步失败事件
            console.log('📡 发送事件：supabase-sync-failed');
            window.dispatchEvent(new Event('supabase-sync-failed'));
        }
    } catch (error) {
        console.error('❌ 自动同步异常：', error);
        console.error('错误堆栈：', error.stack);
        // 发送同步失败事件
        console.log('📡 发送事件：supabase-sync-failed');
        window.dispatchEvent(new Event('supabase-sync-failed'));
    }
    
    console.log('✅ 步骤 4/4: supabase_sync.js 初始化完成');
}

// ✅ v8.0.9.4: 在 DOMContentLoaded 时调用初始化函数
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔵 DOMContentLoaded 触发（supabase_sync.js）');
    initSupabaseSync();
});
