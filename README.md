# デコ文字メーカー

X（旧Twitter）投稿などに使えるデコ文字を作る無料のWebツールです。文字を入力すると装飾候補が並び、カードをタップするだけでコピーできます。

公開サイト: https://katsu1101.github.io/text-decoration-app/

## できること

入力した文字を、次の3つのモードで装飾できます。モードは画面上部のタブで切り替えられます。

| モード | 内容 | パス |
| --- | --- | --- |
| 枠デコ | 花飾りや罫線などの枠で文字を囲む | `/` |
| 英字デコ | 英字・数字を装飾文字に変換する | `/eisu/` |
| もり文字 | 結合文字を重ねて文字を装飾する | `/mori/` |

- 候補カードをタップすると、装飾結果がクリップボードにコピーされます。
- スマートフォンでも使えます。ホーム画面に追加することもできます。
- 使い方ガイドページ（`/guide/`、各モード別は `/guide/waku/`・`/guide/eisu/`・`/guide/mori/`）があります。

## 開発

Next.js（App Router）+ React + TypeScript + Tailwind CSS で作られた静的サイトです。

必要なもの:

- Node.js 20以上（`package.json` の `engines` による）
- pnpm 10.26.2（`package.json` の `packageManager` による）

```bash
# 依存関係のインストール
pnpm install

# 開発サーバーの起動（http://localhost:3000）
pnpm dev

# Lint
pnpm lint

# 本番ビルド（静的書き出し。out/ に出力されます）
pnpm build
```

`pnpm build` では `NEXT_PUBLIC_BASE_PATH=/text-decoration-app` が設定され、GitHub Pages のプロジェクトサイト（`/<リポジトリ名>/` 配下）で配信できる形で `out/` に静的ファイルが書き出されます。開発サーバーではベースパスなしで動作します。

## 公開方法

GitHub Pages で公開しています。

- `master` ブランチへプッシュすると、GitHub Actions のワークフロー（`.github/workflows/deploy.yml`）が自動でビルドし、生成物を `gh-pages` ブランチへデプロイします。
- ワークフローは手動実行（`workflow_dispatch`）もできます。

## ディレクトリ構成

```text
src/
  app/
    (tool)/     ツール本体のページ（枠デコ・英字デコ・もり文字）
    guide/      使い方ガイドのページ
    layout.tsx  全体レイアウトとメタデータ
    sitemap.ts  サイトマップ生成
    robots.ts   robots.txt 生成
  components/   入力欄・候補カード・モード切替などの部品
  modes/        モードごとの設定（waku / eisu / mori）
  lib/          装飾パターンのデータ、サイト情報、メタデータ生成など
public/         アイコン、共有画像、マニフェスト、llms.txt など
```
