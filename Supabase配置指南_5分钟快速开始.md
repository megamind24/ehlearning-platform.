# 🚀 Supabase 配置指南 - 5分钟快速开始

**目的**: 快速注册并配置 Supabase 项目  
**预计时间**: 5-10分钟  
**难度**: ⭐ 非常简单

---

## 📋 步骤清单

- [ ] 注册 Supabase 账号（2分钟）
- [ ] 创建新项目（2分钟）
- [ ] 获取 API 配置信息（1分钟）
- [ ] 创建数据库表（见下一步）

---

## 第一步：注册 Supabase 账号（2分钟）

### 1. 访问官网

打开浏览器，访问：
```
https://supabase.com
```

### 2. 注册账号

**推荐方式：使用 GitHub 账号登录**

1. 点击右上角 **"Start your project"**
2. 选择 **"Sign in with GitHub"**
3. 授权 Supabase 访问（如果有 GitHub 账号）

**或者使用邮箱注册：**

1. 点击 **"Sign up"**
2. 输入邮箱和密码
3. 验证邮箱

**✅ 完全免费，无需信用卡！**

---

## 第二步：创建新项目（2分钟）

### 1. 点击 "New Project"

登录后，点击页面上的 **"New Project"** 按钮

### 2. 填写项目信息

| 字段 | 填写建议 | 示例 |
|------|---------|------|
| **Organization** | 使用默认（你的账号名） | personal |
| **Name** | 项目名称（英文） | `english-learning-platform` |
| **Database Password** | 自动生成（点击生成按钮） | `xxxxxxxxxxxxx` |
| **Region** | 选择最近的地区 | **Singapore (ap-southeast-1)** ⭐ |
| **Pricing Plan** | 选择 Free | **Free - $0/month** |

**重要：**
- ⭐ **Region 建议选择 Singapore（新加坡）**，这是离中国大陆最近的节点
- ✅ **保存 Database Password**，后面可能需要（但通常用不到）

### 3. 等待项目创建

点击 **"Create new project"** 后，等待约 1-2 分钟

显示 "Setting up project..." 是正常的，请耐心等待

---

## 第三步：获取 API 配置（1分钟）

### 1. 进入项目设置

项目创建完成后，点击左侧菜单的 **齿轮图标（Settings）**

### 2. 进入 API 设置

点击 **Settings** → **API**

### 3. 复制配置信息

你会看到两个重要的配置：

#### **Project URL**
```
https://xxxxxxxxxxxxx.supabase.co
```
**这就是你的 SUPABASE_URL**

#### **Project API keys - anon public**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh4...
```
**这就是你的 SUPABASE_KEY（公开密钥，可以在前端使用）**

### 4. 保存配置信息

**创建一个文本文件保存：**

```
项目名称: english-learning-platform
Project URL: https://xxxxxxxxxxxxx.supabase.co
Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOi...
```

**✅ 这两个值将用于系统配置！**

---

## 第四步：创建数据库表（下一步）

接下来我会为您自动创建数据库表结构，您只需要：

1. 点击左侧菜单的 **"Table Editor"**
2. 点击 **"New table"**
3. 复制粘贴我提供的 SQL 语句

---

## 🎯 配置信息模板

**请保存以下信息（等会儿要用）：**

```javascript
// Supabase 配置信息
const SUPABASE_CONFIG = {
    url: 'https://你的项目ID.supabase.co',
    key: '你的anon-public-key'
};
```

**示例：**
```javascript
const SUPABASE_CONFIG = {
    url: 'https://abcdefghijk.supabase.co',
    key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
};
```

---

## ✅ 检查清单

完成以上步骤后，请确认：

- [ ] ✅ Supabase 账号已注册
- [ ] ✅ 新项目已创建（名称：english-learning-platform）
- [ ] ✅ 已获取 Project URL
- [ ] ✅ 已获取 Anon Key
- [ ] ✅ 已保存配置信息

---

## 📸 截图参考

### 1. 注册页面
```
┌─────────────────────────────────┐
│      Welcome to Supabase        │
├─────────────────────────────────┤
│  [Sign in with GitHub]          │
│                                 │
│  or                             │
│                                 │
│  Email: ___________________     │
│  Password: ________________     │
│                                 │
│  [Sign up]                      │
└─────────────────────────────────┘
```

### 2. 创建项目
```
┌─────────────────────────────────┐
│      Create a new project       │
├─────────────────────────────────┤
│  Name: english-learning-platform│
│  Database Password: [Generate]  │
│  Region: Singapore              │
│  Pricing: Free                  │
│                                 │
│  [Create new project]           │
└─────────────────────────────────┘
```

### 3. API 配置
```
┌─────────────────────────────────┐
│      API Settings               │
├─────────────────────────────────┤
│  Project URL:                   │
│  https://xxxxx.supabase.co      │
│                                 │
│  API Keys:                      │
│  anon public: eyJhbGci...       │
│  service_role: eyJhbGci...      │
│                                 │
└─────────────────────────────────┘
```

---

## ❓ 常见问题

### Q1: 注册需要信用卡吗？
**A: ❌ 不需要！** 完全免费，无需任何支付信息。

### Q2: 免费版有什么限制？
**A:** 免费版提供：
- 500MB PostgreSQL 数据库
- 2GB 文件存储
- 5GB 月度带宽
- **无限 API 请求** ✅

对于教育场景完全够用！

### Q3: 数据会丢失吗？
**A: ❌ 不会！** Supabase 提供自动备份，数据安全可靠。

### Q4: 可以随时升级吗？
**A: ✅ 可以！** 如果以后需要更多资源，可以升级到 Pro 版（$25/月）。

### Q5: 忘记密码怎么办？
**A:** Database Password 通常用不到（只在直接连接数据库时需要）。
如果忘记了，可以在项目设置中重置。

---

## 🎉 恭喜！

如果你已经完成以上步骤，那么 Supabase 项目就创建好了！

---

## 下一步

接下来我将为您：
1. ✅ 创建数据库表结构
2. ✅ 开发云同步代码
3. ✅ 集成到系统中

**请告诉我：**
1. ✅ Supabase 项目是否已创建成功？
2. ✅ 是否已获取到 Project URL 和 Anon Key？

**如果完成了，我立即进入下一步！** 🚀
