import { basePath } from "../paths";
import Image from "next/image";
import { Back } from "../common";
import Planner from "./planner";
import "./run.css";
export const metadata = {
  title: "Night Shift — 러닝 페이스 플래너",
  description:
    "목표 거리와 완주 시간을 입력해 킬로미터 페이스와 구간별 누적 기록을 계산하세요.",
};
export default function NightShift() {
  return (
    <main className="run">
      <div className="track">
        <div className="runPhoto">
          <Image
            fill
            src={basePath + "/scene-4.webp"}
            alt="새벽빛 아래에서 달리는 러너들"
            sizes="(max-width:850px) 100vw,50vw"
            loading="eager"
          />
        </div>
        <Back />
        <h1>
          NIGHT
          <br />
          SHIFT
        </h1>
        <span>RUNNING DIVISION　/　PACE LAB</span>
      </div>
      <Planner />
    </main>
  );
}
