import Navigation from "../navigation";
import End from "../end";
import Filter from "./filter";
export const metadata = {
  title: "Work — 전체 프로젝트",
  description:
    "브랜드와 웹, 3D 모션과 인터랙티브 콘텐츠를 분야별로 살펴보고 직접 사용해 보세요.",
};
export default function Work() {
  return (
    <main className="inner" id="top">
      <Navigation />
      <section className="wrap">
        <div className="sectionLabel">Project archive</div>
        <h1>
          All Work<span>.</span>
        </h1>
        <p className="lead">
          직접 만든 다섯 가지 작업에서 내 프로젝트의 단서를 찾아보세요.
        </p>
        <Filter />
      </section>
      <End />
    </main>
  );
}
