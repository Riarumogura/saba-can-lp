# Cloudflare Pages セットアップ手順(初回のみ・約10分)

鯖缶LPをCloudflare Pagesで公開する手順。ビルド不要の静的サイトなので設定は最小限。

## 1. アカウント作成
1. https://dash.cloudflare.com/sign-up でアカウント作成(メールアドレスのみ。クレジットカード不要)
2. 確認メールのリンクをクリックして有効化

## 2. Pagesプロジェクト作成
1. ダッシュボード左メニュー → **Workers & Pages** → **Create** → **Pages** タブ
2. **Connect to Git** を選択 → GitHubを連携(認可画面では **Only select repositories** で `saba-can-lp` だけを許可すればOK)
3. リポジトリ `Riarumogura/saba-can-lp` を選択
4. 設定画面:
   - **Project name**: `saba-can` (→ URLが `saba-can.pages.dev` になる。取られていた場合は `sabacan-lp` 等にして、その名前をClaudeに伝える)
   - **Production branch**: `main`
   - **Framework preset**: `None`
   - **Build command**: 空欄のまま
   - **Build output directory**: `/` (そのまま)
5. **Save and Deploy** → 1〜2分で `https://saba-can.pages.dev` が発行される

## 3. 動作確認
- トップページが表示される(「無料ダウンロード」ボタンつきの新デザイン)
- ダウンロードボタンでexeが落ちる
- フォームにテスト用メールを入れて送信 → 「登録ありがとうございます」表示 → https://formspree.io/forms で受信を確認(Formspree: 7/8に作成済みのアカウント)

## 以後の運用
- このリポジトリのmainへpushするだけで自動デプロイ(無料枠: ビルド500回/月・帯域無制限)
- フォーム送信はFormspree無料枠(月50件)。超えそうならアップグレードか移行を検討
- Netlify側(saba-can.netlify.app)は、クレジット復活後に新URLへのリダイレクトページを1回デプロイして退役させる
