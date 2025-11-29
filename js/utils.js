// 工具函数模块 - Utility Functions

const Utils = {
    /**
     * 智能排序级别
     * 支持多种格式：Level 1, Level 2, Foundations, Starter, 七上, 八下, 九上等
     */
    sortLevels(levels) {
        // 定义级别优先级（包含CEFR标准）
        const priorityLevels = {
            'Foundations': 0,
            'Foundation': 0,
            'Starter': 1,
            'Beginner': 2,
            'Elementary': 3,
            'Pre-Intermediate': 4,
            'Intermediate': 5,
            'Upper-Intermediate': 6,
            'Advanced': 7,
            // CEFR标准级别
            'A1': 2,
            'A2': 3,
            'B1': 4,
            'B2': 5,
            'C1': 6,
            'C2': 7
        };

        // 中文数字映射
        const chineseNumbers = {
            '一': 1, '二': 2, '三': 3, '四': 4, '五': 5,
            '六': 6, '七': 7, '八': 8, '九': 9, '十': 10
        };

        return levels.sort((a, b) => {
            // 处理特殊级别名称
            if (priorityLevels.hasOwnProperty(a)) {
                if (priorityLevels.hasOwnProperty(b)) {
                    return priorityLevels[a] - priorityLevels[b];
                }
                return -1; // a是特殊级别，排在前面
            }
            if (priorityLevels.hasOwnProperty(b)) {
                return 1; // b是特殊级别，排在前面
            }

            // 处理CEFR范围格式：Elementary (A1-B1), Intermediate (B1-B2)等
            const aCefrRangeMatch = a.match(/\(([A-C][12])-([A-C][12])\)/);
            const bCefrRangeMatch = b.match(/\(([A-C][12])-([A-C][12])\)/);
            
            if (aCefrRangeMatch && bCefrRangeMatch) {
                // 使用起始级别进行比较
                const aStart = aCefrRangeMatch[1];
                const bStart = bCefrRangeMatch[1];
                const aPriority = priorityLevels[aStart] || 0;
                const bPriority = priorityLevels[bStart] || 0;
                return aPriority - bPriority;
            }

            // 处理单独的CEFR级别：A1, A2, B1, B2, C1, C2
            const aCefrMatch = a.match(/^([A-C][12])$/);
            const bCefrMatch = b.match(/^([A-C][12])$/);
            
            if (aCefrMatch && bCefrMatch) {
                const aPriority = priorityLevels[aCefrMatch[1]] || 0;
                const bPriority = priorityLevels[bCefrMatch[1]] || 0;
                return aPriority - bPriority;
            }

            // 处理 "Level X" 格式
            const aLevelMatch = a.match(/Level\s*(\d+)/i);
            const bLevelMatch = b.match(/Level\s*(\d+)/i);
            
            if (aLevelMatch && bLevelMatch) {
                return parseInt(aLevelMatch[1]) - parseInt(bLevelMatch[1]);
            }

            // 处理中文年级格式：七上、七下、八上、八下、九上、九下等
            const aChineseMatch = a.match(/^([一二三四五六七八九十]+)(上|下)$/);
            const bChineseMatch = b.match(/^([一二三四五六七八九十]+)(上|下)$/);

            if (aChineseMatch && bChineseMatch) {
                const aGrade = chineseNumbers[aChineseMatch[1]] || 0;
                const bGrade = chineseNumbers[bChineseMatch[1]] || 0;
                
                // 先按年级排序
                if (aGrade !== bGrade) {
                    return aGrade - bGrade;
                }
                
                // 年级相同，按上下学期排序（上在前，下在后）
                const aSemester = aChineseMatch[2];
                const bSemester = bChineseMatch[2];
                
                if (aSemester === '上' && bSemester === '下') return -1;
                if (aSemester === '下' && bSemester === '上') return 1;
                return 0;
            }

            // 处理阿拉伯数字年级格式：7上、7下、8上、8下、9上、9下等
            const aNumberMatch = a.match(/^(\d+)(上|下)$/);
            const bNumberMatch = b.match(/^(\d+)(上|下)$/);

            if (aNumberMatch && bNumberMatch) {
                const aGrade = parseInt(aNumberMatch[1]);
                const bGrade = parseInt(bNumberMatch[1]);
                
                // 先按年级排序
                if (aGrade !== bGrade) {
                    return aGrade - bGrade;
                }
                
                // 年级相同，按上下学期排序
                const aSemester = aNumberMatch[2];
                const bSemester = bNumberMatch[2];
                
                if (aSemester === '上' && bSemester === '下') return -1;
                if (aSemester === '下' && bSemester === '上') return 1;
                return 0;
            }

            // 如果一个是中文格式，一个是数字格式，都匹配时需要比较
            if (aChineseMatch && bNumberMatch) {
                const aGrade = chineseNumbers[aChineseMatch[1]];
                const bGrade = parseInt(bNumberMatch[1]);
                
                if (aGrade !== bGrade) {
                    return aGrade - bGrade;
                }
                
                const aSemester = aChineseMatch[2];
                const bSemester = bNumberMatch[2];
                
                if (aSemester === '上' && bSemester === '下') return -1;
                if (aSemester === '下' && bSemester === '上') return 1;
                return 0;
            }

            if (aNumberMatch && bChineseMatch) {
                const aGrade = parseInt(aNumberMatch[1]);
                const bGrade = chineseNumbers[bChineseMatch[1]];
                
                if (aGrade !== bGrade) {
                    return aGrade - bGrade;
                }
                
                const aSemester = aNumberMatch[2];
                const bSemester = bChineseMatch[2];
                
                if (aSemester === '上' && bSemester === '下') return -1;
                if (aSemester === '下' && bSemester === '上') return 1;
                return 0;
            }
            
            // 如果都不匹配，按字母顺序
            return a.localeCompare(b, 'zh-CN');
        });
    },

    /**
     * 智能排序单元
     * 支持多种格式：Unit 1, Unit 1A, Unit 1B, Unit 12A等
     */
    sortUnits(units) {
        return units.sort((a, b) => {
            // 尝试提取单元号和子单元
            const aMatch = a.match(/Unit\s*(\d+)([A-Z])?/i);
            const bMatch = b.match(/Unit\s*(\d+)([A-Z])?/i);
            
            if (aMatch && bMatch) {
                const aNum = parseInt(aMatch[1]);
                const bNum = parseInt(bMatch[1]);
                
                // 先按数字排序
                if (aNum !== bNum) {
                    return aNum - bNum;
                }
                
                // 数字相同，按字母排序
                const aLetter = aMatch[2] || '';
                const bLetter = bMatch[2] || '';
                return aLetter.localeCompare(bLetter);
            }
            
            // 如果都不匹配，按字母顺序
            return a.localeCompare(b);
        });
    },

    /**
     * 格式化级别显示
     * 统一显示格式
     */
    formatLevel(level) {
        // 如果是 Level X 格式，保持原样
        if (/Level\s*\d+/i.test(level)) {
            return level;
        }
        // 其他格式也保持原样
        return level;
    },

    /**
     * 格式化单元显示
     * 统一显示格式
     */
    formatUnit(unit) {
        // 如果是 Unit X 或 Unit XA 格式，保持原样
        if (/Unit\s*\d+[A-Z]?/i.test(unit)) {
            return unit;
        }
        // 其他格式也保持原样
        return unit;
    },

    /**
     * 获取排序后的唯一教材列表
     */
    getUniqueTextbooks(words) {
        const textbooks = [...new Set(words.map(w => w.textbook))];
        // 按字母顺序排序
        return textbooks.sort();
    },

    /**
     * 获取排序后的唯一级别列表
     */
    getUniqueLevels(items, textbook) {
        const levels = [...new Set(items
            .filter(item => item.textbook === textbook)
            .map(item => item.level))];
        return this.sortLevels(levels);
    },

    /**
     * 获取排序后的唯一单元列表
     */
    getUniqueUnits(items, textbook, level) {
        const units = [...new Set(items
            .filter(item => item.textbook === textbook && item.level === level)
            .map(item => item.unit))];
        return this.sortUnits(units);
    },

    /**
     * 验证级别格式
     */
    validateLevel(level) {
        const validPatterns = [
            /^Level\s*\d+$/i,           // Level 1, Level 2
            /^Foundations?$/i,          // Foundations, Foundation
            /^Starter$/i,               // Starter
            /^Beginner$/i,              // Beginner
            /^Elementary$/i,            // Elementary
            /^Pre-Intermediate$/i,      // Pre-Intermediate
            /^Intermediate$/i,          // Intermediate
            /^Upper-Intermediate$/i,    // Upper-Intermediate
            /^Advanced$/i,              // Advanced
            /^[A-C][12]$/,              // A1, A2, B1, B2, C1, C2 (CEFR)
            /^.+\([A-C][12]-[A-C][12]\)$/,  // Elementary (A1-B1), Intermediate (B1-B2)
            /^[一二三四五六七八九十]+(上|下)$/,  // 七上、八下、九上等
            /^\d+(上|下)$/              // 7上、8下、9上等
        ];
        
        return validPatterns.some(pattern => pattern.test(level));
    },

    /**
     * 验证单元格式
     */
    validateUnit(unit) {
        const validPatterns = [
            /^Unit\s*\d+[A-Z]?$/i,      // Unit 1, Unit 1A, Unit 12B
            /^Chapter\s*\d+$/i,         // Chapter 1
            /^Lesson\s*\d+$/i           // Lesson 1
        ];
        
        return validPatterns.some(pattern => pattern.test(unit));
    },

    /**
     * 生成级别建议
     * 根据现有数据给出建议的级别格式
     */
    suggestLevelFormat(existingLevels) {
        // 检查是否有 "Level X" 格式
        const hasLevelFormat = existingLevels.some(l => /Level\s*\d+/i.test(l));
        
        if (hasLevelFormat) {
            // 找出最大的Level数字
            const maxLevel = Math.max(...existingLevels
                .map(l => {
                    const match = l.match(/Level\s*(\d+)/i);
                    return match ? parseInt(match[1]) : 0;
                })
            );
            return `Level ${maxLevel + 1}`;
        }
        
        // 如果没有Level格式，返回默认
        return 'Level 1';
    },

    /**
     * 生成单元建议
     * 根据现有数据给出建议的单元格式
     */
    suggestUnitFormat(existingUnits) {
        // 检查是否有 "Unit X" 或 "Unit XA" 格式
        const hasUnitFormat = existingUnits.some(u => /Unit\s*\d+[A-Z]?/i.test(u));
        
        if (hasUnitFormat) {
            // 找出最大的Unit数字
            const maxUnit = Math.max(...existingUnits
                .map(u => {
                    const match = u.match(/Unit\s*(\d+)/i);
                    return match ? parseInt(match[1]) : 0;
                })
            );
            
            // 检查是否使用了字母后缀
            const hasLetterSuffix = existingUnits.some(u => /Unit\s*\d+[A-Z]/i.test(u));
            
            if (hasLetterSuffix) {
                return `Unit ${maxUnit + 1}A`;
            }
            return `Unit ${maxUnit + 1}`;
        }
        
        // 如果没有Unit格式，返回默认
        return 'Unit 1';
    },

    /**
     * 数据统计
     */
    getDataStatistics(data) {
        const stats = {
            totalWords: data.words.length,
            // totalGrammar 已移除 - 新版使用独立存储
            textbooks: {},
            levels: {},
            units: {}
        };

        // 按教材统计
        data.words.forEach(word => {
            if (!stats.textbooks[word.textbook]) {
                stats.textbooks[word.textbook] = 0;
            }
            stats.textbooks[word.textbook]++;
        });

        // 按级别统计
        data.words.forEach(word => {
            const key = `${word.textbook} - ${word.level}`;
            if (!stats.levels[key]) {
                stats.levels[key] = 0;
            }
            stats.levels[key]++;
        });

        // 按单元统计
        data.words.forEach(word => {
            const key = `${word.textbook} - ${word.level} - ${word.unit}`;
            if (!stats.units[key]) {
                stats.units[key] = 0;
            }
            stats.units[key]++;
        });

        return stats;
    },

    /**
     * 打印数据统计（用于调试）
     */
    printDataStatistics() {
        const data = DataManager.getData();
        const stats = this.getDataStatistics(data);

        console.log('=== 数据统计 ===');
        console.log('单词总数：', stats.totalWords);
        console.log('语法题总数：', stats.totalGrammar);
        console.log('\n按教材统计：');
        Object.entries(stats.textbooks).forEach(([textbook, count]) => {
            console.log(`  ${textbook}: ${count}个单词`);
        });
        console.log('\n按级别统计：');
        Object.entries(stats.levels).forEach(([level, count]) => {
            console.log(`  ${level}: ${count}个单词`);
        });
    },
    
    /**
     * 显示模态框
     * @param {string} content - HTML内容
     */
    showModal(content) {
        // 创建模态框容器
        let modalContainer = document.getElementById('globalModalContainer');
        if (!modalContainer) {
            modalContainer = document.createElement('div');
            modalContainer.id = 'globalModalContainer';
            document.body.appendChild(modalContainer);
        }
        
        // 设置模态框HTML
        modalContainer.innerHTML = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 fade-in" 
                 onclick="if(event.target === this) Utils.closeModal()">
                <div class="bg-white rounded-xl shadow-2xl max-w-6xl max-h-[90vh] overflow-y-auto m-4"
                     onclick="event.stopPropagation()">
                    ${content}
                </div>
            </div>
        `;
        
        // 禁止body滚动
        document.body.style.overflow = 'hidden';
    },
    
    /**
     * 关闭模态框
     */
    closeModal() {
        const modalContainer = document.getElementById('globalModalContainer');
        if (modalContainer) {
            modalContainer.innerHTML = '';
        }
        
        // 恢复body滚动
        document.body.style.overflow = '';
    }
};

// ✅ v5.0.1: 暴露到 window 对象，解决模块作用域问题
window.Utils = Utils;

// 导出工具函数
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Utils;
}
