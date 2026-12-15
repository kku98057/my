import { Inquiry } from "./journey";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft } from "lucide-react";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Fluxform 홈">
      <svg viewBox="0 0 41 30" fill="currentColor" aria-hidden="true">
        <path d="M0 29 16.2 1H41l-4.6 8H21L9.5 29zm13.1 0L23 12h11.7l-4.6 8h-3L22 29z" />
      </svg>
      Fluxform
    </Link>
  );
}
export function Contact() {
  return (
    <Inquiry className="contactLink">
      프로젝트 문의 <ArrowUpRight size={19} />
    </Inquiry>
  );
}
export function Back() {
  return (
    <Link href="/work" className="back">
      <ArrowLeft size={17} /> All work
    </Link>
  );
}
