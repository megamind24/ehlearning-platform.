/**
 * 语法练习数据管理模块 v5.0
 * 负责管理练习题库、练习记录和学习进度数据
 */

const GrammarExerciseData = {
    /**
     * 初始化数据结构
     */
    init() {
        // 检查是否已有数据
        if (!localStorage.getItem('grammarExercises')) {
            localStorage.setItem('grammarExercises', JSON.stringify([]));
        }
        if (!localStorage.getItem('exerciseRecords')) {
            localStorage.setItem('exerciseRecords', JSON.stringify([]));
        }
        if (!localStorage.getItem('grammarProgress')) {
            localStorage.setItem('grammarProgress', JSON.stringify([]));
        }
        
        console.log('✅ Grammar Exercise Data 初始化完成');
    },
    
    // ========================================
    // 练习题数据管理
    // ========================================
    
    /**
     * 获取所有练习题
     * @returns {Array} 练习题数组
     */
    getAllExercises() {
        const data = localStorage.getItem('grammarExercises');
        return data ? JSON.parse(data) : [];
    },
    
    /**
     * 根据ID获取练习题
     * @param {string} exerciseId - 练习题ID
     * @returns {Object|null} 练习题对象
     */
    getExerciseById(exerciseId) {
        const exercises = this.getAllExercises();
        return exercises.find(ex => ex.id === exerciseId) || null;
    },
    
    /**
     * 根据语法点ID获取练习题
     * @param {string} grammarPointId - 语法点ID
     * @returns {Array} 练习题数组
     */
    getExercisesByGrammarPoint(grammarPointId) {
        const exercises = this.getAllExercises();
        return exercises.filter(ex => ex.grammarPointId === grammarPointId);
    },
    
    /**
     * 根据题型获取练习题
     * @param {string} type - 题型
     * @returns {Array} 练习题数组
     */
    getExercisesByType(type) {
        const exercises = this.getAllExercises();
        return exercises.filter(ex => ex.type === type);
    },
    
    /**
     * 根据难度级别获取练习题
     * @param {string} level - 难度级别
     * @returns {Array} 练习题数组
     */
    getExercisesByLevel(level) {
        const exercises = this.getAllExercises();
        return exercises.filter(ex => ex.level === level);
    },
    
    /**
     * 保存单个练习题
     * @param {Object} exercise - 练习题对象
     * @returns {boolean} 是否成功
     */
    saveExercise(exercise) {
        try {
            const exercises = this.getAllExercises();
            
            // 检查是否已存在
            const existingIndex = exercises.findIndex(ex => ex.id === exercise.id);
            
            if (existingIndex >= 0) {
                // 更新现有练习题
                exercises[existingIndex] = exercise;
            } else {
                // 添加新练习题
                exercises.push(exercise);
            }
            
            localStorage.setItem('grammarExercises', JSON.stringify(exercises));
            
            // 🔥 v8.0.6: 自动上传到 Supabase 云端
            this._autoUploadToCloud(exercises);
            
            return true;
        } catch (error) {
            console.error('保存练习题失败:', error);
            return false;
        }
    },
    
    /**
     * 批量保存练习题
     * @param {Array} exerciseList - 练习题数组
     * @returns {number} 成功保存的数量
     */
    saveExercises(exerciseList) {
        try {
            const exercises = this.getAllExercises();
            let savedCount = 0;
            
            exerciseList.forEach(exercise => {
                const existingIndex = exercises.findIndex(ex => ex.id === exercise.id);
                
                if (existingIndex >= 0) {
                    exercises[existingIndex] = exercise;
                } else {
                    exercises.push(exercise);
                }
                savedCount++;
            });
            
            localStorage.setItem('grammarExercises', JSON.stringify(exercises));
            
            // 🔥 v8.0.6: 自动上传到 Supabase 云端
            this._autoUploadToCloud(exercises);
            
            return savedCount;
        } catch (error) {
            console.error('批量保存练习题失败:', error);
            return 0;
        }
    },
    
    /**
     * 删除练习题
     * @param {string} exerciseId - 练习题ID
     * @returns {boolean} 是否成功
     */
    deleteExercise(exerciseId) {
        try {
            const exercises = this.getAllExercises();
            const filtered = exercises.filter(ex => ex.id !== exerciseId);
            
            localStorage.setItem('grammarExercises', JSON.stringify(filtered));
            
            // 🔥 v8.0.6: 自动上传到 Supabase 云端
            this._autoUploadToCloud(filtered);
            
            return true;
        } catch (error) {
            console.error('删除练习题失败:', error);
            return false;
        }
    },
    
    /**
     * 🔥 v8.0.6: 自动上传到 Supabase 云端
     * @private
     * @param {Array} exercises - 练习题数组
     */
    _autoUploadToCloud(exercises) {
        if (typeof SupabaseSync !== 'undefined' && SupabaseSync.isInitialized) {
            // 异步上传语法练习到云端（不阻塞界面）
            SupabaseSync.uploadGrammarExercises(exercises).then(result => {
                if (result.success) {
                    console.log(`✅ 语法练习已自动上传到云端 (${result.count} 个)`);
                } else {
                    console.warn('⚠️ 语法练习上传失败：', result.error);
                }
            }).catch(error => {
                console.error('❌ 语法练习上传异常：', error);
            });
        }
    },
    
    /**
     * 清空所有练习题
     * @returns {boolean} 是否成功
     */
    clearAllExercises() {
        try {
            localStorage.setItem('grammarExercises', JSON.stringify([]));
            console.log('✅ 练习题库已清空');
            return true;
        } catch (error) {
            console.error('清空练习题失败:', error);
            return false;
        }
    },
    
    /**
     * 获取练习题统计信息
     * @returns {Object} 统计信息
     */
    getExerciseStatistics() {
        const exercises = this.getAllExercises();
        
        // 按语法点分类统计
        const byGrammarPoint = {};
        exercises.forEach(ex => {
            if (!byGrammarPoint[ex.grammarPointId]) {
                byGrammarPoint[ex.grammarPointId] = 0;
            }
            byGrammarPoint[ex.grammarPointId]++;
        });
        
        // 按题型统计
        const byType = {};
        exercises.forEach(ex => {
            if (!byType[ex.type]) {
                byType[ex.type] = 0;
            }
            byType[ex.type]++;
        });
        
        // 按难度统计
        const byLevel = {};
        exercises.forEach(ex => {
            if (!byLevel[ex.level]) {
                byLevel[ex.level] = 0;
            }
            byLevel[ex.level]++;
        });
        
        return {
            total: exercises.length,
            byGrammarPoint,
            byType,
            byLevel
        };
    },
    
    // ========================================
    // 练习记录数据管理
    // ========================================
    
    /**
     * 获取所有练习记录
     * @returns {Array} 记录数组
     */
    getAllRecords() {
        const data = localStorage.getItem('exerciseRecords');
        return data ? JSON.parse(data) : [];
    },
    
    /**
     * 根据学生ID获取练习记录
     * @param {string} studentId - 学生ID
     * @returns {Array} 记录数组
     */
    getRecordsByStudent(studentId) {
        const records = this.getAllRecords();
        return records.filter(rec => rec.studentId === studentId);
    },
    
    /**
     * 根据学生ID和语法点ID获取记录
     * @param {string} studentId - 学生ID
     * @param {string} grammarPointId - 语法点ID
     * @returns {Array} 记录数组
     */
    getRecordsByStudentAndGrammarPoint(studentId, grammarPointId) {
        const records = this.getAllRecords();
        return records.filter(rec => 
            rec.studentId === studentId && rec.grammarPointId === grammarPointId
        );
    },
    
    /**
     * 根据练习题ID获取记录
     * @param {string} exerciseId - 练习题ID
     * @returns {Array} 记录数组
     */
    getRecordsByExercise(exerciseId) {
        const records = this.getAllRecords();
        return records.filter(rec => rec.exerciseId === exerciseId);
    },
    
    /**
     * 保存练习记录
     * @param {Object} record - 练习记录对象
     * @returns {boolean} 是否成功
     */
    saveRecord(record) {
        try {
            const records = this.getAllRecords();
            
            // 添加时间戳（如果没有）
            if (!record.submittedAt) {
                record.submittedAt = Date.now();
            }
            
            records.push(record);
            localStorage.setItem('exerciseRecords', JSON.stringify(records));
            return true;
        } catch (error) {
            console.error('保存练习记录失败:', error);
            return false;
        }
    },
    
    /**
     * 清空某个学生的所有记录
     * @param {string} studentId - 学生ID
     * @returns {boolean} 是否成功
     */
    clearStudentRecords(studentId) {
        try {
            const records = this.getAllRecords();
            const filtered = records.filter(rec => rec.studentId !== studentId);
            
            localStorage.setItem('exerciseRecords', JSON.stringify(filtered));
            return true;
        } catch (error) {
            console.error('清空学生记录失败:', error);
            return false;
        }
    },
    
    /**
     * 清空所有练习记录
     * @returns {boolean} 是否成功
     */
    clearAllRecords() {
        try {
            localStorage.setItem('exerciseRecords', JSON.stringify([]));
            console.log('✅ 练习记录已清空');
            return true;
        } catch (error) {
            console.error('清空练习记录失败:', error);
            return false;
        }
    },
    
    // ========================================
    // 学习进度数据管理
    // ========================================
    
    /**
     * 获取所有学习进度
     * @returns {Array} 进度数组
     */
    getAllProgress() {
        const data = localStorage.getItem('grammarProgress');
        return data ? JSON.parse(data) : [];
    },
    
    /**
     * 获取学生的所有学习进度
     * @param {string} studentId - 学生ID
     * @returns {Array} 进度数组
     */
    getProgressByStudent(studentId) {
        const progress = this.getAllProgress();
        return progress.filter(p => p.studentId === studentId);
    },
    
    /**
     * 获取学生在特定语法点的进度
     * @param {string} studentId - 学生ID
     * @param {string} grammarPointId - 语法点ID
     * @returns {Object|null} 进度对象
     */
    getProgress(studentId, grammarPointId) {
        const progress = this.getAllProgress();
        return progress.find(p => 
            p.studentId === studentId && p.grammarPointId === grammarPointId
        ) || null;
    },
    
    /**
     * 保存学习进度
     * @param {Object} progressData - 进度对象
     * @returns {boolean} 是否成功
     */
    saveProgress(progressData) {
        try {
            const progress = this.getAllProgress();
            
            // 查找是否已存在
            const existingIndex = progress.findIndex(p => 
                p.studentId === progressData.studentId && 
                p.grammarPointId === progressData.grammarPointId
            );
            
            if (existingIndex >= 0) {
                // 更新现有进度
                progress[existingIndex] = progressData;
            } else {
                // 添加新进度
                progress.push(progressData);
            }
            
            localStorage.setItem('grammarProgress', JSON.stringify(progress));
            return true;
        } catch (error) {
            console.error('保存学习进度失败:', error);
            return false;
        }
    },
    
    /**
     * 清空某个学生的所有进度
     * @param {string} studentId - 学生ID
     * @returns {boolean} 是否成功
     */
    clearStudentProgress(studentId) {
        try {
            const progress = this.getAllProgress();
            const filtered = progress.filter(p => p.studentId !== studentId);
            
            localStorage.setItem('grammarProgress', JSON.stringify(filtered));
            return true;
        } catch (error) {
            console.error('清空学生进度失败:', error);
            return false;
        }
    },
    
    /**
     * 清空所有学习进度
     * @returns {boolean} 是否成功
     */
    clearAllProgress() {
        try {
            localStorage.setItem('grammarProgress', JSON.stringify([]));
            console.log('✅ 学习进度已清空');
            return true;
        } catch (error) {
            console.error('清空学习进度失败:', error);
            return false;
        }
    },
    
    // ========================================
    // 辅助工具方法
    // ========================================
    
    /**
     * 生成唯一ID
     * @param {string} prefix - ID前缀
     * @returns {string} 唯一ID
     */
    generateId(prefix = 'ex') {
        return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    },
    
    /**
     * 导出所有数据（用于备份）
     * @returns {Object} 所有数据
     */
    exportAllData() {
        return {
            exercises: this.getAllExercises(),
            records: this.getAllRecords(),
            progress: this.getAllProgress(),
            exportedAt: Date.now()
        };
    },
    
    /**
     * 导入数据（用于恢复）
     * @param {Object} data - 导入的数据
     * @returns {boolean} 是否成功
     */
    importAllData(data) {
        try {
            if (data.exercises) {
                localStorage.setItem('grammarExercises', JSON.stringify(data.exercises));
            }
            if (data.records) {
                localStorage.setItem('exerciseRecords', JSON.stringify(data.records));
            }
            if (data.progress) {
                localStorage.setItem('grammarProgress', JSON.stringify(data.progress));
            }
            
            console.log('✅ 数据导入成功');
            return true;
        } catch (error) {
            console.error('导入数据失败:', error);
            return false;
        }
    },
    
    /**
     * 获取数据大小统计
     * @returns {Object} 大小统计
     */
    getDataSize() {
        const exercises = localStorage.getItem('grammarExercises') || '[]';
        const records = localStorage.getItem('exerciseRecords') || '[]';
        const progress = localStorage.getItem('grammarProgress') || '[]';
        
        return {
            exercises: (exercises.length / 1024).toFixed(2) + ' KB',
            records: (records.length / 1024).toFixed(2) + ' KB',
            progress: (progress.length / 1024).toFixed(2) + ' KB',
            total: ((exercises.length + records.length + progress.length) / 1024).toFixed(2) + ' KB'
        };
    }
};

// 暴露到全局作用域
window.GrammarExerciseData = GrammarExerciseData;
console.log('✅ GrammarExerciseData 已暴露到 window 对象');

// 自动初始化
if (typeof window !== 'undefined') {
    // 页面加载时自动初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            GrammarExerciseData.init();
        });
    } else {
        GrammarExerciseData.init();
    }
}
