# さくらのレンタルサーバーへの公開

**2026年12月15日: 本番公開先をCloudflare Pagesへ変更。以下は予備の旧手順です。さくら用ワークフローのpushトリガーは停止しており、初回接続・転送も未完了です。現在の手順は [CLOUDFLARE.md](CLOUDFLARE.md) を参照してください。**

正式URL: https://omote-nashi.info/

## 管理方法

- 編集・履歴: ローカルと既存GitHubリポジトリ `omotenashi-preview/omotenashi-website`。
- 公開: さくらのドメインに割り当てた公開フォルダへ、公開用ファイルだけを転送。
- `.git`、接続情報、下書き、元JPEG、制作スクリプトは公開フォルダへ置かない。
- GitHub Pagesは確認用として継続し、検索除外を強制。
- `main`へのpushで `sakura.yml` が検証・公開用ZIPを作成。初回接続設定後、さくらへ自動転送する。

## 配置先（確認済み）

- ホスト: `www1627.sakura.ne.jp`、ユーザー: `lifeisart`（ユーザー確認済み）。
- 配置先: `/home/lifeisart/www/omote-nashi.info/`（ファイルマネージャーの画像で作成済みと確認）。ドメイン割り当ては初回HTTPS照合で確認する。
- ホスト公開鍵はPCの既存 `known_hosts` から `.github/sakura_known_hosts` に固定。鍵が変われば接続を停止する。
- 秘密鍵はGitに含めない。GitHubにはデプロイ専用の鍵を登録する。

## 初回接続設定

このチャットのコマンド環境ではSSHの名前解決とGitHub設定APIへの接続に制限があるため、以下はユーザーのMacのターミナルで一度実行する。

```sh
bash /Users/shuheifujie/omotenashi-website/scripts/setup_sakura_deploy.sh
```

前提: GitHub CLIでログイン済みで対象リポジトリの設定権限があること、既存の `~/.ssh/id_ed25519` でさくらへ接続できること。失敗時はその時点で停止し、エラーを確認してから再実行する。

スクリプトは公開フォルダ・rsyncの存在を確認し、専用鍵 `~/.ssh/omotenashi_deploy_ed25519` を作成する。公開鍵を既存の `authorized_keys` に追記して接続確認後、秘密鍵をリポジトリSecret `SAKURA_OMOTENASHI_SSH_KEY` へ標準入力で登録。Variable `SAKURA_OMOTENASHI_DEPLOY_ENABLED=true` を設定し、初回ワークフローを実行する。鍵本文は画面に出さない。専用鍵の転送・エージェント転送・TTYは無効にするが、サーバー上では `lifeisart` の権限で実行される。

接続設定前はビルドのみ実行し、デプロイはスキップされる。自動反映が有効になったかはGitHub Actionsの `deploy` ジョブと正式URLの照合結果で判断する。設定ファイルの追加だけでは接続・公開完了ではない。

## 自動更新

`main`へpush → テスト → コミットごとの公開用ZIP生成 → 公開フォルダのバックアップ → rsync転送 → HTTPSで全ファイルのハッシュ照合。

- バックアップ: `/home/lifeisart/omotenashi-deploy-backups/<コミットID>-<実行ID>-<試行回数>/site-before/`。公開フォルダ外に保存する。
- 公開フォルダと配下にシンボリックリンクがある場合は転送しない。自動削除は行わない。
- ファイル更新は一括のアトミック切替ではない。転送・照合の失敗時にはActionsが失敗となるため、状況を確認して再実行またはバックアップから復旧する。
- 成功時のみ `omotenashi-deploy-backups/last-successful.json` に公開したコミットとハッシュを記録する。
- バックアップは自動削除しない。運用時に容量を確認して保存世代数を決める。
- 一時停止はGitHubのVariable `SAKURA_OMOTENASHI_DEPLOY_ENABLED` を `false` にする。再開後、Actionsで手動実行できる。
- 元に戻す場合は変更を `git revert` してpushする。削除が必要なファイルは確認して別途対応する。

## 手動転送を使う場合

1. 日本語 `dist/*.html` と `translations/en.json`、共通CSS・JSを編集。
2. `npm run build`、`npm test`、`npm run check` を実行し、ブラウザで変更箇所を確認。
3. 変更をcommit・pushし、`npm run release:package` を実行。
4. `.releases/<コミットID>/public/` の**中身**を公開フォルダ直下に配置する。ZIPを使う場合も、その中身を配置する。`public/` や `dist/` 自体を一段下に置かない。
5. 既存ファイルがある場合は上書き前に公開フォルダ外へバックアップする。未確認のファイルを削除しない。
6. HTTPSで日英ページ・画像・CSS・JS・言語リンクを確認。`manifest.json` のハッシュと配信ファイルを照合し、公開したコミットIDを記録する。

`manifest.json` はリリースの横に保存され、ZIPには含まれない。過去リリースはローカルに残るため、戻す場合は対応する `public/` の中身を転送する。削除が必要なファイルは差分を確認して別途対応する。

`omotenashi-website.zip` は制作・共有用で、制作スクリプトなどを含む。サーバーには **`omotenashi-server.zip`** を使う。

## 初回アップロード時点の制限

- フォームは受付準備中。送信・保存はまだ行わず、電話を案内する。
- 専用窓口メールとフォーム接続先の確定後、プライバシーポリシーを公開して送受信を検証する。
- `site-config.json` の `indexable` は現在false。公開確認・受付準備の完了後、trueへ変更して再ビルド・公開する。
- 自動デプロイは初回接続設定待ち。専用鍵の作成・登録と実サーバーへの転送は、現時点では未実施。

設定の参照: [さくらのSSH公開鍵認証](https://help.sakura.ad.jp/rs/2804/)、[GitHub ActionsのSecrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets)。
