# Cloudflare Pages

## 管理先

- Cloudflareアカウント: 株式会社 Omotenashi（2026年12月15日作成、無料枠）。
- GitHub: `omotenashi-preview/omotenashi-website`。
- 本番ブランチ: `main`。
- 正式ドメイン: `omote-nashi.info`。2026年12月17日にPagesへの接続・HTTPS公開を確認済み。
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

`main`以外は検索除外し、正式ドメインのcanonicalやサイトマップを生成しない。Pagesの本番・ブランチ用サブドメインには `_headers` で `X-Robots-Tag: noindex` を設定する。本番の検索掲載は `site-config.json` の `indexable` に従う。正式公開の承認に基づきtrueに設定済み。実ドメインで検索許可、確認用URLで検索除外されることを確認済み。

## 正式公開（2026年12月17日）

- https://omote-nashi.info/ で日英12ページのHTTP 200、HTTPS、タイトル・canonical・相互hreflang・検索許可を確認。
- 主要掲載画像6点のHTTP 200と、トップの遅延読み込み画像を含む表示を確認。
- robots.txt・sitemap.xmlはHTTP 200、存在しないURLはHTTP 404。
- 問い合わせページは日英とも受付準備中・送信されない表示を維持。
- Pagesの確認URLは `X-Robots-Tag: noindex` を維持。
- `www` は正式URLへ301転送。パスとクエリ文字列を保持する。HTTPからHTTPSへの転送も確認。

CloudflareのゾーンにSingle Redirect「Omotenashi www to canonical HTTPS」を設定。Request URLは `*://www.omote-nashi.info/*`、Target URLは `https://omote-nashi.info/${2}`、301、Preserve query stringを有効化。これはCloudflare側の設定で、Gitのビルドファイルには含まれない。

問い合わせフォームは受付準備中のままWebを先行公開する方針を、2026年12月16日にユーザーが承認。メール確定はサイト公開の条件ではない。専用メール・フォームの送信接続・プライバシーポリシー公開・送受信テストは後続作業。

## 独自ドメインの切り替え（2026年12月16日）

会社用Cloudflareアカウントに追加済みのFreeプランのゾーンを使用。19:28 JSTにお名前.com Naviでネームサーバー変更を送信し、「お手続きが完了しました」を確認した。翌12月17日に反映を確認し、Pagesへapexを追加、旧さくらAレコードをPages用CNAMEへ置換した。

- 変更前: `ns1.dns.ne.jp` / `ns2.dns.ne.jp`
- 変更申請済み: `dylan.ns.cloudflare.com` / `stevie.ns.cloudflare.com`
- CNAME `omote-nashi.info` → `omotenashi-website.pages.dev`（旧A `219.94.192.37` を置換）
- CNAME `www` → `omotenashi-website.pages.dev` に変更済み。Pagesにも `www.omote-nashi.info` を登録済み。Active・SSL enabledを確認
- CNAME `ftp` / `mail` → `www1627.sakura.ne.jp`、DNS onlyへ変更済み
- MX `omote-nashi.info` → `www1627.sakura.ne.jp`、優先度10へ変更済み
- TXT: SPF `v=spf1 a:www1627.sakura.ne.jp mx ~all`、既存のGoogleサイト確認レコードを維持

Webの切り替えでメール・FTPがPagesへ向かないよう、既存さくらサービスの参照先を分離した。現在 `@omote-nashi.info` メールは未使用とユーザー確認済み。今後Google Workspaceを使う見込みだが、契約・受信先は未確定。Google Workspace確定後、管理画面が指定する所有権確認・MX・SPF・DKIM等を設定し実送受信を確認する。Googleのメール設定はまだ行っていない。

サイト生成のrobots.txtを維持するためBot Preference Syncをオフにし、任意のShare site and page insightsもオフにした。検索・エージェント等のアクセス設定は既定のAllow。正式ドメイン向けのHTMLは検索許可。Pagesの確認用URLはHTTPヘッダーでnoindex、GitHub Pagesは専用ビルドでnoindexを維持する。

## 初回公開の確認

コミット `a9210f7` のCloudflareビルド・公開が成功。Pages URLで日英12ページのHTTP 200、言語別タイトル・canonical・相互hreflang・noindex、拡張子なしの内部リンクを確認した。存在しないURLはHTTP 404を返す。トップの掲載画像はすべて読み込める。

採用種別と鮨 玄の引き継ぎ、フォームの確認・修正、広告メールの初期値が未選択であること、英語への切り替え後も種別と店舗が維持されることを確認した。フォームのメール送信は引き続き未接続。

さくらのデプロイは接続認証未完了のままで、一度も実施していない。Cloudflare移行に伴い `.github/workflows/sakura.yml` のpushトリガーを外した。手動実行定義と旧手順は履歴・予備として残す。通常の更新はPagesのGit連携を使用する。

公式仕様: https://developers.cloudflare.com/pages/configuration/serving-pages/

## 2026年12月16日の公開準備確認

コミット `8098c05` の自動公開が成功（8テスト、構文検証、12ページのビルド）。Pagesの通常URLとデプロイ固有URLの両方でHTTP 200と `X-Robots-Tag: noindex` を確認。取得元の設定画面にもCloudflareネームサーバーが保存されていることを再確認したが、外部DNSはまだ旧さくらNSを返している。
