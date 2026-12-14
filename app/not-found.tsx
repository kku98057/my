import { Brand } from "./common";
import Link from "next/link";
export default function NotFound() {
  return (
    <main className="lost">
      <Brand />
      <h1>
        404<span>.</span>
      </h1>
      <p>페이지를 찾을 수 없습니다.</p>
      <Link href="/">홈으로 돌아가기 ↗</Link>
    </main>
  );
}
