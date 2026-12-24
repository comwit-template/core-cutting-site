'use client'

/** 안쪽 페이지의 제목. 큰 영어 제목 아래에 우리말 이름을 작게 쓴다. */
export function PageTitle({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="px-(--gutter) pt-[max(40px,5.4vw)] pb-[max(34px,3.8vw)]">
      <h1>
        <span className="type-hero block">{title}</span>
        <span className="type-heading mt-[0.7em] block text-dust">{children}</span>
      </h1>
    </div>
  )
}
