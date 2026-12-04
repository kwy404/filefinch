<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/filefinch/54913341b0dae51546e67d4cc69f8b70f5221e53/assets/banner-dark.svg">
    <img src="https://raw.githubusercontent.com/kwy404/filefinch/54913341b0dae51546e67d4cc69f8b70f5221e53/assets/banner.svg" width="820" alt="filefinchのバナー: 小鳥のFinnが2台のデバイスの間でファイルを直接運んでいる">
  </picture>
</p>

<h1 align="center">filefinch</h1>

<p align="center">
  <a href="https://github.com/kwy404/filefinch/actions/workflows/ci.yml"><img src="https://github.com/kwy404/filefinch/actions/workflows/ci.yml/badge.svg" alt="CIの状態"></a>
  <a href="https://github.com/kwy404/filefinch/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-2f6fed" alt="MITライセンス"></a>
</p>

<p align="center">
  <a href="https://kwy404.github.io/filefinch/app/"><strong>アプリを開く</strong></a> &middot;
  <a href="https://kwy404.github.io/filefinch/ja/">ウェブサイト</a> &middot;
  <a href="https://kwy404.github.io/filefinch/ja/guides/">ガイド</a> &middot;
  <a href="https://github.com/kwy404/filefinch/blob/main/SECURITY.md">セキュリティ</a> &middot;
  <a href="https://github.com/kwy404/filefinch/blob/main/README.md">English</a> &middot;
  <a href="https://github.com/kwy404/filefinch/blob/main/i18n/README.pt-BR.md">Português</a> &middot;
  <a href="https://github.com/kwy404/filefinch/blob/main/i18n/README.es.md">Español</a>
</p>

filefinchは、ブラウザで動く無料のオープンソースのP2Pファイル転送アプリです。ケーブルなしで、スマホからPCへ、PCからPCへ、AndroidからiPhoneへと、ファイル、フォルダまるごと、短いテキストを自分のデバイス間でWebRTCにより送れます。通信はエンドツーエンドで暗号化されます。2台のデバイスでアプリを開き、6つの単語かQRコードでペアリングして、ファイルをドロップするだけです。アカウントもアップロードも容量制限も不要で、間に当方のサーバーもありません。

## クイックスタート

