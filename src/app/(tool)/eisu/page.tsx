// src/app/eisu/page.tsx
import ClientPage      from "@/components/ClientPage";
import {createPageMetadata} from "@/lib/pageMetadata";
import Link            from "next/link";

export const metadata = createPageMetadata({
  title: "英字デコ",
  description:
    "英数デコは、アルファベットや数字を文字装飾として変換するモードです。作成した文字はコピペしてX（旧Twitter）などに使えます。",
  path: "/eisu/",
});

export default function EisuPage() {
  return <>
    <section className="px-4 pt-2 max-w-[1100px] mx-auto">
      <h1 className="text-base font-semibold leading-tight">
        英字デコ
      </h1>
      <p className="text-sm opacity-80 leading-snug">
        アルファベットを装飾文字に変換できます。
        <Link href="/guide/eisu" className="underline ml-1">
          使い方
        </Link>
      </p>
    </section>
    <ClientPage mode="eisu"/>

  </>;
}
