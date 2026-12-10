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
- dist/assets/urayama-sushi.jpg — 旧素材（現在は未使用）。公式サイトの投稿欄に掲載された鮪の握り。保存元: source-assets/urayama-official_files/ig-DfjZMDfy87O.jpg
  対応する公式投稿: https://www.instagram.com/p/DfjZMDfy87O/

## ユーザー提供写真

- dist/assets/omotenashi-about.jpg — 2026-12-10に指定されたデスクトップの `omotenashi-about.jpg`（2100 × 1181）。事業内容ページに使用。原本をそのまま同梱し、`source-assets/omotenashi-about.jpg` にも保存。

- dist/assets/footer-sushi.jpg — 2026-12-10に指定されたデスクトップの `footer-sushi.jpg`（1440 × 1440）。トップ下部の事業ビジョンに使用。原本をそのまま同梱し、`source-assets/footer-sushi.jpg` にも保存。

- dist/assets/philosophy-chef.jpg — 2026-12-08に指定されたデスクトップの `1.jpg`（1440 × 1440）を使用。横長写真帯の旧素材。現在は3.jpgに差し替え済み。

- dist/assets/vision-chef.jpg — 2026-12-08に指定されたデスクトップの `2.jpg`（1440 × 1440）を使用。採用ページの導入写真に使用。顔を含まない手元の範囲（元画像のy=620以降）にSVG表示領域を限定。元ファイルはそのまま保存。

- dist/assets/philosophy-hands.jpg — ユーザー指定のデスクトップ `3.jpg`（1440 × 1440）。「私たちの想い」下の横長写真帯に使用。SVG表示領域を x=160、y=790、幅1180、高さ440に限定し、顔を表示せず鮨を握る手元を中央へ配置。パララックスを維持。

- dist/assets/kuro-interior.jpg — 2026-12-10に指定されたデスクトップの `naikan-kuro.jpg`（5000 × 2813）。トップのブランド紹介と採用ページの鮨 玄に使用。配信用は長辺1800pxへ縮小。原本は `source-assets/naikan-kuro.jpg` に保存。

## 旧生成画像（現在は未使用）

鮨 玄の内装画像 `dist/assets/kuro-concept.jpg` は生成イメージ。2026-12-10にユーザー提供の内観写真へ差し替え済み。制作方法は `IMAGE-PROMPTS.md` に保持。

## ロゴ用英字フォント

- Cormorant Garamond（Latin、可変ウェイト）を `dist/assets/cormorant-garamond-latin.woff2` に同梱。ロゴはウェイト500・字間0.02em。
- 取得元: https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&display=swap
- SIL Open Font License 1.1: `dist/assets/cormorant-garamond-OFL.txt` に同梱。

## 2026-12-10 配信用画像の最適化

- 掲載写真8点をWebP（品質84）に変換。通常の写真は480〜2100pxの複数幅を用意し、HTMLのsrcset・sizesで選択。
- SVG内の手元写真2点は、既存の表示範囲を保つため1440pxのままWebP化。
- 上記のJPEG出典記録は制作履歴。現行配信ファイルは同名の `.webp` とサイズ別バリエーション。旧JPEGと未使用写真3点は配信対象から除外。
- 変換前のJPEGは `source-assets/optimization-originals/` に保存。`python3 optimize_images.py` で再生成（PillowのWebP対応が必要）。
