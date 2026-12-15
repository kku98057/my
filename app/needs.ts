// Planning examples used to compare scope, not a commercial rate card.
// Prices are in 만원, time is in weeks.
export const needs = [
  {
    id: "launch",
    title: "처음 웹사이트를 만들어요",
    label: "신규 웹사이트",
    service: "web",
    project: "stillform",
    direction: "첫 방문에 무엇을 보여줄까요?",
    advice:
      "대표 작업을 먼저 보여주고, 더 알아보고 싶은 사람이 바로 사례를 펼쳐 보게 합니다. Stillform의 사진 전시처럼요.",
    brief:
      "처음 방문한 고객에게 우리가 하는 일을 소개하고 문의까지 연결하고 싶습니다.",
    scope: "메인 · 서비스 소개 · 프로젝트 목록 · 문의",
    price: 500,
    weeks: 4,
    options: [
      ["콘텐츠 관리 화면", 200, 2],
      ["제품 상세 화면", 100, 1],
      ["영문 페이지", 150, 1],
    ],
  },
  {
    id: "renew",
    title: "기존 사이트를 고치고 싶어요",
    label: "사이트 리뉴얼",
    service: "web",
    project: "stillform",
    direction: "찾기 어려운 정보부터 꺼내요.",
    advice:
      "자주 찾는 작업은 목록에서 곧바로 열고, 상세 화면을 닫으면 보던 곳으로 돌아오게 합니다. Stillform에서 두 동작을 확인해 보세요.",
    brief:
      "기존 사이트의 메뉴를 정리하고 모바일에서도 원하는 정보를 쉽게 찾게 하고 싶습니다.",
    scope: "기존 화면 진단 · 메뉴 재설계 · 주요 화면 개편",
    price: 600,
    weeks: 5,
    options: [
      ["게시물 이전", 150, 1],
      ["검색·필터", 150, 1],
      ["운영자용 편집 화면", 200, 2],
    ],
  },
  {
    id: "leads",
    title: "방문은 많은데 문의가 적어요",
    label: "문의 동선 개선",
    service: "web",
    project: "nightshift",
    direction: "첫 입력을 가볍게 만들어요.",
    advice:
      "Night Shift는 거리와 목표 시간만으로 결과를 보여줍니다. 상담도 먼저 필요한 서비스와 범위를 고르게 하고, 연락처는 마지막에 받습니다.",
    brief:
      "방문자가 서비스 선택부터 문의 완료까지 어디서 멈추는지 확인하고 신청 과정을 줄이고 싶습니다.",
    scope: "방문 경로 진단 · 랜딩 페이지 · 단계별 문의 양식",
    price: 350,
    weeks: 3,
    options: [
      ["견적 계산기", 200, 2],
      ["고객 관리 도구 연동", 150, 1],
      ["유입 경로별 분석", 100, 1],
    ],
  },
  {
    id: "brand",
    title: "브랜드의 인상을 바꾸고 싶어요",
    label: "브랜드 아이덴티티",
    service: "brand",
    project: "nightshift",
    direction: "어디서 봐도 같은 브랜드로.",
    advice:
      "Night Shift는 새벽을 담은 사진과 형광색, 기울어진 글자로 달리는 인상을 줍니다. 브랜드의 성격을 먼저 정하고 화면마다 쓸 기준을 만듭니다.",
    brief:
      "브랜드의 성격이 로고부터 웹사이트까지 일관되게 느껴지도록 디자인 기준을 만들고 싶습니다.",
    scope: "브랜드 방향 · 워드마크 · 색상과 서체 가이드",
    price: 400,
    weeks: 4,
    options: [
      ["브랜드 소개 페이지", 250, 2],
      ["소셜 콘텐츠 템플릿", 100, 1],
      ["모션 로고", 150, 1],
    ],
  },
  {
    id: "motion",
    title: "제품을 3D로 보여주고 싶어요",
    label: "3D 제품 소개",
    service: "motion",
    project: "fluxform",
    direction: "손으로 돌려 보는 제품 설명.",
    advice:
      "반짝이는 표면과 작은 구조를 직접 탐색하도록 만듭니다. 이 사이트의 나비처럼 스크롤에 맞춰 시선을 옮기고, 필요한 부분은 크게 보여줍니다.",
    brief:
      "제품의 형태와 소재를 직접 돌려 보고 특징을 자세히 확인할 수 있는 3D 웹 경험이 필요합니다.",
    scope: "제공 모델 1종 최적화 · 조명 · 회전과 확대",
    price: 450,
    weeks: 4,
    options: [
      ["3D 모델 신규 제작", 250, 2],
      ["스크롤 장면 연출", 200, 2],
      ["색상 변경 기능", 100, 1],
    ],
  },
  {
    id: "campaign",
    title: "고객이 참여하는 캠페인을 열어요",
    label: "참여형 캠페인",
    service: "experience",
    project: "bloom",
    direction: "참여가 기념품이 되도록.",
    advice:
      "Bloom Press에서는 제목과 색을 골라 나만의 포스터를 만듭니다. 브랜드를 경험한 사람이 결과물을 저장하고 다시 꺼내 볼 수 있는 방식입니다.",
    brief:
      "고객이 직접 콘텐츠를 만들고 결과물을 저장하거나 공유할 수 있는 브랜드 캠페인을 준비하고 있습니다.",
    scope: "참여 시나리오 · 제작 도구 1종 · 결과물 저장",
    price: 550,
    weeks: 5,
    options: [
      ["응모 양식", 100, 1],
      ["참여 작품 갤러리", 150, 1],
      ["사운드 인터랙션", 200, 2],
    ],
  },
] as const;
export type Need = (typeof needs)[number];
export const findNeed = (id?: string | null) => needs.find((n) => n.id === id);
export function estimate(need: Need, extras: number[]) {
  let price: number = need.price,
    weeks: number = need.weeks;
  const items: string[] = [];
  need.options.forEach(([name, amount, time], index) => {
    if (extras.includes(index)) {
      price += amount;
      weeks += time;
      items.push(name);
    }
  });
  return {
    items,
    amount: price.toLocaleString("ko-KR") + "만 원",
    duration: weeks + "주",
  };
}

