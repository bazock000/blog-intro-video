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

## 2026-12-10

### ルール追加: 1シーン目はアニメーションなし（みつさんの指示）
- 理由: 1フレーム目がサムネイルになるため、情報を最初から表示するため。
- `docs/RULES_AND_WORKFLOW.md` に追加: ルール（デザイン）への明記、手順2（構成）の Scene 1 指定、手順3（実装）で Scene 1 に spring/interpolate を付けないこと、手順4（静止画確認）に frame=0 のサムネイル確認を追加、既知の注意点にも追記。最終更新日を 2026-12-10 に更新。
- 既存動画にも適用: `src/BlogIntro.tsx` の Scene 1 から spring / フェードを外し、静止表示に変更。frame=0 の静止画で、タイトル・ブログ名・日付・アクセントバーが完全に表示されることを確認。
- 再レンダリング済み: `out/blog-intro.mp4`（30.0秒 / 1920×1080 / H.264 / 1.4MB）。旧版と差し替え。
- スペース「ブログ紹介動画 ドキュメント」の2文書も同内容に更新済み。

### 2本目: AIモデル終了記事の紹介動画 + 手順の更新（VM書き出し検証）
- 対象記事: 「12月に終わるAIモデル一覧：GPT-5とo3は12月11日まで、Sonnet 4.5は終了済み」
  - ブログ: 荒木 TECH note
  - URL: https://arakithechnote.com/blog/ai-models-retiring-december/
  - 素材: アイキャッチは使わず、タイポグラフィ中心（シリーズ配色 ネイビー/オレンジ/シアン）
- 今回の更新点（みつさんの指示）:
  1. **Antigravity に Remotion Best Practices を読み込ませる**: ブリーフ冒頭で `~/.claude/skills/remotion-best-practices/SKILL.md` と remotion-markup の REFERENCE を読むよう指定。agy は約87秒で `src/AiModelsRetiring.tsx` の実装と Root.tsx 登録を完了（型チェック済みと報告）。Scene 1 は完全に静止表示で、ルール遵守を銀次が読み直して確認。
  2. **GitHub Actions レンダリングを廃止し、Muse の VM で書き出す**: 動作確認として今回 VM で実施。静止画1枚 約12秒、本編レンダリング約69秒（30秒・1920×1080・900フレーム）。**結論: この規模なら VM 書き出しで問題なし。今後は VM を標準とする**（RULES_AND_WORKFLOW.md の役割分担・手順3・手順5・注意点を更新済み）。
- 構成（30秒・900フレーム）:
  1. タイトル（静止表示）: 12月に終わるAIモデル一覧
  2. フック: 主要AIモデルが、12月に続々終了
  3. 終了タイムライン: 11/30 Sonnet 4.5 終了済み / 12/11 GPT-5系・o3系 / 12/15 ファインチューニング新規
  4. 注意点3つ: 対応は12月11日まで / 料金は最大4倍 / 結果は変わりうる
  5. 締め: 全文はブログで + 記事URL
- 静止画確認: frame 0（サムネイル: 全情報表示を確認）/ frame 500（タイムライン）/ frame 800（締め）。文字化け・崩れなし。
- 成果物: `out/ai-models-retiring.mp4`（30.0秒 / 1920×1080 / 30fps / H.264 / 1.3MB、ffprobe確認済み）。
- agy 週間枠: 実行前 残り75%。
