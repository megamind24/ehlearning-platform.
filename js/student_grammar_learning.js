/**
 * 学生端语法点学习模块 v4.0
 * 提供语法点详细解析、例句、规则说明
 */

const StudentGrammarLearning = {
    /**
     * 渲染语法学习主界面 - 显示所有语法分类
     */
    renderGrammarLearningHome() {
        const grammarLibrary = window.GrammarLibrary;
        
        if (!grammarLibrary) {
            return `
                <div class="max-w-4xl mx-auto">
                    <div class="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
                        <i class="fas fa-exclamation-triangle text-yellow-500 text-3xl mb-4"></i>
                        <p class="text-gray-700">语法库系统未加载，请刷新页面</p>
                    </div>
                </div>
            `;
        }
        
        // 获取所有分类
        const categories = grammarLibrary.getAllCategories();
        
        // 统计每个分类的语法点数量
        const categoryStats = {};
        categories.forEach(cat => {
            const points = grammarLibrary.getGrammarPointsByCategory(cat);
            categoryStats[cat] = points.length;
        });
        
        return `
            <div class="max-w-6xl mx-auto">
                <!-- 标题 -->
                <div class="text-center mb-8">
                    <h2 class="text-3xl font-bold text-gray-800 mb-2">
                        <i class="fas fa-book-open text-blue-500 mr-2"></i>语法点学习
                    </h2>
                    <p class="text-gray-600">系统学习 Grammar in Use 语法知识点</p>
                </div>
                
                <!-- 语法分类网格 -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    ${categories.map(category => {
                        const count = categoryStats[category];
                        const icon = this.getCategoryIcon(category);
                        const color = this.getCategoryColor(category);
                        
                        return `
                            <div class="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-${color}-500"
                                 onclick="StudentGrammarLearning.showCategoryPoints('${category}')">
                                <div class="p-6">
                                    <div class="flex items-start justify-between mb-4">
                                        <div class="w-12 h-12 bg-gradient-to-br from-${color}-400 to-${color}-600 rounded-lg flex items-center justify-center">
                                            <i class="fas ${icon} text-white text-xl"></i>
                                        </div>
                                        <span class="bg-${color}-100 text-${color}-700 px-3 py-1 rounded-full text-sm font-medium">
                                            ${count} 个语法点
                                        </span>
                                    </div>
                                    <h3 class="text-xl font-bold text-gray-800 mb-2">${category}</h3>
                                    <p class="text-gray-600 text-sm mb-4">
                                        系统学习${category}相关语法知识
                                    </p>
                                    <div class="flex items-center text-${color}-600 font-medium">
                                        <span>开始学习</span>
                                        <i class="fas fa-arrow-right ml-2"></i>
                                    </div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
                
                <!-- 统计信息 -->
                <div class="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
                    <div class="grid grid-cols-2 gap-6 text-center">
                        <div>
                            <div class="text-3xl font-bold text-blue-600">${categories.length}</div>
                            <div class="text-gray-600 mt-1">语法分类</div>
                        </div>
                        <div>
                            <div class="text-3xl font-bold text-indigo-600">${Object.values(categoryStats).reduce((sum, count) => sum + count, 0)}</div>
                            <div class="text-gray-600 mt-1">语法知识点</div>
                        </div>
                    </div>
                </div>
                
                <!-- 学习提示 -->
                <div class="mt-6 bg-green-50 border border-green-200 rounded-xl p-4">
                    <div class="flex items-start">
                        <i class="fas fa-lightbulb text-green-500 text-xl mr-3 mt-1"></i>
                        <div>
                            <h4 class="font-semibold text-green-800 mb-1">学习建议</h4>
                            <p class="text-green-700 text-sm">
                                每个语法点都包含详细的规则说明、丰富的例句和常见错误提示。建议先学习语法点，再进行相关练习，效果更佳！
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    /**
     * 显示指定分类下的所有语法点列表
     */
    showCategoryPoints(category) {
        const grammarLibrary = window.GrammarLibrary;
        const grammarPoints = grammarLibrary.getGrammarPointsByCategory(category);
        
        const color = this.getCategoryColor(category);
        const icon = this.getCategoryIcon(category);
        
        const html = `
            <div class="max-w-6xl mx-auto">
                <!-- 返回按钮 -->
                <button onclick="Student.navigateTo('grammar-learning')" 
                        class="mb-6 text-gray-600 hover:text-gray-800 flex items-center">
                    <i class="fas fa-arrow-left mr-2"></i>返回分类选择
                </button>
                
                <!-- 分类标题 -->
                <div class="bg-gradient-to-r from-${color}-500 to-${color}-600 rounded-xl p-8 mb-8 text-white">
                    <div class="flex items-center mb-2">
                        <div class="w-16 h-16 bg-white bg-opacity-20 rounded-xl flex items-center justify-center mr-4">
                            <i class="fas ${icon} text-3xl"></i>
                        </div>
                        <div>
                            <h2 class="text-3xl font-bold">${category}</h2>
                            <p class="text-${color}-100 mt-1">${grammarPoints.length} 个语法知识点</p>
                        </div>
                    </div>
                </div>
                
                <!-- 语法点列表 -->
                <div class="space-y-4">
                    ${grammarPoints.map((gp, index) => {
                        const user = Auth.getCurrentUser();
                        const isUnlocked = MembershipManager.isGrammarPointUnlocked(user.id, gp.id);
                        
                        return `
                        <div class="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all border-2 border-transparent hover:border-${color}-500 cursor-pointer ${!isUnlocked ? 'opacity-60' : ''}"
                             onclick="StudentGrammarLearning.${isUnlocked ? `showGrammarPointDetail('${gp.id}')` : `showLockedPrompt()`}">
                            <div class="p-6">
                                <div class="flex items-start justify-between">
                                    <div class="flex-1">
                                        <div class="flex items-center mb-2">
                                            <span class="w-8 h-8 bg-${color}-100 text-${color}-700 rounded-full flex items-center justify-center font-bold text-sm mr-3">
                                                ${index + 1}
                                            </span>
                                            <h3 class="text-xl font-bold text-gray-800">${gp.name} ${!isUnlocked ? '🔒' : ''}</h3>
                                        </div>
                                        <p class="text-gray-600 ml-11 mb-3">${gp.description}</p>
                                        <div class="flex items-center ml-11 text-sm space-x-4">
                                            <span class="bg-${color}-100 text-${color}-700 px-3 py-1 rounded-full font-medium">
                                                ${gp.level}
                                            </span>
                                            <span class="text-gray-500">
                                                <i class="fas fa-book mr-1"></i>${gp.textbook}
                                            </span>
                                            ${!isUnlocked ? '<span class="text-orange-600 font-medium"><i class="fas fa-lock mr-1"></i>需要完整版</span>' : ''}
                                        </div>
                                    </div>
                                    <div class="text-${color}-600 font-medium ml-4">
                                        ${isUnlocked ? '查看详情' : '🔒 锁定'} <i class="fas fa-chevron-right ml-1"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `}).join('')}
                </div>
            </div>
        `;
        
        document.getElementById('studentContent').innerHTML = html;
    },
    
    /**
     * 显示语法点详细内容
     */
    showGrammarPointDetail(grammarPointId) {
        const grammarLibrary = window.GrammarLibrary;
        const contentLibrary = window.GrammarPointsContent;
        
        const grammarPoint = grammarLibrary.getGrammarPointById(grammarPointId);
        if (!grammarPoint) {
            alert('语法点不存在');
            return;
        }
        
        const content = contentLibrary[grammarPointId];
        const color = this.getCategoryColor(grammarPoint.category);
        
        if (!content) {
            // 如果没有详细内容，显示基本信息
            const html = `
                <div class="max-w-5xl mx-auto">
                    <button onclick="StudentGrammarLearning.showCategoryPoints('${grammarPoint.category}')" 
                            class="mb-6 text-gray-600 hover:text-gray-800 flex items-center">
                        <i class="fas fa-arrow-left mr-2"></i>返回列表
                    </button>
                    
                    <div class="bg-white rounded-xl shadow-lg p-8">
                        <h2 class="text-3xl font-bold text-gray-800 mb-4">${grammarPoint.name}</h2>
                        <p class="text-gray-600 mb-4">${grammarPoint.description}</p>
                        <div class="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
                            <i class="fas fa-info-circle text-yellow-500 text-3xl mb-4"></i>
                            <p class="text-gray-700">该语法点的详细内容正在完善中...</p>
                        </div>
                    </div>
                </div>
            `;
            document.getElementById('studentContent').innerHTML = html;
            return;
        }
        
        // 渲染完整的语法点详情
        const html = `
            <div class="max-w-5xl mx-auto">
                <!-- 返回按钮 -->
                <button onclick="StudentGrammarLearning.showCategoryPoints('${grammarPoint.category}')" 
                        class="mb-6 text-gray-600 hover:text-gray-800 flex items-center">
                    <i class="fas fa-arrow-left mr-2"></i>返回 ${grammarPoint.category}
                </button>
                
                <!-- 标题卡片 -->
                <div class="bg-gradient-to-r from-${color}-500 to-${color}-600 rounded-xl p-8 mb-6 text-white shadow-lg">
                    <div class="flex items-center justify-between">
                        <div>
                            <h1 class="text-4xl font-bold mb-2">${content.title}</h1>
                            <p class="text-${color}-100 text-lg">${content.overview}</p>
                        </div>
                        <div class="text-right">
                            <div class="bg-white bg-opacity-20 px-4 py-2 rounded-lg mb-2">
                                <div class="text-sm">难度等级</div>
                                <div class="text-xl font-bold">${content.level}</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- 主要内容区域 -->
                <div class="space-y-6">
                    ${this.renderRulesSection(content.rules, color)}
                    ${this.renderExamplesSection(content.examples, color)}
                    ${this.renderTimeMarkersSection(content.timeMarkers, color)}
                    ${this.renderStativeVerbsSection(content.stativeVerbs, color)}
                    ${this.renderVsSimplePastSection(content.vsSimplePast, color)}
                    ${this.renderCanVsCouldSection(content.canVsCould, color)}
                    ${this.renderMustVsHaveToSection(content.mustVsHaveTo, color)}
                    ${this.renderAVsAnSection(content.aVsAn, color)}
                    ${this.renderFixedPhrasesSection(content.fixedPhrases, color)}
                    ${this.renderInOnAtSection(content.inOnAt, color)}
                    ${this.renderSpecialCasesSection(content.specialCases, color)}
                    ${this.renderStructureSection(content.structure, color)}
                    ${this.renderVariationsSection(content.variations, color)}
                    ${this.renderActiveToPassiveSection(content.activeToPassive, color)}
                    ${this.renderTensesTableSection(content.tenses, color)}
                    ${this.renderIrregularVerbsSection(content.irregularVerbs, color)}
                    ${this.renderCommonMistakesSection(content.commonMistakes, color)}
                    ${this.renderTipsSection(content.tips, color)}
                </div>
                
                <!-- 底部操作按钮 -->
                <div class="mt-8 bg-gray-50 rounded-xl p-6">
                    <div class="flex items-center justify-between">
                        <div>
                            <h3 class="font-bold text-gray-800 mb-1">学完了？开始练习吧！</h3>
                            <p class="text-gray-600 text-sm">通过练习巩固所学知识</p>
                        </div>
                        <button onclick="Student.navigateTo('grammar-practice')" 
                                class="bg-gradient-to-r from-${color}-500 to-${color}-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all">
                            <i class="fas fa-pencil-alt mr-2"></i>去练习
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.getElementById('studentContent').innerHTML = html;
        window.scrollTo(0, 0);
    },
    
    /**
     * 渲染规则部分
     */
    renderRulesSection(rules, color) {
        if (!rules || rules.length === 0) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-list-ol text-${color}-500 mr-2"></i>语法规则
                </h3>
                <div class="space-y-4">
                    ${rules.map(rule => `
                        <div class="border-l-4 border-${color}-500 pl-4">
                            <h4 class="font-bold text-gray-800 mb-2">${rule.title}</h4>
                            <ul class="space-y-1">
                                ${rule.content.map(item => `
                                    <li class="text-gray-700 flex items-start">
                                        <i class="fas fa-check-circle text-${color}-500 mr-2 mt-1"></i>
                                        <span>${item}</span>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染例句部分
     */
    renderExamplesSection(examples, color) {
        if (!examples || examples.length === 0) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-comments text-${color}-500 mr-2"></i>例句详解
                </h3>
                <div class="space-y-6">
                    ${examples.map(example => `
                        <div>
                            <h4 class="font-bold text-${color}-700 mb-3 flex items-center">
                                <span class="w-2 h-2 bg-${color}-500 rounded-full mr-2"></span>
                                ${example.situation}
                            </h4>
                            <div class="space-y-3 ml-4">
                                ${example.sentences.map(sent => `
                                    <div class="bg-gray-50 rounded-lg p-4">
                                        <div class="text-gray-800 font-medium mb-1">${sent.en}</div>
                                        <div class="text-gray-600 text-sm">${sent.zh}</div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染时间标志词部分
     */
    renderTimeMarkersSection(timeMarkers, color) {
        if (!timeMarkers || timeMarkers.length === 0) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-clock text-${color}-500 mr-2"></i>常用时间标志词
                </h3>
                <div class="flex flex-wrap gap-2">
                    ${timeMarkers.map(marker => `
                        <span class="bg-${color}-100 text-${color}-700 px-4 py-2 rounded-full text-sm font-medium">
                            ${marker}
                        </span>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染状态动词部分
     */
    renderStativeVerbsSection(stativeVerbs, color) {
        if (!stativeVerbs) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-ban text-red-500 mr-2"></i>${stativeVerbs.title}
                </h3>
                <div class="space-y-3">
                    ${stativeVerbs.categories.map(cat => `
                        <div>
                            <h4 class="font-semibold text-gray-700 mb-2">${cat.type}</h4>
                            <div class="flex flex-wrap gap-2 ml-4">
                                ${cat.verbs.map(verb => `
                                    <span class="bg-red-50 text-red-700 px-3 py-1 rounded-lg text-sm">
                                        ${verb}
                                    </span>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染对比部分（vs Simple Past）
     */
    renderVsSimplePastSection(vsSimplePast, color) {
        if (!vsSimplePast) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-exchange-alt text-${color}-500 mr-2"></i>${vsSimplePast.title}
                </h3>
                <div class="space-y-4">
                    ${vsSimplePast.comparisons.map(comp => `
                        <div class="border border-gray-200 rounded-lg p-4">
                            <div class="grid md:grid-cols-2 gap-4 mb-2">
                                <div class="bg-green-50 p-3 rounded">
                                    <div class="text-xs text-green-600 font-semibold mb-1">现在完成时</div>
                                    <div class="text-gray-800">${comp.perfectExample}</div>
                                </div>
                                <div class="bg-blue-50 p-3 rounded">
                                    <div class="text-xs text-blue-600 font-semibold mb-1">一般过去时</div>
                                    <div class="text-gray-800">${comp.pastExample}</div>
                                </div>
                            </div>
                            <div class="text-gray-600 text-sm">
                                <i class="fas fa-lightbulb text-yellow-500 mr-1"></i>${comp.explanation}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染 Can vs Could 对比
     */
    renderCanVsCouldSection(canVsCould, color) {
        if (!canVsCould) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-balance-scale text-${color}-500 mr-2"></i>${canVsCould.title}
                </h3>
                <div class="space-y-3">
                    ${canVsCould.comparisons.map(comp => `
                        <div class="border border-gray-200 rounded-lg p-4">
                            <div class="font-semibold text-${color}-700 mb-2">${comp.aspect}</div>
                            <div class="grid md:grid-cols-2 gap-3">
                                <div class="bg-blue-50 p-3 rounded">
                                    <div class="text-xs text-blue-600 font-semibold mb-1">Can</div>
                                    <div class="text-gray-800 text-sm">${comp.can}</div>
                                </div>
                                <div class="bg-purple-50 p-3 rounded">
                                    <div class="text-xs text-purple-600 font-semibold mb-1">Could</div>
                                    <div class="text-gray-800 text-sm">${comp.could}</div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染 Must vs Have to 对比
     */
    renderMustVsHaveToSection(mustVsHaveTo, color) {
        if (!mustVsHaveTo) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-balance-scale text-${color}-500 mr-2"></i>${mustVsHaveTo.title}
                </h3>
                <div class="space-y-3">
                    ${mustVsHaveTo.comparisons.map(comp => `
                        <div class="border border-gray-200 rounded-lg p-4">
                            <div class="font-semibold text-${color}-700 mb-2">${comp.aspect}</div>
                            <div class="grid md:grid-cols-2 gap-3">
                                <div class="bg-red-50 p-3 rounded">
                                    <div class="text-xs text-red-600 font-semibold mb-1">Must</div>
                                    <div class="text-gray-800 text-sm">${comp.must}</div>
                                </div>
                                <div class="bg-orange-50 p-3 rounded">
                                    <div class="text-xs text-orange-600 font-semibold mb-1">Have to</div>
                                    <div class="text-gray-800 text-sm">${comp.haveTo}</div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染 a vs an 部分
     */
    renderAVsAnSection(aVsAn, color) {
        if (!aVsAn) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-info-circle text-${color}-500 mr-2"></i>${aVsAn.title}
                </h3>
                <div class="space-y-2">
                    ${aVsAn.examples.map(ex => `
                        <div class="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                            <span class="font-mono text-${color}-700 font-bold">${ex.word}</span>
                            <span class="text-gray-600 text-sm">${ex.reason}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染固定短语部分
     */
    renderFixedPhrasesSection(fixedPhrases, color) {
        if (!fixedPhrases) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-bookmark text-${color}-500 mr-2"></i>${fixedPhrases.title}
                </h3>
                <div class="grid md:grid-cols-2 gap-6">
                    ${fixedPhrases.withThe ? `
                        <div>
                            <h4 class="font-semibold text-gray-700 mb-3">带 the 的短语</h4>
                            <div class="space-y-2">
                                ${fixedPhrases.withThe.map(phrase => `
                                    <div class="bg-blue-50 text-blue-700 px-3 py-2 rounded text-sm">
                                        ${phrase}
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                    ${fixedPhrases.withoutArticle ? `
                        <div>
                            <h4 class="font-semibold text-gray-700 mb-3">不用冠词的短语</h4>
                            <div class="space-y-2">
                                ${fixedPhrases.withoutArticle.map(phrase => `
                                    <div class="bg-green-50 text-green-700 px-3 py-2 rounded text-sm">
                                        ${phrase}
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染 in/on/at 记忆口诀
     */
    renderInOnAtSection(inOnAt, color) {
        if (!inOnAt) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-brain text-${color}-500 mr-2"></i>${inOnAt.title}
                </h3>
                <div class="bg-gradient-to-r from-${color}-50 to-${color}-100 rounded-lg p-4">
                    ${inOnAt.memory.map(line => `
                        <p class="text-${color}-800 font-medium text-lg mb-1">${line}</p>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染特殊用法
     */
    renderSpecialCasesSection(specialCases, color) {
        if (!specialCases) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-star text-${color}-500 mr-2"></i>${specialCases.title}
                </h3>
                <div class="space-y-2">
                    ${specialCases.cases.map(c => `
                        <div class="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                            <span class="font-mono text-${color}-700 font-bold">${c.phrase}</span>
                            <span class="text-gray-600 text-sm">${c.note}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染结构图解
     */
    renderStructureSection(structure, color) {
        if (!structure) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-sitemap text-${color}-500 mr-2"></i>${structure.title}
                </h3>
                <div class="bg-${color}-50 border-2 border-${color}-300 rounded-lg p-4 mb-4">
                    <div class="text-${color}-800 font-bold text-xl text-center">
                        ${structure.pattern}
                    </div>
                </div>
                <div class="space-y-2">
                    ${structure.examples.map(ex => `
                        <div class="bg-gray-50 p-3 rounded text-gray-800">${ex}</div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染变体形式
     */
    renderVariationsSection(variations, color) {
        if (!variations) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-adjust text-${color}-500 mr-2"></i>${variations.title}
                </h3>
                <div class="space-y-3">
                    ${variations.cases.map(c => `
                        <div class="border border-gray-200 rounded-lg p-4">
                            <div class="flex items-center justify-between mb-2">
                                <span class="font-bold text-${color}-700">${c.modal}</span>
                                <span class="text-gray-600 text-sm">${c.usage}</span>
                            </div>
                            <div class="bg-gray-50 p-2 rounded text-gray-800 text-sm">
                                ${c.example}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染主动变被动
     */
    renderActiveToPassiveSection(activeToPassive, color) {
        if (!activeToPassive) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-exchange-alt text-${color}-500 mr-2"></i>${activeToPassive.title}
                </h3>
                <div class="space-y-4">
                    <div class="bg-${color}-50 rounded-lg p-4">
                        <ol class="list-decimal list-inside space-y-1 text-gray-800">
                            ${activeToPassive.steps.map(step => `
                                <li class="font-medium">${step}</li>
                            `).join('')}
                        </ol>
                    </div>
                    <div class="border-2 border-${color}-300 rounded-lg p-4">
                        <div class="mb-2">
                            <span class="text-xs text-gray-500 uppercase">主动语态</span>
                            <div class="text-gray-800 font-medium">${activeToPassive.example.active}</div>
                        </div>
                        <div class="flex justify-center my-2">
                            <i class="fas fa-arrow-down text-${color}-500"></i>
                        </div>
                        <div>
                            <span class="text-xs text-gray-500 uppercase">被动语态</span>
                            <div class="text-${color}-700 font-medium">${activeToPassive.example.passive}</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染时态对照表
     */
    renderTensesTableSection(tenses, color) {
        if (!tenses) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-table text-${color}-500 mr-2"></i>${tenses.title}
                </h3>
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead>
                            <tr class="bg-${color}-100">
                                <th class="p-3 text-left text-${color}-800 font-semibold">时态</th>
                                <th class="p-3 text-left text-${color}-800 font-semibold">主动语态</th>
                                <th class="p-3 text-left text-${color}-800 font-semibold">被动语态</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${tenses.list.map((t, i) => `
                                <tr class="${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}">
                                    <td class="p-3 font-medium text-gray-700">${t.tense}</td>
                                    <td class="p-3 text-gray-600 text-sm">${t.active}</td>
                                    <td class="p-3 text-${color}-700 text-sm font-medium">${t.passive}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染不规则动词
     */
    renderIrregularVerbsSection(irregularVerbs, color) {
        if (!irregularVerbs) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-list text-${color}-500 mr-2"></i>${irregularVerbs.title}
                </h3>
                <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                    ${irregularVerbs.verbs.map(verb => `
                        <div class="bg-${color}-50 text-${color}-700 px-3 py-2 rounded text-sm font-mono">
                            ${verb}
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染常见错误部分
     */
    renderCommonMistakesSection(commonMistakes, color) {
        if (!commonMistakes || commonMistakes.length === 0) return '';
        
        return `
            <div class="bg-white rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-exclamation-triangle text-red-500 mr-2"></i>常见错误
                </h3>
                <div class="space-y-4">
                    ${commonMistakes.map(mistake => `
                        <div class="border border-red-200 rounded-lg p-4">
                            <div class="flex items-start mb-2">
                                <i class="fas fa-times-circle text-red-500 mr-2 mt-1"></i>
                                <div class="flex-1">
                                    <div class="text-red-700 font-medium line-through">${mistake.wrong}</div>
                                </div>
                            </div>
                            <div class="flex items-start mb-2">
                                <i class="fas fa-check-circle text-green-500 mr-2 mt-1"></i>
                                <div class="flex-1">
                                    <div class="text-green-700 font-medium">${mistake.correct}</div>
                                </div>
                            </div>
                            <div class="ml-6 text-gray-600 text-sm">
                                <i class="fas fa-info-circle mr-1"></i>${mistake.explanation}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    /**
     * 渲染学习提示部分
     */
    renderTipsSection(tips, color) {
        if (!tips || tips.length === 0) return '';
        
        return `
            <div class="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl shadow-sm p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-lightbulb text-yellow-500 mr-2"></i>学习小贴士
                </h3>
                <div class="space-y-2">
                    ${tips.map(tip => `
                        <div class="bg-white rounded-lg p-3 text-gray-700">
                            ${tip}
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    /**
     * 显示锁定提示
     */
    showLockedPrompt() {
        alert('🔒 该语法点需要完整版权限\n\n请联系管理员升级账户以解锁全部内容');
    },
    
    /**
     * 获取分类图标
     */
    getCategoryIcon(category) {
        const iconMap = {
            '时态': 'fa-clock',
            '情态动词': 'fa-magic',
            '被动语态': 'fa-exchange-alt',
            '条件句': 'fa-code-branch',
            '疑问句': 'fa-question-circle',
            '冠词': 'fa-font',
            '比较': 'fa-balance-scale',
            '介词': 'fa-map-marker-alt',
            '代词': 'fa-user',
            '从句': 'fa-link',
            '主谓一致': 'fa-equals'
        };
        return iconMap[category] || 'fa-book';
    },
    
    /**
     * 获取分类颜色
     */
    getCategoryColor(category) {
        const colorMap = {
            '时态': 'blue',
            '情态动词': 'purple',
            '被动语态': 'green',
            '条件句': 'yellow',
            '疑问句': 'red',
            '冠词': 'indigo',
            '比较': 'pink',
            '介词': 'orange',
            '代词': 'teal',
            '从句': 'cyan',
            '主谓一致': 'gray'
        };
        return colorMap[category] || 'blue';
    }
};

// 导出到全局
if (typeof window !== 'undefined') {
    window.StudentGrammarLearning = StudentGrammarLearning;
}
