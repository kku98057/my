# Fluxform

플럭스폼의 디지털 에이전시 홈페이지와 자체 제작 인터랙티브 프로젝트 네 편입니다. 외부 고객 납품 이력이나 성과 수치를 표방하지 않습니다.

## 실행

Next.js 16.5.0, React 19.3.1, TypeScript 6.0.3, webpack, pnpm 12.18.0 구성을 기준으로 제작했습니다. Windows에서 Node.js 24.13.1로 확인했습니다. Node.js 24~26과 pnpm 12.18.0을 사용합니다. 이 환경에서는 Corepack으로 pnpm을 실행합니다.

```powershell
Set-Location "$HOME\Desktop\web2"
pnpm.cmd install --frozen-lockfile
pnpm.cmd dev --port 3012
```

개발 서버는 http://127.0.0.1:3012 에서 열립니다. 이미 이 포트에서 실행 중이면 같은 명령을 다시 실행할 필요가 없습니다.

## GitHub Pages

[테스트 사이트](https://kku98057.github.io/my/)의 소스는 `main`, 정적 배포 파일은 `gh-pages` 브랜치에 있습니다. 이 버전은 19개 페이지를 정적으로 생성하며, 목표 선택부터 사례 탐색, 견적 계산, 3단계 모의 문의까지 테스트할 수 있습니다. 가격과 기간은 테스트용이며 입력한 내용은 서버로 전송하지 않습니다. 완료 후 문의서를 텍스트 파일로 내려받을 수 있습니다. 탭의 세션 저장소에는 최근 방문 단계 이름만 최대 12개 남습니다. 온라인 문의 접수와 SQLite 저장은 아래 서버판에서 사용할 수 있습니다.

```powershell
$env:NEXT_PUBLIC_BASE_PATH="/my"
$env:SITE_URL="https://kku98057.github.io/my/"
pnpm.cmd build
node scripts/pages.mjs
Remove-Item Env:NEXT_PUBLIC_BASE_PATH, Env:SITE_URL
```

재배포할 때는 `out` 안의 파일만 `gh-pages` 루트에 반영합니다. `_next` 파일과 `.nojekyll`을 포함하세요. 서버판으로 전환할 때는 위 두 환경 변수를 해제한 상태로 다시 빌드합니다.

## 서버 운영

온라인 접수를 위해 Next.js 서버를 실행합니다. 공개 페이지는 19개입니다. 이 중 18개는 빌드할 때 생성합니다. 문의 페이지는 선택한 서비스와 참고 사례를 주소에서 읽어 렌더링하고, 접수 내용은 별도 POST 경로로 저장합니다.

```powershell
pnpm.cmd build
pnpm.cmd start --hostname 127.0.0.1 --port 3000
```

- 운영 도메인이 정해지면 빌드 전에 `SITE_URL`을 프로토콜을 포함한 사이트 원본 주소로 지정합니다. 이 값이 있으면 공유용 이미지 `public/fluxform.jpg`를 메타데이터에 연결합니다.
- 한 대의 Node.js 서버와 쓰기 가능한 영구 디스크를 사용합니다. 운영 시 HTTPS 프록시를 로컬 포트에 연결합니다. 공개 도메인과 실제 사업자의 개인정보 처리 안내 및 회신 절차는 운영자가 확정해야 합니다.
- 서버와 조회 명령은 같은 작업 경로에서 실행하세요. 기본 DB는 `data/inquiries.sqlite`입니다. 배포 시 서버와 조회 명령 양쪽에 동일한 환경 변수 `FLUXFORM_DATA_DIR`로 공개 경로 밖의 영구 디렉터리를 지정할 수 있습니다. Node.js 24.13.1에서는 내장 SQLite에 실험적 기능 경고가 표시됩니다.
- `pnpm.cmd inquiries`로 접수 번호, 시각, 연락처, 서비스와 본문을 확인합니다. 서버가 실제 저장을 마친 뒤에만 접수 번호가 발급됩니다. 공개 조회 API나 자동 메일 발송 기능은 없습니다. 운영자가 회신 이메일로 직접 답변합니다.
- 현재 접수 정책은 10분 동안 동일 이메일 3건, 전체 100건입니다. 접수 후 90일이 지난 내역은 다음 유효한 접수 요청 또는 운영자 조회 때 삭제합니다. 정책 변경 시 `app/api/inquiries/route.ts`, `scripts/inquiries.mjs`, `app/contact/form.tsx`와 테스트를 함께 확인합니다.

## 구성

[국내 16개사와 소이정·토스의 추가 비교](docs/agency-research.md)

| 경로 | 내용 |
| --- | --- |
| `/` | Three.js와 GLSL로 렌더링하는 세 조형물, 포트폴리오, 소개, 서비스, 프로젝트 문의 |
| `/work` | 분야별로 필터링하는 전체 프로젝트 5개 |
| `/work/stillform`, `/work/phase`, `/work/bloom`, `/work/nightshift`, `/work/fluxform` | 작업별 기획 배경과 설계, 실제 화면, 체험 및 관련 문의 |
| `/studio` | 스튜디오 소개와 4단계 제작 절차, 피드백과 인계 기준 |
| `/guides` | 유형별 제작 가이드 목록 |
| `/guides/renewal`, `/guides/identity`, `/guides/motion`, `/guides/campaign` | 프로젝트 준비 방법과 사례, 문의에 포함할 작업 선택 |
| `/services` | 네 서비스별 제작 범위, 산출물, 사례와 자주 묻는 질문 |
| `/stillform` | 사진 6장의 건축 에세이, 인덱스, 확대, 좌우 방향키와 Esc |
| `/phase` | 네 가지 악기와 세 프리셋, 16스텝 리듬 편집 및 한 마디 WAV 내보내기 |
| `/bloom` | 제목, 팔레트, 꽃잎, 회전, 선 개수 편집과 1600×2000 PNG 내보내기 |
| `/nightshift` | 5km, 10km, 하프, 풀코스 페이스와 구간별 누적 시간 CSV |
| `/contact` | 테스트판은 모의 문의, 서버판은 프로젝트 문의와 접수 번호 확인. 선택한 참고 사례, 희망 일정, 예산은 본문에 함께 저장 |

가이드의 체크리스트는 선택한 항목 번호와 가이드 식별자만 문의 화면 주소로 전달합니다. 문의 페이지가 일치하는 항목으로 수정 가능한 초안을 만듭니다. 초안을 만드는 단계에서는 접수하지 않습니다. 서버판에서는 사용자가 수집에 동의하고 문의를 보낸 뒤에만 최종 내용이 저장됩니다.

홈에서 나비·꽃·해파리를 선택하고 가로 드래그로 회전합니다. 재생 중 길게 누르면 각 모델의 움직임이 달라집니다. 확대 버튼으로 작품만 크게 감상하고 회전을 초기화할 수 있습니다. Esc로 기본 화면에 복귀합니다. 화면 밖에서는 애니메이션이 멈춥니다. 모션 감소 설정 시 정지 상태로 시작하며 WebGL을 사용할 수 없으면 같은 장면의 WebP를 표시합니다. 오디오와 포스터 작업은 브라우저에서 처리하며 페이지를 벗어나기 전에 결과를 내려받아야 합니다.

## 검증

```powershell
pnpm.cmd lint
pnpm.cmd typecheck
pnpm.cmd build
pnpm.cmd test
```

Playwright 테스트는 설치된 Chrome과 비어 있는 3219 포트를 사용합니다. 프로덕션 빌드를 로컬에서 실행하며 테스트 데이터는 `qa/test-data`에 격리됩니다. 개발 캡처는 `qa` 폴더에 있습니다.

## 리소스

Three.js 장면과 그 정지 이미지, 리듬 샘플, 포스터 패턴은 이 프로젝트에서 생성했습니다. 글꼴은 Manrope, Space Grotesk, Pretendard의 로컬 패키지를 사용합니다. 사진은 아래 Unsplash 원본을 WebP로 변환하여 프로젝트에 포함했습니다.

- [scene-10.webp](https://images.unsplash.com/photo-1600585154340-be6161a56a0c)
- [scene-0.webp](https://images.unsplash.com/photo-1487958449943-2429e8be8625)
- [scene-3.webp](https://images.unsplash.com/photo-1600607687920-4e2a09cf159d)
- [scene-1.webp](https://images.unsplash.com/photo-1511818966892-d7d671e672a2)
- [scene-2.webp](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0)
- [scene-11.webp](https://images.unsplash.com/photo-1600607687939-ce8a6c25118c)
- [scene-4.webp](https://images.unsplash.com/photo-1552674605-db6ffd4facb5)
