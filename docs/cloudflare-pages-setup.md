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

## 3. Brevo連携(フォームの送信先。約10分)

フォームはLP内蔵のAPI(`/api/signup` = Pages Functions)が受け、Brevoの連絡先リストへ直接登録します。フォームサービス不要・件数上限なし(10万リクエスト/日)。

1. https://www.brevo.com で無料アカウント作成(β告知メールの送信にも使う)
2. **リスト作成**: Contacts → Lists → Create a list → 名前「sabacan-beta」→ 作成後にリストの **ID(数値)** を控える
3. **APIキー発行**: 右上のプロフィール → SMTP & API → **API Keys** タブ → Generate a new API key → 名前「sabacan-lp」→ キーをコピー(一度しか表示されない)
4. (推奨)**属性作成**: Contacts → Settings → Contact attributes で `MACOS_HOPE` / `UTM_SOURCE` / `UTM_MEDIUM` / `UTM_CAMPAIGN` をText型で追加(未作成でも登録自体は成功する設計だが、作ると属性が保存される)
5. **Cloudflareに環境変数を設定**: Pagesプロジェクト → Settings → Environment variables →
   - `BREVO_API_KEY` = 手順3のキー(**Encrypt/Secretにする**)
   - `BREVO_LIST_ID` = 手順2のID(数値)
6. Deployments → 最新デプロイの「Retry deployment」(環境変数を反映)

## 4. 動作確認
- トップページが表示される(「無料ダウンロード」ボタンつきの新デザイン)
- ダウンロードボタンでexeが落ちる
- フォームにテスト用メールを入れて送信 → 「登録ありがとうございます」表示 → Brevoの Contacts でそのメール+リスト所属を確認

## 以後の運用
- このリポジトリのmainへpushするだけで自動デプロイ(無料枠: ビルド500回/月・帯域無制限・Functions 10万リクエスト/日)
- 事前登録済みの30名も同じリストへCSVインポートしておくと、β告知が1リストで送れる(Netlify FormsのCSV → Brevoインポート)
- Netlify側(saba-can.netlify.app)は、クレジット復活後に新URLへのリダイレクトページを1回デプロイして退役させる
