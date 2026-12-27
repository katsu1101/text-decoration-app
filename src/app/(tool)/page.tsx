import ClientPage      from "@/components/ClientPage";
import {createPageMetadata} from "@/lib/pageMetadata";
import Link            from "next/link";

export const metadata = createPageMetadata({
  title: "枠デコ",
  description:
    "デコ文字メーカーは、X（旧Twitter）向けの文字装飾をコピペで作れる無料アプリです。" +
    "枠デコは、文字の周りを飾るモードです。",
  path: "/",
});

export default function Page() {
  return (
    <>
      <section className="px-4 pt-2 max-w-[1100px] mx-auto">
        <h1 className="text-base font-semibold leading-tight">
          デコ文字メーカー（枠デコ）
        </h1>
        <p className="text-sm opacity-80 leading-snug">
          X（旧Twitter）投稿向けのデコ文字・枠デコを作れる無料ツール。
          <Link href="/guide/waku" className="underline ml-1">
            使い方
          </Link>
        </p>
      </section>
      <ClientPage mode="waku"/>
      <section className="px-4 pt-2 max-w-[1100px] mx-auto">
        <p className="text-sm opacity-70">
          ※ このアプリは戸定梨香さん応援用（非公式）に作成しましたが、文字装飾ツールとして誰でも使えます。
        </p>
      </section>
    </>
  );
}
