# Cloudflare Pages

## 管理先

- Cloudflareアカウント: 株式会社 Omotenashi（2026年12月15日作成、無料枠）。
- GitHub: `omotenashi-preview/omotenashi-website`。
- 本番ブランチ: `main`。
- 正式ドメイン: `omote-nashi.info`。DNS・ネームサーバーの切り替えはまだ行っていない。
- Pagesプロジェクト: GitHubの初回認可・リポジトリ選択を進行中。作成完了後にURLを記録する。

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

1. CloudflareとGitHubの連携を認可し、対象リポジトリを選択する。
2. 上記設定でPagesプロジェクトを作成し、ビルド・初回公開を確認する。
3. Pages URLで日英のページ、画像、フォーム確認画面、言語切り替え、404を検証する。
4. 正式ドメイン接続前にDNS・メール用レコードを確認する。さくらのメールを利用する場合、その設定を引き継ぐ。
5. 問い合わせ送信先と専用メールを確定し、プライバシーポリシー・送受信テストを完了する。
6. 正式公開時に検索を有効化。Pages側のサブドメインの検索除外も確認する。

さくらのデプロイは接続認証未完了のままで、一度も実施していない。Cloudflare移行に伴い `.github/workflows/sakura.yml` のpushトリガーを外した。手動実行定義と旧手順は履歴・予備として残す。通常の更新はPagesのGit連携を使用する。

公式仕様: https://developers.cloudflare.com/pages/configuration/serving-pages/
