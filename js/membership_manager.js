// 会员权限管理模块 - Membership Permission Manager

const MembershipManager = {
    // 会员类型
    MEMBERSHIP_TYPES: {
        TRIAL: 'trial',      // 体验版
        PREMIUM: 'premium'   // 完整版
    },
    
    // 体验版限制
    TRIAL_LIMITS: {
        WORD_UNITS: 1,           // 单词练习：每个教材/级别只开放第1个Unit
        GRAMMAR_POINTS: 3,       // 语法点学习：只开放前3个语法点
        GRAMMAR_EXERCISES: 3     // 语法练习：只开放前3个语法点
    },
    
    /**
     * 检查学生是否有完整版权限
     */
    isPremium(userId) {
        if (!userId) return false;
        
        const data = DataManager.getData();
        const user = data.users.find(u => u.id === userId);
        
        if (!user || user.role !== 'student') return false;
        
        return user.membership === this.MEMBERSHIP_TYPES.PREMIUM;
    },
    
    /**
     * 检查学生是否是体验版
     */
    isTrial(userId) {
        if (!userId) return false;
        
        const data = DataManager.getData();
        const user = data.users.find(u => u.id === userId);
        
        if (!user || user.role !== 'student') return false;
        
        return user.membership === this.MEMBERSHIP_TYPES.TRIAL || !user.membership;
    },
    
    /**
     * 获取会员状态
     */
    getMembershipStatus(userId) {
        const user = Auth.getCurrentUser();
        if (!user || user.id !== userId) {
            const data = DataManager.getData();
            const targetUser = data.users.find(u => u.id === userId);
            if (targetUser) {
                return targetUser.membership || this.MEMBERSHIP_TYPES.TRIAL;
            }
        }
        return user.membership || this.MEMBERSHIP_TYPES.TRIAL;
    },
    
    /**
     * 检查单词Unit是否解锁
     */
    isWordUnitUnlocked(userId, textbook, level, unit) {
        // 完整版用户全部解锁
        if (this.isPremium(userId)) return true;
        
        // 体验版用户：检查是否是该教材/级别的第一个Unit
        const data = DataManager.getData();
        const words = data.words.filter(w => w.textbook === textbook && w.level === level);
        
        if (words.length === 0) return false;
        
        // 获取该教材/级别的所有Unit并排序
        const units = [...new Set(words.map(w => w.unit))];
        const sortedUnits = Utils.sortUnits(units);
        
        // 只解锁第一个Unit
        return sortedUnits.indexOf(unit) === 0;
    },
    
    /**
     * 检查语法点是否解锁
     */
    isGrammarPointUnlocked(userId, grammarPointId) {
        // 完整版用户全部解锁
        if (this.isPremium(userId)) return true;
        
        // 体验版用户：只解锁前N个语法点
        const grammarLibrary = window.GrammarLibrary;
        if (!grammarLibrary) return false;
        
        const allPoints = grammarLibrary.getAllGrammarPoints();
        const pointIndex = allPoints.findIndex(p => p.id === grammarPointId);
        
        return pointIndex >= 0 && pointIndex < this.TRIAL_LIMITS.GRAMMAR_POINTS;
    },
    
    /**
     * 获取解锁的语法点列表
     */
    getUnlockedGrammarPoints(userId) {
        const grammarLibrary = window.GrammarLibrary;
        if (!grammarLibrary) return [];
        
        const allPoints = grammarLibrary.getAllGrammarPoints();
        
        // 完整版用户全部解锁
        if (this.isPremium(userId)) {
            return allPoints.map(p => p.id);
        }
        
        // 体验版用户：只返回前N个
        return allPoints.slice(0, this.TRIAL_LIMITS.GRAMMAR_POINTS).map(p => p.id);
    },
    
    /**
     * 升级为完整版
     */
    upgradeToPremium(userId) {
        const data = DataManager.getData();
        const user = data.users.find(u => u.id === userId);
        
        if (!user) {
            return { success: false, message: '用户不存在' };
        }
        
        if (user.role !== 'student') {
            return { success: false, message: '只能为学生账号升级' };
        }
        
        if (user.membership === this.MEMBERSHIP_TYPES.PREMIUM) {
            return { success: false, message: '该学生已是完整版用户' };
        }
        
        user.membership = this.MEMBERSHIP_TYPES.PREMIUM;
        user.membershipUpgradedAt = Date.now();
        
        DataManager.saveData(data);
        
        return { 
            success: true, 
            message: '升级成功',
            user: user
        };
    },
    
    /**
     * 降级为体验版
     */
    downgradeToTrial(userId) {
        const data = DataManager.getData();
        const user = data.users.find(u => u.id === userId);
        
        if (!user) {
            return { success: false, message: '用户不存在' };
        }
        
        if (user.role !== 'student') {
            return { success: false, message: '只能为学生账号降级' };
        }
        
        if (user.membership === this.MEMBERSHIP_TYPES.TRIAL) {
            return { success: false, message: '该学生已是体验版用户' };
        }
        
        user.membership = this.MEMBERSHIP_TYPES.TRIAL;
        user.membershipDowngradedAt = Date.now();
        
        DataManager.saveData(data);
        
        return { 
            success: true, 
            message: '降级成功',
            user: user
        };
    },
    
    /**
     * 显示升级提示
     */
    showUpgradePrompt(feature) {
        const featureNames = {
            'word': '更多单词Unit',
            'grammar_learning': '完整语法点学习',
            'grammar_exercise': '完整语法练习'
        };
        
        const featureName = featureNames[feature] || '此功能';
        
        alert(`🔒 此内容需要完整版权限\n\n您当前使用的是体验版，${featureName}仅对完整版用户开放。\n\n体验版限制：\n• 单词练习：每个教材/级别仅开放第1个Unit\n• 语法学习：仅开放前${this.TRIAL_LIMITS.GRAMMAR_POINTS}个语法点\n• 语法练习：仅开放前${this.TRIAL_LIMITS.GRAMMAR_EXERCISES}个语法点\n\n如需解锁完整内容，请联系管理员升级为完整版。`);
    },
    
    /**
     * 获取会员信息HTML（用于显示在界面上）
     */
    getMembershipBadgeHTML(userId) {
        if (this.isPremium(userId)) {
            return '<span class="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full"><i class="fas fa-crown mr-1"></i>完整版</span>';
        } else {
            return '<span class="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full"><i class="fas fa-gift mr-1"></i>体验版</span>';
        }
    },
    
    /**
     * 获取限制说明文本
     */
    getLimitDescription() {
        return `体验版限制：\n• 单词练习：每个教材/级别仅第1个Unit\n• 语法学习：前${this.TRIAL_LIMITS.GRAMMAR_POINTS}个语法点\n• 语法练习：前${this.TRIAL_LIMITS.GRAMMAR_EXERCISES}个语法点`;
    }
};

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MembershipManager;
}

// 暴露到全局
window.MembershipManager = MembershipManager;

console.log('✅ 会员权限管理模块已加载');
