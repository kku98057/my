import Navigation from "../navigation";
import End from "../end";
import GuideList from "./list";
export const metadata = {
  title: "Guides — 프로젝트 준비 가이드",
  description:
    "리뉴얼, 브랜드 출시, 3D 제품 소개와 캠페인을 준비하는 실무자를 위한 네 편의 가이드입니다.",
};
export default function Guides() {
  return (
    <main className="inner" id="top">
      <Navigation />
      <section className="wrap">
        <div className="sectionLabel">Project planning</div>
        <h1>
          Guides<span>.</span>
        </h1>
        <p className="lead">
          준비 중인 프로젝트를 골라보세요.
          <br />
          필요한 항목을 선택하면 문의서 초안이 만들어집니다.
        </p>
        <GuideList />
      </section>
      <End />
    </main>
  );
}
