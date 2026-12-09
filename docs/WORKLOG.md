# 作業記録

ブログ記事紹介動画の作業履歴。新しい作業をしたら上に追記するのではなく、下に時系列で足していく。

## 2026-12-09

### 環境構築（remotion-test）
- `~/workspace/remotion-test` に Remotion 環境を構築（Remotion 4.0.549 / React 19）。
- テスト動画（5秒・1920×1080）を作成し、レンダリング成功（約1分）。日本語フォント（Noto Sans CJK JP）文字化けなしを確認。
- 学び: `--browser-executable=/opt/meta-chromium/chrome` は使えない。`npx remotion browser ensure` で専用ブラウザを用意する（AGENTS.md にも記録済み）。

### 1本目: AIブログ記事 #1 の紹介動画
- 対象記事: 「無料のAIだけでブログ記事を作る仕組みを作ってみた」
  - ブログ: 荒木茂今日のニュース（2026-12-02）
  - URL: https://arakisigerunews.hateblo.jp/entry/2026/12/02/204243
  - 素材: 記事のアイキャッチ `eyecatch.png`（1200×630）を流用
- 構成（30秒・900フレーム・1920×1080・30fps）:
  1. タイトル（アイキャッチ背景）
  2. 要点1: プログラミング初心者でも勉強なしで作れた
  3. 要点2: 全12工程（企画/執筆/仕上げ/公開判断の4カード）
  4. 要点3: 上限0円 / 下書きまで自動 / 公開は人間
  5. 締め: アイキャッチ + 記事URL
- 実装: `src/BlogIntro.tsx`（Composition ID: `BlogIntro`）、`src/Root.tsx` に登録。
- 静止画確認: frame 400（12工程シーン）と frame 800（締めシーン）を確認。文字化け・レイアウト崩れなし。
- 成果物: `out/blog-intro.mp4` — レンダリング成功（2026-12-09 10:34 JST）。30.0秒 / 1920×1080 / 30fps / H.264 / 1.5MB を ffprobe で確認済み。

### リポジトリ化
- 動画専用リポジトリとして `~/workspace/blog-intro-video` を新規作成（ローカルGit）。
- `docs/RULES_AND_WORKFLOW.md`（ルール・作業手順）と本ファイル `docs/WORKLOG.md`（作業記録）を作成。
- GitHubリポジトリ作成済み（2026-12-09）: https://github.com/bazock000/blog-intro-video（Public、みつさん決定）
  - APIからの作成は今回も403のため、ブラウザ経由（Googleサインイン）で作成。
  - スペース「ブログ紹介動画 ドキュメント」も作成済み（ルール・作業手順と本作業記録を閲覧・編集可能。編集はスペース側コピーのみで、リポジトリには書き戻されない）。
  - push完了: テキスト10ファイルはコミット 775518f、アイキャッチ画像 public/eyecatch.png はブラウザ経由アップロードでコミット ea115bf（画像はAPI経由で送れないため）。
