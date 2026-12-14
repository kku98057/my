export const disciplines = [
  {
    id: "web",
    title: "Web Design & Development",
    short: "Web",
    korean: "웹 디자인과 개발",
    goal: "제품과 서비스를 빠르게 이해하고 다음 행동으로 이어지는 사이트가 필요할 때",
    scope:
      "방문자가 가장 먼저 확인하는 질문을 중심으로 메뉴와 페이지 순서를 짭니다. 핵심 화면을 프로토타입으로 검토하고 모바일·데스크톱에서 구현과 사용성 검수를 진행합니다.",
    delivery: [
      "사이트맵과 화면 설계서",
      "반응형 웹사이트",
      "배포 및 운영 가이드",
    ],
    example: "stillform",
  },
  {
    id: "brand",
    title: "Brand Identity",
    short: "Brand",
    korean: "브랜드 전략과 디자인",
    goal: "브랜드의 인상을 여러 화면에서 일관되게 전달해야 할 때",
    scope:
      "브랜드가 만나는 고객과 사용 환경을 먼저 정리합니다. 이름을 보여주는 방식부터 서체, 색상, 이미지 사용 원칙을 세우고 대표 화면에 적용해 비교합니다.",
    delivery: ["브랜드 콘셉트", "워드마크와 컬러 시스템", "매체별 적용 가이드"],
    example: "nightshift",
  },
  {
    id: "motion",
    title: "3D & Motion",
    short: "3D & Motion",
    korean: "3D 그래픽과 모션",
    goal: "제품의 재질과 움직임을 방문자가 직접 살펴보게 하고 싶을 때",
    scope:
      "조명, 표면, 시점을 조합해 원하는 인상을 찾습니다. 마우스와 터치 입력에 맞춰 움직임을 설계하고 그래픽을 실행할 수 없는 환경에서도 이미지와 글이 남도록 제작합니다.",
    delivery: [
      "키 비주얼과 모션 시안",
      "인터랙티브 3D 장면",
      "정지 이미지 및 적용 명세",
    ],
    example: "fluxform",
  },
  {
    id: "experience",
    title: "Interactive Experience",
    short: "Interactive",
    korean: "인터랙티브 콘텐츠",
    goal: "방문자가 직접 만들고 소장할 수 있는 캠페인을 기획할 때",
    scope:
      "참여자가 처음 누르는 버튼부터 결과를 저장하는 순간까지 한 번에 시험해 봅니다. 소리와 그래픽이 반응하는 속도, 되돌리기 쉬운 조작, 파일 저장을 실제 기기와 브라우저에서 확인합니다.",
    delivery: ["참여 시나리오", "인터랙티브 웹 콘텐츠", "결과물 저장 기능"],
    example: "phase",
  },
];

