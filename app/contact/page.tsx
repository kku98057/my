import { Suspense } from "react";
import { connection } from "next/server";
import { isPages } from "../paths";
import Brief from "./brief";
import "./contact.css";

export const metadata = {
  title: isPages ? "프로젝트 문의서 작성" : "프로젝트 문의",
  description: "필요한 서비스와 프로젝트 일정을 정리하고 문의서를 작성하세요.",
};

export default async function ContactPage() {
  if (!isPages) await connection();
  return (
    <Suspense
      fallback={<main className="inquiry">문의서를 준비하고 있습니다.</main>}
    >
      <Brief />
    </Suspense>
  );
}
