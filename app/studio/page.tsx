import { basePath } from "../paths";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Navigation from "../navigation";
import End from "../end";
export const metadata = {
  title: "Studio — 플럭스폼 소개",
  description:
    "플럭스폼의 작업 철학과 프로젝트 착수부터 최종 인수인계까지의 협업 방식을 소개합니다.",
};
const process = [
  [
    "Discovery",
    "목표를 합의합니다",
    "가장 먼저 찾아올 사람과 그 사람이 끝내야 할 일을 정합니다. 기존 사이트의 불편, 이미 가진 자산, 예산과 일정을 검토하고 이번 작업에 포함할 범위를 정리합니다.",
    "요구사항과 제작 범위",
  ],
  [
    "Prototype",
    "중요한 장면부터 만듭니다",
    "제품 탐색이나 신청처럼 놓칠 수 없는 한 가지 흐름을 고릅니다. 화면의 순서, 글과 이미지, 반응하는 방식을 클릭 가능한 시안으로 확인합니다.",
    "화면 흐름과 프로토타입",
  ],
  [
    "Production",
    "하나의 시스템으로 구현합니다",
    "승인된 방향으로 서체와 색상, 컴포넌트 규칙을 정리합니다. 실제 콘텐츠를 넣어 화면을 만들고 기기 성능과 입력 방식에 맞춰 모션을 조정합니다.",
    "디자인 시스템과 개발 검수본",
  ],
  [
    "Launch",
    "공개하고 인계합니다",
    "배포 전 모바일과 데스크톱의 핵심 경로, 키보드 조작, 오류 안내를 확인합니다. 공개 후에는 콘텐츠 교체 방법과 운영에 필요한 파일을 전달합니다.",
    "검수 기록과 운영 가이드",
  ],
];
export default function Studio() {
  return (
    <main className="inner" id="top">
      <Navigation />
      <section className="wrap">
        <div className="sectionLabel">Independent digital studio</div>
        <h1>
          Fluxform<span>.</span>
        </h1>
        <p className="lead">
          브랜드를 처음 보는 순간부터
          <br />
          사람이 직접 써 보는 순간까지 설계합니다.
        </p>
        <Link className="materialStudy" href="/work/fluxform">
          {[0, 1, 2].map((i) => (
            <Image
              key={i}
              width={560}
              height={560}
              sizes="33vw"
              src={basePath + "/nature-" + i + ".webp"}
              alt=""
            />
          ))}
          <span>
            Fluxform의 3D 제작기 <ArrowUpRight size={20} />
          </span>
        </Link>
        <div className="manifesto">
          <div className="sectionLabel">Our approach</div>
          <div>
            <h2>먼저 만들어 보고, 함께 결정합니다.</h2>
            <p>
              플럭스폼은 웹사이트와 인터랙티브 콘텐츠를 만드는 디지털
              에이전시입니다. 기획과 디자인, 개발이 같은 화면을 보며 각자의
              선택이 사용자에게 어떤 차이를 만드는지 확인합니다.
            </p>
            <p>
              예를 들어 리듬 편집기에서는 소리를 재생하며 버튼 크기를 정합니다.
              건축 전시에서는 실제 사진을 놓고 여백과 글의 길이를 조정합니다.
              제안 단계부터 중요한 장면을 골라 먼저 검토하는 이유입니다.
            </p>
            <Link href="/work" className="outlineLink">
              작업 살펴보기 <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
        <section id="process" className="process">
          <div className="sectionLabel">Process</div>
          <h2>How we work</h2>
          {process.map(([en, title, body, out], i) => (
            <article key={en}>
              <h3>
                <small>0{i + 1}</small>
                {en}
              </h3>
              <div>
                <h4>{title}</h4>
                <p>{body}</p>
                <strong>{out}</strong>
              </div>
            </article>
          ))}
        </section>
        <div className="manifesto">
          <div className="sectionLabel">Working together</div>
          <div>
            <h2>피드백은 화면에서 벌어진 일로 남깁니다.</h2>
            <p>
              “메뉴가 복잡해요”라는 의견을 받으면 어떤 정보를 찾던
              중이었는지부터 묻습니다. ‘휴대폰에서 제품 사진을 보고 매장 위치로
              가려는데 어느 버튼을 눌러야 할지 모르겠다’까지 좁히면 바꿀 화면과
              확인 방법이 분명해집니다.
            </p>
            <p>
              검토할 때는 화면 주소, 사용한 기기, 기대한 동작과 실제 동작을
              한곳에 모읍니다. 출시 전 꼭 바꿀 항목과 운영하면서 다듬을 항목을
              나누고, 수정한 뒤에는 같은 경로를 다시 따라갑니다.
            </p>
          </div>
        </div>
        <section className="process">
          <div className="sectionLabel">Handover</div>
          <h2>공개 전 최종 확인</h2>
          {[
            [
              "콘텐츠",
              "운영 담당자와 마지막으로 대조합니다.",
              "제품명과 가격, 문의처, 연결 주소를 실제 자료와 맞춰봅니다. 직접 수정하는 기능이 포함된 경우 담당자가 이미지 교체부터 게시까지 한 번 진행합니다.",
            ],
            [
              "기능",
              "방문자의 마지막 행동까지 따라갑니다.",
              "문의 양식이라면 접수 완료 표시와 실제 저장 내용을 함께 확인합니다. 파일을 만드는 도구라면 내려받은 파일을 다시 열어 이름과 해상도, 내용을 검토합니다.",
            ],
            [
              "인계",
              "다음 업데이트에 필요한 정보를 남깁니다.",
              "어느 계정에서 도메인과 호스팅을 관리하는지 정리합니다. 계약에 포함된 원본 파일과 사용 조건이 있는 글꼴·이미지를 구분하고, 공개 이후 변경을 맡을 담당자를 정합니다.",
            ],
          ].map(([name, title, body], i) => (
            <article key={name}>
              <h3>
                <small>0{i + 1}</small>
                {name}
              </h3>
              <div>
                <h4>{title}</h4>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </section>
        <Link href="/services" className="outlineLink">
          서비스와 산출물 보기 <ArrowUpRight size={18} />
        </Link>
      </section>
      <End />
    </main>
  );
}
