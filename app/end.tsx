import { FloatingInquiry, Inquiry } from "./journey";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Brand } from "./common";
export default function End() {
  return (
    <>
      <FloatingInquiry />
      <footer className="block">
        <div className="sectionLabel">프로젝트 문의</div>
        <p className="closingLine">
          기획서가 없어도 괜찮아요. 바꾸고 싶은 한 가지부터 알려주세요.
        </p>
        <Inquiry className="talk">
          Let’s talk <ArrowUpRight strokeWidth={1.4} />
        </Inquiry>
        <div className="footerRow">
          <Brand />
          <span>© Fluxform Studio</span>
          <a href="#top">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </footer>
    </>
  );
}