export const applications: Record<
  string,
  { goal: string; result: string; use: string }
> = {
  stillform: {
    goal: "작품을 충분히 보고, 원하는 사진으로 돌아가기",
    result: "사진 6장을 순서대로 넘기거나 목록에서 고르고 확대할 수 있습니다.",
    use: "건축·인테리어 회사라면 시공 유형을 고른 뒤 현장 사진을 보고, 마음에 드는 현장을 첨부해 견적을 요청하게 할 수 있습니다.",
  },
  phase: {
    goal: "악기를 배운 적이 없어도 한 곡 만들기",
    result: "프리셋에서 리듬을 고쳐 듣고 WAV 파일로 저장할 수 있습니다.",
    use: "음악·패션 브랜드라면 신제품마다 다른 소리를 넣어 고객이 자신만의 리듬을 만들고 캠페인에 응모하도록 연결할 수 있습니다.",
  },
  bloom: {
    goal: "참여자가 직접 디자인을 완성하고 소장하기",
    result: "색과 꽃잎을 편집해 1600 × 2000 PNG 포스터를 내려받을 수 있습니다.",
    use: "팝업 행사라면 현장 QR로 들어와 이름과 색을 고르고, 브랜드 그래픽을 담은 초대장을 만들어 저장하게 할 수 있습니다.",
  },
  nightshift: {
    goal: "모바일에서 입력을 줄이고 필요한 결과 바로 보기",
    result:
      "거리와 목표 시간을 넣으면 구간별 통과 시간이 나오고 CSV로 저장할 수 있습니다.",
    use: "상담이 필요한 서비스라면 조건을 두세 가지 고른 뒤 예상 범위를 먼저 보여주고, 그 결과를 담은 문의서로 이어갈 수 있습니다.",
  },
  fluxform: {
    goal: "사진 한 장으로 전달하기 어려운 입체감 보여주기",
    result: "나비·꽃·해파리를 돌려 보고 확대하거나 움직임을 멈출 수 있습니다.",
    use: "제품을 소개할 때는 각도에 따라 달라지는 소재와 디테일을 보여주고, 선택한 모델을 그대로 견적 요청에 담을 수 있습니다.",
  },
};
