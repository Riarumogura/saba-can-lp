# 鯖缶 LP

ゲームサーバー管理アプリ「鯖缶」の紹介ページです。アプリの説明、Windows 版のダウンロード、メールでの案内の受付を1ページにまとめています。

公開ページ: https://saba-can-lp.pages.dev

## 技術構成

| 部分 | 使用技術 |
|---|---|
| ページ | HTML、CSS、JavaScript（フレームワークなし） |
| 登録フォームの API（`functions/api/signup.js`） | Cloudflare Pages Functions、Brevo API |
| アクセス解析 | Google Analytics 4 |
| 配信 | Cloudflare Pages（main への push で自動デプロイ） |

配信の設定手順は [docs/cloudflare-pages-setup.md](docs/cloudflare-pages-setup.md) にあります。

## 関連リポジトリ

- 配布: https://github.com/Riarumogura/saba-can_release
- アプリ本体: 非公開

## 生成AIの利用について

このリポジトリのコードとドキュメントは、生成AI（Claude Code）が作成しました。
開発者は、企画、仕様の判断、動作確認を担当しました。
