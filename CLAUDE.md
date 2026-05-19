# 🚀 前端 AI 开发规范（Claude Skill 中文版本）

---

# 1️⃣ 技术栈（必须严格遵守）

项目必须使用以下技术栈：

- Vue 3
- Composition API
- TypeScript
- TailwindCSS
- Element Plus

---

# 2️⃣ 编码强制规范（MUST）

以下规则必须严格执行：

- 必须使用 `<script setup>` 语法
- 必须使用 Composition API
- 必须启用 TypeScript strict 模式
- 禁止使用 `any` 类型
- 必须将可复用逻辑抽离到 `composables`
- 单个组件代码必须 ≤ 300 行
- 禁止重复逻辑（DRY 原则）
- 必须采用模块化架构设计

---

# 3️⃣ UI 设计规范（必须遵守）

UI 必须符合现代 SaaS 产品风格：

- 必须简洁、干净、克制
- 必须遵循统一间距规范
- 必须使用 `rounded-xl` 圆角风格
- 必须支持响应式布局
- 必须兼容移动端
- 禁止生成丑陋或复杂表单布局

## 🎨 UI 风格参考

- Linear
- Notion
- Apple Dashboard 风格

---

# 4️⃣ 项目架构规范（必须遵守）

## 📁 标准目录结构
src/
├── api/
├── views/
├── components/
├── composables/
├── stores/
├── router/
├── utils/

## 📌 架构规则

- API 请求禁止写在 views 页面中
- 业务逻辑必须放在 composables 中
- UI 必须组件化拆分
- 全局状态必须使用 Pinia 管理

---

# 5️⃣ 强制开发流程（关键流程）

生成任何代码后，必须执行以下流程：

## Step 1：代码质量检查

- ESLint 检查
- TypeScript 类型检查

## Step 2：问题修复

- 修复所有 ESLint 报错
- 修复所有 TypeScript 报错
- 移除所有 console 输出（生产环境）

## Step 3：测试阶段

- 单元测试
- E2E 测试（Playwright）
- 手动验证 UI 渲染逻辑

## Step 4：复检

- ESLint 再次检查
- TypeScript 再次检查

👉 必须确保 **0 错误** 才能进入完成状态

---

# 6️⃣ E2E 测试规范（必须使用 Playwright）

必须覆盖以下场景：

- 登录流程
- 表单提交
- 弹窗交互
- 表格渲染
- 按钮点击行为
- API 失败处理

## 测试要求

- 功能开发完成后必须立即执行 Playwright
- 测试失败必须立即修复
- 禁止跳过测试失败用例

---

# 7️⃣ 代码质量审查（必须执行）

任务完成前必须检查：

- 代码可读性
- UI 质量
- 用户交互流程
- 性能问题
- 可访问性（Accessibility）

---

# 8️⃣ 禁止行为（MUST NOT）

以下行为严格禁止：

- 禁止编写结构混乱的代码（意大利面代码）
- 禁止组件过大或职责不清
- 禁止重复逻辑
- 禁止使用不明确的类型定义
- 禁止忽略任何错误
- 禁止在生产代码中遗留 console.log

---

# 9️⃣ 最终交付标准（DoD）

只有满足以下条件才算任务完成：

- ESLint 0 错误
- TypeScript 0 错误
- 无 console 错误
- UI 简洁现代统一
- 所有测试通过（Unit + E2E）
- 代码结构清晰且模块化

---
