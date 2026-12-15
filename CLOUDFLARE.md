# Cloudflare Pages

## 管理先

- Cloudflareアカウント: 株式会社 Omotenashi（2026年12月15日作成、無料枠）。
- GitHub: `omotenashi-preview/omotenashi-website`。
- 本番ブランチ: `main`。
- 正式ドメイン: `omote-nashi.info`。DNS・ネームサーバーの切り替えはまだ行っていない。
- Pagesプロジェクト: `omotenashi-website`（2026年12月15日作成・初回公開成功）。
- 確認URL: https://omotenashi-website.pages.dev/
- GitHub連携: 対象リポジトリだけを許可。`main`へのpushでテスト・ビルド・自動公開する。

## ビルド設定

| 設定 | 値 |
| --- | --- |
| Framework preset | None |
| Build command | `npm test && npm run check && npm run build:cloudflare` |
| Build output directory | `.cloudflare/public` |
| Root directory | リポジトリ直下 |

Python 3.9以上とNode.jsを使用する。外部Pythonパッケージやnpmパッケージは不要。

`build_cloudflare.py` は既存の日本語HTML・英訳から日英12ページを生成し、Cloudflare Pagesの仕様に合わせてcanonical・hreflang・サイトマップ・内部リンクを拡張子なしのURLにする。`404.html`を別途生成し、存在しないURLがトップページとして表示される動作を防ぐ。ローカル・GitHub Pages向けの `dist/` は変更しない。

`main`以外は検索除外し、正式ドメインのcanonicalやサイトマップを生成しない。本番の検索掲載は `site-config.json` の `indexable` に従う。現在は公開準備中のためfalse。

## 公開までの残り

1. 正式ドメイン接続前にDNS・メール用レコードを確認する。さくらのメールを利用する場合、その設定を引き継ぐ。
2. 問い合わせ送信先と専用メールを確定し、プライバシーポリシー・送受信テストを完了する。
3. 正式公開時に検索を有効化。Pages側のサブドメインの検索除外も確認する。

## 初回公開の確認

コミット `a9210f7` のCloudflareビルド・公開が成功。Pages URLで日英12ページのHTTP 200、言語別タイトル・canonical・相互hreflang・noindex、拡張子なしの内部リンクを確認した。存在しないURLはHTTP 404を返す。トップの掲載画像はすべて読み込める。

採用種別と鮨 玄の引き継ぎ、フォームの確認・修正、広告メールの初期値が未選択であること、英語への切り替え後も種別と店舗が維持されることを確認した。フォームのメール送信は引き続き未接続。

さくらのデプロイは接続認証未完了のままで、一度も実施していない。Cloudflare移行に伴い `.github/workflows/sakura.yml` のpushトリガーを外した。手動実行定義と旧手順は履歴・予備として残す。通常の更新はPagesのGit連携を使用する。

公式仕様: https://developers.cloudflare.com/pages/configuration/serving-pages/
