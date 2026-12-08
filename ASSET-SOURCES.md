# 実店舗写真の取得元

2026-12-05、ユーザーの明示的な指示に基づき、指定された両公式サイトをChromeで表示・保存して取得。外部画像への直リンクは使わず、サイト内の素材として同梱。

## 鮨 赫

公式ページ: https://sushi-aka.jp/

- dist/assets/aka-craft.jpg — ファーストビュー。職人が握りに煮切りを引く手元。
  元画像: https://storage.googleapis.com/studio-design-asset-files/projects/bXqzQ8n3OD/s-2100x1181_v-frms_webp_1e3f1ed9-d9aa-4743-9295-3f844271f5ea.webp
- dist/assets/aka-interior.jpg — ブランド紹介。白木のカウンター。
  元画像: https://storage.googleapis.com/studio-design-asset-files/projects/bXqzQ8n3OD/s-2100x1181_v-frms_webp_5f155be5-93bb-4b8d-8a5d-4ffbfd5004af.webp

WebP原寸をsource-assetsに保存。配信用にはJPEGへ形式変換。写真内容は加工していません。

## 鮨 うら山

公式ページ: https://www.sushiurayama.jp/ （表示先 https://sushiurayama.jp/）

- dist/assets/urayama-interior.jpg — ブランド紹介。公式トップページのHero Image。保存元: source-assets/urayama-official_files/img-1-8830d58d.jpg
- dist/assets/urayama-sushi.jpg — 旧・事業ビジョン（現在は未使用）。公式サイトの投稿欄に掲載された鮪の握り。保存元: source-assets/urayama-official_files/ig-DfjZMDfy87O.jpg
  対応する公式投稿: https://www.instagram.com/p/DfjZMDfy87O/

## ユーザー提供写真

- dist/assets/philosophy-chef.jpg — 2026-12-08に指定されたデスクトップの `1.jpg`（1440 × 1440）を使用。「私たちの想い」とブランド紹介の間に配置。元ファイルをそのままコピーし、CSSでPCは3:1、スマートフォンは16:9にトリミング表示。

- dist/assets/vision-chef.jpg — 2026-12-08に指定されたデスクトップの `2.jpg`（1440 × 1440）を使用。「Our vision」左側の職人写真。元ファイルをそのままコピー。スマートフォンは正方形で全体を表示。

## 生成画像

実店舗の写真としては使用せず、未開業の鮨 玄の完成イメージにのみ使用。