1. 1台目のデバイスで[アプリ](https://kwy404.github.io/filefinch/app/)を開いて **Show pairing code** を押します。送りたいファイルをドロップするだけでもかまいません。コードはすぐに表示されます。
2. 2台目のデバイスで、6つの単語を入力するか(各単語の最初の4文字で足ります)、QRコードをスキャンします。
3. これで完了です。2台のデバイスがつながり、ファイルが送られます。ほかに入力や確認は要りません。

一度ペアリングしたデバイスは記憶されます。次回はデバイスの一覧でお互いをタップするだけで、単語なしで接続します。接続が切れても、記憶したデバイスは自動で再接続します。

## 機能

- **6つの単語またはQRコードでペアリング。** コードは1回限りで、10分で期限が切れます。
- **コードがそのまま鍵。** 最初のやり取りは6つの単語から作った鍵で封をされるので、単語を持つデバイスだけが接続できます。画面には参加したデバイスの名前が表示されます。
- **既知のデバイス。** ペアリング済みのデバイスには、新しい単語なしで再接続できます。いつでも削除できます。
- **テキストとリンク。** メモやリンクをデバイス間で送れます。共有クリップボードのように使えます。
- **サイズ無制限、フォルダまるごと。** ファイルは64 KiBのチャンクで直接ディスクへストリーミングされ、フォルダの階層は保たれ、すべてのファイルはSHA-256で検証されます。
- **再開。** 接続が切れても、最後に確認できたチャンクから転送が続きます。
- **フォルダ同期。** 双方向、送信のみ、受信のみに対応し、事前に変更の計画を確認して承認できます。
- **プレビューとローカルライブラリ。** 保存する前に、写真、動画、音声、PDF、テキストを確認できます。
- **任意のパスフレーズ。** ブラウザの暗号化に加えて、AES-GCMの第2の層を重ねられます。
- **インストール可能。** 一度読み込めば、インターネットなしでアプリを開けます。

## 仕組み

2つのブラウザが直接通信するには、まず小さなWebRTCのオファーとアンサーを交換する必要があります。

- **6つの単語(デフォルト)。** 両方のデバイスが単語からトピックと鍵を作り、公開MQTTリレーのいくつかで落ち合い、その鍵で封をしたオファーとアンサーを交換します。リレーに見えるのはランダムな名前と暗号文だけで、接続が確立するとすぐに両デバイスはリレーから離れます。
- **リレーなし(上級者向け)。** リレーをブロックするネットワークでは、各デバイスがハンドシェイクの自分の分をQRコードで表示します。互いに1回ずつスキャンするか、コードをコピーして貼り付けてください。リレーは使われません。
- その後、ファイルはDTLSで暗号化されたWebRTCデータチャネルを通って、デバイスからデバイスへ直接送られます。経路を見つけるために、ブラウザは公開STUNサーバーに自分の公開アドレスを問い合わせます。両方のネットワークが直接の経路をブロックしている場合は、設定で自分のTURNリレーを追加できます。TURNリレーは暗号化されたパケットを中継するだけです。

## 制限

- ファイルの送信中は、両方のデバイスがオンラインで、filefinchを開いておく必要があります。
- 非常に厳しいネットワークでは、直接の経路がブロックされることがあります。その場合はfilefinchが知らせ、TURNの設定を案内します。
- 速度は、2つの接続のうち遅いほうに合わせられます。
- スマホはバックグラウンドのタブを一時停止することがあるため、長い転送では画面をつけたままにしてください。

脅威モデルと問題の報告方法については、[SECURITY.md](https://github.com/kwy404/filefinch/blob/main/SECURITY.md)をご覧ください。

## ガイド

- [スマホからPCへケーブルなしでファイルを送る](https://kwy404.github.io/filefinch/ja/guides/smartphone-to-pc-without-cable/)
- [スマホからパソコンへファイルを送る(英語)](https://kwy404.github.io/filefinch/guides/transfer-files-from-phone-to-pc-without-cable/)
- [フォルダをまるごと送る(英語)](https://kwy404.github.io/filefinch/guides/send-a-whole-folder/)
- [2台のパソコン間でフォルダを同期し続ける(英語)](https://kwy404.github.io/filefinch/guides/sync-folders-between-computers-without-cloud/)
- [filefinchの転送が守るもの(英語)](https://kwy404.github.io/filefinch/guides/is-webrtc-file-sharing-safe/)

日本語のガイドは[日本語](https://kwy404.github.io/filefinch/ja/guides/)にあります。ほかに[English](https://kwy404.github.io/filefinch/guides/)、[Português](https://kwy404.github.io/filefinch/pt/guias/)、[Español](https://kwy404.github.io/filefinch/es/guias/)でも読めます。

## ウェブサイト

[ウェブサイト](https://kwy404.github.io/filefinch/ja/)は、英語、ポルトガル語、スペイン語、日本語に対応し、ライトテーマとダークテーマがあります。`scripts/site/`で生成されるシンプルなHTMLで、[Monsoon](https://github.com/kwy404/monsoon)(スタイル)、[Voodoo.js](https://github.com/kwy404/Voodoo.js)(インタラクティブな部分)、[glyphfox](https://github.com/kwy404/glyphfox)(アイコン)を使い、それぞれ正確なバージョンに固定しています。アプリ本体の表示言語は英語とポルトガル語です。

## ローカルで動かす

filefinchは静的ファイルです。Node 18以降があれば動きます。

```bash
git clone https://github.com/kwy404/filefinch.git
cd filefinch
npm ci
npm run build:app     # src/ を docs/app/lib/ にコピーする
npm run build:site    # ウェブサイトを docs/ に生成する
npm run serve         # docs/ をローカルで配信する
npm test              # ユニットテストとサイトのテスト
npm run check:i18n    # サイトのすべての文言が4言語に存在するか確認する
npm run test:e2e      # 2つのブラウザが実際に接続して転送する
```

WebRTCとService Workerには、`localhost`またはHTTPSが必要です。

| パス | 内容 |
|---|---|
| `src/` | 共有モジュール: ペアリング、QRエンコーダー、暗号、プロトコル、チャンク分割、SHA-256 |
| `docs/app/` | アプリ本体、マニフェスト、Service Worker |
| `docs/` | ウェブサイト、ガイド、サイトマップ、404ページ |
| `scripts/site/` | サイトのビルダー、ガイドの原稿、アート生成ツール |
| `test/` | ユニットテスト、サイトのテスト、ブラウザ接続テスト |

## kwy404のほかのプロジェクト

[Monsoon](https://kwy404.github.io/monsoon/)、[Voodoo.js](https://kwy404.github.io/Voodoo.js/)、[howlden](https://kwy404.github.io/howlden/)、[breakhound](https://kwy404.github.io/breakhound/)、[vueleap](https://kwy404.github.io/vueleap/)、[graphemely](https://kwy404.github.io/graphemely/)、[numberparrot](https://kwy404.github.io/numberparrot/)、[edgegoat](https://kwy404.github.io/edgegoat/)、[cookieowl](https://kwy404.github.io/cookieowl/)、[installkite](https://kwy404.github.io/installkite/)、[a11ymedic](https://kwy404.github.io/a11ymedic/)、[fontsketch](https://kwy404.github.io/fontsketch/)、[kastor](https://kwy404.github.io/kastor/)。

## 作者とライセンス

作者は **Alexandre Kohler** です([GitHub](https://github.com/kwy404)と[LinkedIn](https://www.linkedin.com/in/alexandre-silva-173687256/))。[MITライセンス](https://github.com/kwy404/filefinch/blob/main/LICENSE)で公開しています。