export const projects = [
  {
    slug: "stillform",
    name: "Stillform",
    type: "건축 사진 아카이브",
    roles: "Art Direction · Editorial",
    cover: "scene-10",
    areas: ["web", "brand"],
    color: "#d1c7ac",
    surface: "#393a31",
    headline: "사진 여섯 장으로 걷는 건축 전시",
    brief:
      "건축 사진을 한꺼번에 늘어놓으면 건물의 윤곽은 보이지만 재료와 빛을 들여다볼 시간이 짧아집니다. 한 작품씩 천천히 읽는 흐름과 원하는 장면을 바로 찾는 흐름을 함께 설계했습니다.",
    choice: "한 장을 위한 여백",
    design:
      "가로 화면은 사진과 해설을 나란히 두고, 세로 화면에서는 사진 아래에 글을 놓았습니다. 사진이 바뀌어도 제목과 이동 버튼의 순서는 같습니다. 확대 보기에서는 텍스트를 걷어내고 원본 비율을 유지합니다.",
    action:
      "인덱스에서 한 장을 고르고 사진을 눌러 보세요. 확대 화면에서도 좌우 방향키로 다른 장면을 볼 수 있습니다.",
    button: "전시 관람하기",
    detail: "6 photographs",
  },
  {
    slug: "phase",
    name: "Phase 16",
    type: "웹 리듬 시퀀서",
    roles: "Sound · Interaction",
    cover: "phase-16",
    areas: ["experience"],
    color: "#ff784e",
    surface: "#702711",
    headline: "한 마디를 손끝으로 편집하는 드럼 머신",
    brief:
      "음악 편집기가 낯선 사람도 첫 화면에서 리듬을 바꿔 볼 수 있게 했습니다. 네 가지 악기와 열여섯 칸으로 범위를 정하고, 바로 재생할 수 있는 세 가지 패턴을 마련했습니다.",
    choice: "소리가 지나가는 자리를 표시하다",
    design:
      "주황색은 소리가 나는 칸, 흰 테두리는 지금 재생되는 칸입니다. 좁은 화면에서는 한 악기의 열여섯 칸을 여덟 칸씩 두 줄로 접었습니다. 마지막 박자의 잔향은 첫 박자에 이어 붙여 반복 재생용 파일을 만듭니다.",
    action:
      "Play를 누르고 Kick의 빈칸을 켜 보세요. BPM을 조절한 뒤 한 마디를 44.1kHz, 16비트 모노 WAV 파일로 저장할 수 있습니다.",
    button: "비트 만들기",
    detail: "16 steps · 4 voices",
  },
  {
    slug: "bloom",
    name: "Bloom Press",
    type: "제너러티브 포스터 제작",
    roles: "Creative Coding · Tool",
    cover: "bloom",
    areas: ["experience", "brand"],
    color: "#ffb1ce",
    surface: "#71213a",
    headline: "선의 밀도로 피어나는 나만의 포스터",
    brief:
      "드로잉 도구를 배울 필요 없이 꽃을 그리는 방법을 고민했습니다. 수학 곡선을 만드는 복잡한 값들을 꽃잎 수, 회전, 선 개수처럼 눈으로 구분할 수 있는 조작으로 바꿨습니다.",
    choice: "인쇄물처럼 보이는 디지털 캔버스",
    design:
      "꽃잎 수는 윤곽을, 선의 반복은 겹치는 부분의 농도를 결정합니다. 종이색과 잉크색을 네 쌍으로 조합하고 제목이 길어져도 인쇄 영역을 넘지 않게 구성했습니다. 미리보기와 저장에 같은 캔버스를 사용합니다.",
    action:
      "제목을 적고 꽃잎과 선 개수를 바꿔 보세요. 화면 크기에 상관없이 1600 × 2000 픽셀 PNG로 내려받을 수 있습니다.",
    button: "포스터 제작하기",
    detail: "1600 × 2000 px",
  },
  {
    slug: "nightshift",
    name: "Night Shift",
    type: "러닝 페이스 플래너",
    roles: "Branding · Web App",
    cover: "scene-4",
    areas: ["brand", "web"],
    color: "#d6ff37",
    surface: "#073050",
    headline: "목표 완주 시간을 1km씩 나누는 러닝 플래너",
    brief:
      "경기를 준비할 때 필요한 두 가지 숫자는 1km당 페이스와 각 구간의 통과 시간입니다. 거리와 목표 시간만으로 둘을 동시에 확인할 수 있도록 입력을 줄였습니다.",
    choice: "속도는 글자로, 기록은 숫자로",
    design:
      "기울어진 워드마크와 새벽빛 사진으로 출발 직전의 긴장을 담았습니다. 계산 영역에서는 반대로 수직으로 선 숫자를 크게 사용합니다. 누적 시간은 반올림 전 페이스로 계산해 마지막 부분 구간까지 목표 시간과 일치합니다.",
    action:
      "5km부터 풀코스까지 거리를 고르고 시·분·초를 입력해 보세요. 구간별 통과 시각을 CSV로 저장해 훈련 기록에 붙일 수 있습니다.",
    button: "페이스 계산하기",
    detail: "5 – 42.195 km",
  },
  {
    slug: "fluxform",
    name: "Fluxform",
    type: "스튜디오 3D 아이덴티티",
    roles: "WebGL · Motion",
    cover: "nature-0",
    areas: ["motion", "web"],
    color: "#b29aff",
    surface: "#241b44",
    headline: "빛과 손의 움직임으로 달라지는 세 가지 형태",
    brief:
      "플럭스폼이 만드는 인터랙션을 첫 화면에서 직접 보여주고 싶었습니다. 나비의 날갯짓, 꽃잎이 접히는 순서, 해파리의 유영을 각각 다른 구조와 움직임으로 옮겼습니다.",
    choice: "드래그에 따라 빛이 흐르는 표면",
    design:
      "나비는 앞뒤 날개를 따로 움직이고, 꽃은 다섯 겹의 꽃잎을 차례로 접습니다. 해파리는 갓이 수축한 뒤 촉수가 휘어집니다. Three.js로 만든 각 표면에 GLSL로 날개 비늘, 꽃잎 결, 반투명한 빛을 표현했습니다. 조형물이 화면에서 사라지면 렌더링을 멈추고 모션 감소 설정과 WebGL 미지원 환경에서는 정지된 모습으로 시작합니다.",
    action:
      "첫 화면에서 조형물을 가로로 드래그하거나 하단의 화살표로 다른 형태를 고르세요. 조형물을 누르고 있으면 움직임이 커집니다. WebGL을 사용할 수 없는 기기에서는 세 장의 정지 이미지로 볼 수 있습니다.",
    button: "3D 작품 보기",
    detail: "Three.js · GLSL",
  },
];
export type Project = (typeof projects)[number];
export function inquiryLink(area: string, project?: string) {
  const q = new URLSearchParams({ service: area });
  if (project) q.set("project", project);
  return "/contact?" + q;
}
