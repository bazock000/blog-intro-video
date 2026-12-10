# ブリーフ: ブログ記事紹介動画 #2「12月に終わるAIモデル一覧」

## 最初に読むこと（必須）
- Remotion Best Practices: `/home/hatch/.claude/skills/remotion-best-practices/SKILL.md` を読み、そのルーティングに従って、React Markup の REFERENCE（remotion-markup/REFERENCE.md）も読んでから実装すること。
- プロジェクトのルール: `docs/RULES_AND_WORKFLOW.md`（このリポジトリ内）を読むこと。特に「1シーン目はアニメーションを使わない」ルールは厳守。

## 対象記事
- タイトル: 12月に終わるAIモデル一覧：GPT-5とo3は12月11日まで、Sonnet 4.5は終了済み
- ブログ: 荒木 TECH note
- URL: https://arakithechnote.com/blog/ai-models-retiring-december/
- 情報時点: 2026年12月9日時点の情報に基づく記事

## 成果物
- 新規ファイル `src/AiModelsRetiring.tsx` に Composition 用コンポーネントを作る（既存の `src/BlogIntro.tsx` の作りが参考になる）。
- `src/Root.tsx` に Composition ID `AiModelsRetiring` を追加登録する。既存の TestVideo / BlogIntro は消さない。
- レンダリングはしない（銀次がVMで書き出す）。型エラーが出ない状態で終える。

## 仕様
- 1920×1080 / 30fps / 900フレーム（30秒）
- 配色: ネイビー `#10263d`、オレンジ `#f29a38`、シアン `#8ed7df`（シリーズ共通）
- フォント: "Noto Sans CJK JP", sans-serif
- アイキャッチ画像は使わない。タイポグラフィ中心のデザインにする。
- 文字は大きく少なく。見出し級は大きく、補助テキストも小さくしすぎない。

## 構成（5シーン）
1. Scene 1 (0–150f, 0–5秒)
- 1フレーム目がサムネイルになるため、表示パーツに spring / interpolate / フェード等を一切付けない。1フレーム目から全情報を完全表示する。
- 表示: ラベル「AI MODEL NEWS」、タイトル「12月に終わるAIモデル一覧」、サブ「GPT-5とo3は12月11日まで ／ Sonnet 4.5は終了済み」、ブログ名「荒木 TECH note」
2. Scene 2 (150–330f, 5–11秒) フック
- 大見出し「主要AIモデルが、12月に続々終了」
- 補足「終了はAPI提供の話。道具の裏側のモデルが入れ替わる」
3. Scene 3 (330–540f, 11–18秒) 終了タイムライン（カード3枚を順に表示）
- 「11月30日」Claude Sonnet 4.5「終了済み」
- 「12月11日」GPT-5系・o3系「API提供 終了」
- 「12月15日」ファインチューニング新規ジョブ「終了予定」
4. Scene 4 (540–720f, 18–24秒) 注意点（カード3枚）
- 「対応は12月11日まで」仕組みに組み込んだ人は要確認
- 「料金は最大4倍」gpt-5-mini の代替は入力4倍・出力2.5倍
- 「結果は変わりうる」モデルが替われば、同じ指示でも結果が変わる
5. Scene 5 (720–900f, 24–30秒) 締め
- 大見出し「全文はブログで」
- URL: arakithechnote.com/blog/ai-models-retiring-december/
- ブログ名バッジ「荒木 TECH note」

## 禁止事項
- Scene 1 へのアニメーション（再掲・厳守）
- 記事にない数字・効能の創作
- 上部タイムバー（プログレスバー）の表示
