# Cloudflare Pages

## 管理先

- Cloudflareアカウント: 株式会社 Omotenashi（2026年12月15日作成、無料枠）。
- GitHub: `omotenashi-preview/omotenashi-website`。
- 本番ブランチ: `main`。
- 正式ドメイン: `omote-nashi.info`。2026年12月16日19:28 JSTにネームサーバー変更を申請済み。反映・Pages接続待ち。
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

`main`以外は検索除外し、正式ドメインのcanonicalやサイトマップを生成しない。Pagesの本番・ブランチ用サブドメインには `_headers` で `X-Robots-Tag: noindex` を設定する。本番の検索掲載は `site-config.json` の `indexable` に従う。正式公開の承認に基づきtrueに設定済み。実ドメインはDNS反映・Pages接続待ちで、公開確認は未完了。

## 公開までの残り

1. Cloudflareでネームサーバーの反映を確認し、Pagesへ `omote-nashi.info` を接続する。現在のapex Aはさくらを参照しており、Pagesへの接続処理で置き換える。`www` は登録済み・確認待ち。apexへの転送も確認する。
2. HTTPS・日英ページ・画像・フォーム準備中表示を実ドメインで確認する。検索許可の設定はGit経由で反映する。
3. 正式ドメインは検索可能、Pagesの確認URLはレスポンスヘッダーで検索除外されることを確認する。

問い合わせフォームは受付準備中のままWebを先行公開する方針を、2026年12月16日にユーザーが承認。メール確定はサイト公開の条件ではない。専用メール・フォームの送信接続・プライバシーポリシー公開・送受信テストは後続作業。

## 独自ドメインの切り替え（2026年12月16日）

会社用Cloudflareアカウントに追加済みのFreeプランのゾーンを使用。19:28 JSTにお名前.com Naviでネームサーバー変更を送信し、「お手続きが完了しました」を確認した。Cloudflareは反映待ち。PagesはDNS移管完了までapexの登録を受け付けないため、カスタムドメインの登録はまだ未完了。

- 変更前: `ns1.dns.ne.jp` / `ns2.dns.ne.jp`
- 変更申請済み: `dylan.ns.cloudflare.com` / `stevie.ns.cloudflare.com`
- 現在のA: `omote-nashi.info` → `219.94.192.37`（Pages接続時に変更予定）
- CNAME `www` → `omotenashi-website.pages.dev` に変更済み。Pagesにも `www.omote-nashi.info` を登録し、DNS確認を申請済み（反映待ち）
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
