<div align="center">

![Resume Matcher](assets/header.webp)

# Resume Matcher

[English](README.md) | [Español](README.es.md) | [简体中文](README.zh-CN.md) | **日本語** | [Português (BR)](README.pt-BR.md)

無料のオープンソース履歴書ビルダー。求人票ごとに履歴書（レジュメ）を最適化します。Claude、ChatGPT、DeepSeek、Kimi、GLM、Gemma などのローカル／リモート LLM に対応した、セルフホスト型の AI ツールです。

![Resume Matcher Demo](assets/Resume_Matcher_Demo_2.gif)

</div>

<br>

<div align="center">

![Stars](https://img.shields.io/github/stars/StrangerLooter/Resume-Matcher?labelColor=F0F0E8&style=for-the-badge&color=1d4ed8)
![Apache 2.0](https://img.shields.io/github/license/StrangerLooter/Resume-Matcher?labelColor=F0F0E8&style=for-the-badge&color=1d4ed8) ![Forks](https://img.shields.io/github/forks/StrangerLooter/Resume-Matcher?labelColor=F0F0E8&style=for-the-badge&color=1d4ed8) ![version](https://img.shields.io/badge/Version-1.4%20Short%20Circuit%20-FFF?labelColor=F0F0E8&style=for-the-badge&color=1d4ed8)

</div>

## はじめに

Resume Matcher は、まず「マスター履歴書」を作り、それを各求人応募向けに調整する形で動作します。インストール手順は：[インストール方法](#how-to-install)

### 仕組み

1. **アップロード**：マスター履歴書（PDF / DOCX）
2. **貼り付け**：応募先の求人票（Job Description）
3. **確認**：AI が生成した改善案と最適化内容
4. **生成**：求人向けのカバーレターとメール文面
5. **調整**：レイアウトやセクションを好みに合わせてカスタマイズ
6. **書き出し**：好みのテンプレートで PDF を出力

### ソフトウェアエンジニアのために

Resume Matcher のインストールにはターミナルが必要なので、使っている人の多くはソフトウェアを書く人です。普段の開発スタイルにそのまま馴染みます：

- **自分のマシンで動く。** FastAPI のバックエンド、Next.js のフロントエンド、SQLite ファイルだけです。リポジトリをクローンするか、Docker コンテナを 1 つ起動します。アカウント登録は不要で、履歴書は自分のデータベースに保存されます。
- **モデルは自分で選ぶ。** OpenAI、Anthropic、Gemini、DeepSeek、OpenRouter、Groq の API キーを使うか、Ollama でローカルモデルを動かせば、履歴書がマシンの外に出ることはありません。
- **Claude Code から操作できる。** [MCP サーバー](SETUP.ja.md#claude-code--claude-desktop-から-resume-matcher-を使うmcp)を使えば、Claude Code、Cursor、Codex が最適化した履歴書を書き、Resume Matcher が保存・チェック・レンダリングを担当します。LLM の API キーは不要です。
- **実際の経歴だけを使う。** 最適化用のプロンプトは、マスター履歴書にないスキル、ツール、会社名、数値の追加を禁止しています。
- **スコアは読めるコード。** ATS スコア（[`services/ats.py`](apps/backend/app/services/ats.py)）と ATS チェック（[`services/ats_parse/`](apps/backend/app/services/ats_parse/)）は LLM を呼び出しません。ATS チェックは pdfminer で PDF を読み取り、応募者追跡システム（ATS）が抽出する内容を表示します。
- **エンジニアらしいテンプレート。** 1 カラム・2 カラムに加えて、Deedy、Modern Deedy、LaTeX 風のレイアウトがあります。うち 7 つのデザインは、Overleaf で編集できる pdfLaTeX プロジェクトとして [resume-matcher-templates](https://github.com/resume-matcher/resume-matcher-templates) でも公開しています。

## 主な機能

![resume_matcher_features](assets/features.webp)

### コア機能

**マスター履歴書（Master Resume）**：既存の履歴書から、再利用できる包括的なマスター履歴書を作成します。

![Dashboard with a master resume and seven tailored resumes](assets/step_2.webp)

### 履歴書ビルダー

![Resume Builder with the template picker and a live preview of a software engineer resume](assets/step_5.webp)

求人票を貼り付けると、その職種に合わせた AI 提案の履歴書を生成します。

できること：

- 提案内容の編集
- セクションの追加/削除
- ドラッグ＆ドロップで順序変更
- 複数テンプレートから選択

### カバーレター＆メール生成

求人票と履歴書に基づき、カスタマイズされたカバーレターとメール文面を生成します。

![Cover letter editor next to its PDF preview](assets/cover_letter.webp)

### ATS スコア・ATS チェック・キーワードハイライト

「JD一致」タブでは、求人票と履歴書を並べて共通のキーワードをハイライトし、100 点満点の **ATS スコア**を表示します。内訳はキーワード一致（40%）、スキルの網羅（20%）、職種名の一致（15%）、セクションの充足（15%）、日付形式の一貫性（10%）です。不足しているキーワードと、マスター履歴書にすでにあるキーワードも一覧にするので、後者は事実を足さずに追加できます。

「ATSチェック」タブは PDF を生成し、応募者追跡システム（ATS）のテキスト抽出と同じように文字を読み戻して、読み取りやすさ、読み順、連絡先、セクション見出しを報告します。どちらも普通のコードで動きます。計算式は

![JD Match tab with the ATS score breakdown and matching keywords highlighted](assets/keyword_highlighter.webp)

### PDF 出力

最適化した履歴書とカバーレターを PDF として出力できます。

### テンプレート

どのテンプレートも、テキストを含む PDF（A4 または US Letter）として書き出すので、応募者追跡システム（ATS）で読み取れます。

| テンプレート名 | プレビュー | 説明 |
|---------------|-----------|------|
| **1カラム** | ![1カラム](assets/pdf-templates/single-column.webp) | 内容密度が高い伝統的な全幅レイアウト。[PDF を見る](assets/pdf-templates/single-column.pdf) |
| **2カラム** | ![2カラム](assets/pdf-templates/two-column.webp) | 経験中心のメイン列とスキル用サイドバー。[PDF を見る](assets/pdf-templates/two-column.pdf) |
| **モダン** | ![モダン](assets/pdf-templates/modern-single-column.webp) | カラフルなアクセントとテーマ色のカスタマイズ。[PDF を見る](assets/pdf-templates/modern-single-column.pdf) |
| **モダン2カラム** | ![モダン2カラム](assets/pdf-templates/modern-two-column.webp) | モダンな2カラムとカラフルなアクセント。[PDF を見る](assets/pdf-templates/modern-two-column.pdf) |
| **LaTeX** | ![LaTeX](assets/pdf-templates/latex.webp) | 罫線付き見出しのクラシックなセリフ体レイアウト。[PDF を見る](assets/pdf-templates/latex.pdf) |
| **クリーン** | ![クリーン](assets/pdf-templates/clean.webp) | 大きく控えめな見出しのミニマルなサンセリフ体レイアウト。[PDF を見る](assets/pdf-templates/clean.pdf) |
| **ビビッド** | ![ビビッド](assets/pdf-templates/vivid.webp) | アクセント見出しと矢印箇条書きのカラフルな2カラムレイアウト。[PDF を見る](assets/pdf-templates/vivid.pdf) |
| **ビビッド1カラム** | ![ビビッド1カラム](assets/pdf-templates/vivid-single.webp) | アクセント見出しと矢印箇条書きのカラフルな1カラムレイアウト。[PDF を見る](assets/pdf-templates/vivid-single.pdf) |
| **Modern Deedy** | ![Modern Deedy](assets/pdf-templates/modern-deedy.webp) | Lato書体の1ページ向け高密度レイアウト。見出しは淡いグレーの大文字。[PDF を見る](assets/pdf-templates/modern-deedy.pdf) |
| **Deedy** | ![Deedy](assets/pdf-templates/deedy.webp) | 細字の名前、狭い左カラム、薄いグレーの見出しを備えた2カラムレイアウト。[PDF を見る](assets/pdf-templates/deedy.pdf) |

### 国際化

- **多言語 UI**：英語・スペイン語・中国語・日本語・ポルトガル語（ブラジル）・フランス語・韓国語に対応
- **多言語コンテンツ**：希望言語で履歴書とカバーレターを生成

### ロードマップ

提案や機能要望があれば、GitHub に Issue を立てるか、GitHub Discussions でご相談ください。

- キーワードの視覚的ハイライト
- 定量的でインパクトのある内容を作る AI Canvas
- 複数求人票の同時最適化

<a id="how-to-install"></a>

## インストール方法

![Installation](assets/how_to_install_resumematcher.webp)

詳細なセットアップ手順は **[SETUP.ja.md](SETUP.ja.md)** を参照してください（[English](SETUP.md) / [Español](SETUP.es.md) / [简体中文](SETUP.zh-CN.md) / [Português (BR)](SETUP.pt-BR.md) も利用できます）。

### 前提条件

| ツール | バージョン | インストール |
|--------|------------|--------------|
| Python | 3.14+ | [python.org](https://python.org) |
| Node.js | 26.13.1（`.nvmrc` で固定） | [nodejs.org](https://nodejs.org) |
| uv | 最新 | [astral.sh/uv](https://docs.astral.sh/uv/getting-started/installation/) |

### クイックスタート

MacOS / WSL / Ubuntu で最も手早い手順：

```bash
# リポジトリをクローン
git clone https://github.com/StrangerLooter/Resume-Matcher.git
cd Resume-Matcher

# バックエンド（ターミナル 1）
cd apps/backend
cp .env.example .env        # AI プロバイダを設定
uv sync                      # 依存関係をインストール
uv run app

# フロントエンド（ターミナル 2）
cd apps/frontend
npm install
npm run dev
```

**<http://localhost:3000>** を開き、Settings で AI プロバイダを設定してください。

### 対応 AI プロバイダ

| プロバイダ | ローカル/クラウド | 備考 |
|------------|-------------------|------|
| **Ollama** | ローカル | 無料。手元のマシンで動作 |
| **OpenAI** | クラウド | GPT-4o、GPT-4o-mini |
| **Anthropic** | クラウド | Claude 3.5 Sonnet |
| **Google Gemini** | クラウド | Gemini 1.5 Flash/Pro |
| **OpenRouter** | クラウド | 複数モデルへアクセス |
| **DeepSeek** | クラウド | DeepSeek Chat |

### Docker デプロイ

```bash
docker pull strangerlooter/resume-matcher:latest

docker run strangerlooter/resume-matcher:latest
```

<!-- 注：Docker ドキュメントは準備中です。現在は docker-compose.yml を参照してください -->

> **Docker で Ollama を使う場合**：Ollama の URL は `localhost` ではなく `http://host.docker.internal:11434` を指定します。

### 技術スタック

| コンポーネント | 技術 |
|----------------|------|
| バックエンド | FastAPI、Python 3.14+、LiteLLM |
| フロントエンド | Next.js 15、React 19、TypeScript |
| データベース | TinyDB（JSON ファイル保存） |
| スタイリング | Tailwind CSS 4、Swiss International Style |
| PDF | Playwright による Headless Chromium |

## 参加・コントリビュート

![how to contribute](assets/how_to_contribute.webp)

どなたでもコントリビュート歓迎です。開発者・デザイナー・ユーザーを問わず、協力してくれる方を募集しています。コントリビューター一覧は以下および GitHub に掲載されています。

ロードマップも参考にしてください。提案や機能要望があれば、GitHub で Issue を作成し、GitHub Discussions でも議論できます。

<a id="contributors"></a>

## コントリビューター

![Contributors](assets/contributors.webp)

<a href="https://github.com/StrangerLooter/Resume-Matcher/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=StrangerLooter/Resume-Matcher" />
</a>

<br/>

<details>
  <summary><kbd>Star の推移</kbd></summary>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://star-history.dera.page/svg?repos=strangerlooter/resume-matcher&theme=dark&type=Date">
    <img width="100%" src="https://star-history.dera.page/svg?repos=strangerlooter/resume-matcher&theme=dark&type=Date">
  </picture>
</details>
