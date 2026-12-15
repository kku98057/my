import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "lenis/dist/lenis.css";
import SmoothScroll from "./smooth-scroll";
import "./globals.css";
import "./home.css";
import "./agency.css";
import "./scroll.css";
import "./editorial.css";
import "./journey.css";
import { JourneyProvider } from "./journey";

export const metadata: Metadata = {
  title: {
    default: "Fluxform — Creative Digital Agency",
    template: "%s — Fluxform",
  },
  ...(process.env.SITE_URL && {
    metadataBase: new URL(process.env.SITE_URL),
    openGraph: {
      siteName: "Fluxform",
      locale: "ko_KR",
      images: [
        {
          url: new URL(
            "fluxform.jpg",
            process.env.SITE_URL.replace(/\/?$/, "/"),
          ).href,
          width: 1200,
          height: 630,
          alt: "Fluxform — Digital Alchemy",
        },
      ],
    },
  }),
  description:
    "브랜드 아이덴티티부터 인터랙티브 웹사이트와 3D 모션까지, 플럭스폼의 디지털 프로젝트를 만나보세요.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <JourneyProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </JourneyProvider>
      </body>
    </html>
  );
}
