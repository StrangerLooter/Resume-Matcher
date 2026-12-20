<div align="center">

![Resume Matcher](assets/header.webp)

# Resume Matcher

[English](README.md) | [Español](README.es.md) | **简体中文** | [日本語](README.ja.md) | [Português (BR)](README.pt-BR.md)

免费开源简历生成器：根据每一份职位描述（JD）定制你的简历。自托管的 AI 工具，支持 Claude、ChatGPT、DeepSeek、Kimi、GLM、Gemma 等本地或云端 LLM。

![Resume Matcher Demo](assets/Resume_Matcher_Demo_2.gif)

</div>

<br>

<div align="center">

![Stars](https://img.shields.io/github/stars/StrangerLooter/Resume-Matcher?labelColor=F0F0E8&style=for-the-badge&color=1d4ed8)
![Apache 2.0](https://img.shields.io/github/license/StrangerLooter/Resume-Matcher?labelColor=F0F0E8&style=for-the-badge&color=1d4ed8) ![Forks](https://img.shields.io/github/forks/StrangerLooter/Resume-Matcher?labelColor=F0F0E8&style=for-the-badge&color=1d4ed8) ![version](https://img.shields.io/badge/Version-1.4%20Short%20Circuit%20-FFF?labelColor=F0F0E8&style=for-the-badge&color=1d4ed8)

</div>

## 快速开始

Resume Matcher 的工作方式是先建立一份“主简历”，然后针对每个职位描述进行定制。安装说明见：[如何安装](#how-to-install)

### 工作流程

1. **上传**你的主简历（PDF 或 DOCX）
2. **粘贴**你要投递的职位描述（JD）
3. **审阅**AI 生成的改进建议与定制内容
4. **生成**该岗位的求职信与邮件模板
5. **自定义**版式与章节，匹配你的风格
6. **导出**为你选定模板的专业 PDF

### 为软件工程师打造

安装 Resume Matcher 需要用到终端，所以大多数使用者本身就是写代码的人。它贴合你已有的工作方式：

- **在你自己的电脑上运行。** FastAPI 后端、Next.js 前端和一个 SQLite 文件。克隆仓库，或启动一个 Docker 容器即可。无需注册账号，简历只保存在你自己的数据库里。
- **模型由你选择。** 使用 OpenAI、Anthropic、Gemini、DeepSeek、OpenRouter 或 Groq 的 API Key，或通过 Ollama 运行本地模型，让简历始终不离开你的电脑。
- **可以由 Claude Code 驱动。** 通过 [MCP 服务器](SETUP.zh-CN.md#在-claude-code-或-claude-desktop-中使用-resume-matchermcp)，Claude Code、Cursor 或 Codex 负责撰写定制简历，Resume Matcher 负责保存、检查和渲染，无需 LLM API Key。
- **只基于你的真实经历。** 定制提示词禁止添加主简历中没有的技能、工具、公司或量化数据。
- **评分逻辑是可读的代码。** ATS 评分（[`services/ats.py`](apps/backend/app/services/ats.py)）和 ATS 检查（[`services/ats_parse/`](apps/backend/app/services/ats_parse/)）都不调用 LLM。ATS 检查用 pdfminer 读取你的 PDF，展示招聘系统（ATS）能提取到的内容。
- **模板就是工程师常用的样式。** 除了单栏和双栏模板，还有 Deedy、Modern Deedy 和 LaTeX 风格版式。其中七套设计另有可编辑的 pdfLaTeX 项目，可直接导入 Overleaf：[resume-matcher-templates](https://github.com/resume-matcher/resume-matcher-templates)。

## 主要功能

![resume_matcher_features](assets/features.webp)

### 核心能力

**主简历（Master Resume）**：基于你现有简历创建一份完整的主简历，后续每次投递都从这份主简历中抽取与定制。

![Dashboard with a master resume and seven tailored resumes](assets/step_2.webp)

### 简历生成器

![Resume Builder with the template picker and a live preview of a software engineer resume](assets/step_5.webp)

粘贴职位描述后，获得针对该岗位定制的 AI 简历建议。

你可以：

- 修改建议内容
- 添加/移除章节
- 通过拖拽调整章节顺序
- 从多种简历模板中选择

### 求职信与邮件生成器

基于职位描述与你的简历，生成定制化的求职信与邮件模板。

![Cover letter editor next to its PDF preview](assets/cover_letter.webp)

### ATS 评分、ATS 检查与关键词高亮

「JD 匹配」标签页把职位描述和你的简历并排显示，高亮共同的关键词，并给出满分 100 的 **ATS 评分**：关键词匹配（40%）、技能覆盖（20%）、职位名称匹配（15%）、板块完整度（15%）和日期格式一致性（10%）。它会列出缺失的关键词，以及主简历里已有的关键词，这些可以直接加回来，不会编造内容。

**ATS 检查**标签页会生成你的 PDF，像招聘系统（ATS）的文本提取器那样把文字读回来，报告可读性、阅读顺序、联系方式和板块标题。两者都由普通代码计算。

![JD Match tab with the ATS score breakdown and matching keywords highlighted](assets/keyword_highlighter.webp)

### PDF 导出

将定制后的简历与求职信导出为 PDF。

### 模板

所有模板导出的都是带文本层的 PDF（A4 或 US Letter），招聘系统（ATS）可以正常解析。

| 模板名称 | 预览 | 说明 |
|---------|------|------|
| **单栏** | ![单栏](assets/pdf-templates/single-column.webp) | 传统全宽布局，内容密度最高。[查看 PDF](assets/pdf-templates/single-column.pdf) |
| **双栏** | ![双栏](assets/pdf-templates/two-column.webp) | 以经历为主的主栏布局，侧栏展示技能。[查看 PDF](assets/pdf-templates/two-column.pdf) |
| **现代** | ![现代](assets/pdf-templates/modern-single-column.webp) | 彩色点缀，支持自定义主题色。[查看 PDF](assets/pdf-templates/modern-single-column.pdf) |
| **现代双栏** | ![现代双栏](assets/pdf-templates/modern-two-column.webp) | 现代双栏布局，带彩色点缀与主题色。[查看 PDF](assets/pdf-templates/modern-two-column.pdf) |
| **LaTeX** | ![LaTeX](assets/pdf-templates/latex.webp) | 经典衬线学术版式，带分隔线的栏目标题。[查看 PDF](assets/pdf-templates/latex.pdf) |
| **简洁** | ![简洁](assets/pdf-templates/clean.webp) | 极简无衬线版式，栏目标题大而低调。[查看 PDF](assets/pdf-templates/clean.pdf) |
| **鲜明** | ![鲜明](assets/pdf-templates/vivid.webp) | 彩色双栏布局，强调色标题与箭头项目符号。[查看 PDF](assets/pdf-templates/vivid.pdf) |
| **鲜明单栏** | ![鲜明单栏](assets/pdf-templates/vivid-single.webp) | 彩色单栏布局，强调色标题与箭头项目符号。[查看 PDF](assets/pdf-templates/vivid-single.pdf) |
| **Modern Deedy** | ![Modern Deedy](assets/pdf-templates/modern-deedy.webp) | Lato 字体的单页紧凑版式，栏目标题为浅灰色大写。[查看 PDF](assets/pdf-templates/modern-deedy.pdf) |
| **Deedy** | ![Deedy](assets/pdf-templates/deedy.webp) | 双栏布局，细体姓名、窄左栏与浅灰色标题。[查看 PDF](assets/pdf-templates/deedy.pdf) |

### 国际化

- **多语言 UI**：界面支持英语、西班牙语、中文、日语、巴西葡萄牙语、法语与韩语
- **多语言内容**：可按你偏好的语言生成简历与求职信

### 路线图

如果你有建议或功能需求，欢迎在 GitHub 提 Issue。

- 可视化关键词高亮
- 用于打造量化、可落地简历内容的 AI 画布（AI Canvas）
- 多职位描述联合优化

<a id="how-to-install"></a>

## 如何安装

![Installation](assets/how_to_install_resumematcher.webp)

更详细的安装与配置说明请查看 **[安装文档](SETUP.zh-CN.md)**（也提供 [English](SETUP.md) / [Español](SETUP.es.md) / [日本語](SETUP.ja.md) / [Português (BR)](SETUP.pt-BR.md)）。

### 前置条件

| 工具 | 版本 | 安装 |
|------|------|------|
| Python | 3.14+ | [python.org](https://python.org) |
| Node.js | 26.13.1（在 `.nvmrc` 中固定） | [nodejs.org](https://nodejs.org) |
| uv | 最新版 | [astral.sh/uv](https://docs.astral.sh/uv/getting-started/installation/) |

### 快速开始

适用于 MacOS、WSL 与 Ubuntu 的最快方式：

```bash
# 克隆仓库
git clone https://github.com/StrangerLooter/Resume-Matcher.git
cd Resume-Matcher

# 后端（终端 1）
cd apps/backend
cp .env.example .env        # 配置你的 AI 提供商
uv sync                      # 安装依赖
uv run app

# 前端（终端 2）
cd apps/frontend
npm install
npm run dev
```

打开 **<http://localhost:3000>**，并在 Settings 中配置你的 AI 提供商。

### 支持的 AI 提供商

| 提供商 | 本地/云 | 说明 |
|--------|---------|------|
| **Ollama** | 本地 | 免费，在你的机器上运行 |
| **OpenAI** | 云 | GPT-4o、GPT-4o-mini |
| **Anthropic** | 云 | Claude 3.5 Sonnet |
| **Google Gemini** | 云 | Gemini 1.5 Flash/Pro |
| **OpenRouter** | 云 | 访问多种模型 |
| **DeepSeek** | 云 | DeepSeek Chat |

### Docker 部署

```bash
docker pull strangerlooter/resume-matcher:latest

docker run strangerlooter/resume-matcher:latest
```

<!-- 注意：Docker 文档正在编写中。目前请参考 docker-compose.yml -->

> **在 Docker 中使用 Ollama？** 将 Ollama URL 配置为 `http://host.docker.internal:11434`（而不是 `localhost`）。

### 技术栈

| 组件 | 技术 |
|------|------|
| 后端 | FastAPI、Python 3.14+、LiteLLM |
| 前端 | Next.js 15、React 19、TypeScript |
| 数据库 | TinyDB（JSON 文件存储） |
| 样式 | Tailwind CSS 4、Swiss International Style |
| PDF | Playwright 驱动的无头 Chromium |

## 参与贡献

![how to contribute](assets/how_to_contribute.webp)

我们欢迎所有人的贡献！无论你是开发者、设计师，还是希望帮忙的用户。所有贡献者都会展示在下方和 GitHub 上。

如果你希望参与未来规划的功能，可以先看看路线图。若你有建议或功能需求，欢迎在 GitHub 提 Issue。

<a id="contributors"></a>

## 贡献者

![Contributors](assets/contributors.webp)

<a href="https://github.com/StrangerLooter/Resume-Matcher/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=StrangerLooter/Resume-Matcher" />
</a>

<br/>

<details>
  <summary><kbd>Star 历史</kbd></summary>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://star-history.dera.page/svg?repos=strangerlooter/resume-matcher&theme=dark&type=Date">
    <img width="100%" src="https://star-history.dera.page/svg?repos=strangerlooter/resume-matcher&theme=dark&type=Date">
  </picture>
</details>
