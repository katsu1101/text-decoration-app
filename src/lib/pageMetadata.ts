// src/lib/pageMetadata.ts
import {siteMeta}      from "@/lib/siteMetadata";
import {toAbsoluteUrl} from "@/lib/url";
import type {Metadata} from "next";

// siteMeta.url は末尾スラッシュ付きの公開先URL。
// 絶対パスで指定するとドメイン直下を指してしまうため、公開先URLを基準に組み立てる。
export const ogImageUrl = toAbsoluteUrl(siteMeta.url, "og-image.png");

type PageMetadataInput = {
  title: string;
  description: string;
  // "/" や "/eisu/" のように、サイト内でのパス（末尾スラッシュ付き）
  path: string;
};

export const createPageMetadata = ({title, description, path}: PageMetadataInput): Metadata => {
  const fullTitle = `${title} | ${siteMeta.name}`;
  // metadataBase（公開先URL）基準で解決されるよう、相対パスで指定する
  const canonical = path === "/" ? "./" : path.replace(/^\//, "");

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: toAbsoluteUrl(siteMeta.url, path),
      siteName: siteMeta.name,
      locale: "ja_JP",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: siteMeta.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@katsu1101",
      creator: "@katsu1101",
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
  };
};
