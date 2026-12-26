import Link from "next/link";

import { plateButton } from "@/services/app/_components/plate-button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-start justify-center gap-6 bg-wall px-[8vw] text-ink">
      <h1 className="type-title">페이지를 찾을 수 없습니다.</h1>
      <p className="type-body">입력한 주소를 확인해 주세요.</p>
      <Link href="/" className={plateButton()}>
        홈으로 가기
      </Link>
    </main>
  );
}
