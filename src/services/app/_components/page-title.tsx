'use client'

/** 안쪽 페이지의 제목. 콘크리트 벽에 쓴 글씨다. */
export function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-(--gutter) pt-[max(26px,3vw)] pb-[max(34px,3.6vw)]">
      <h1 className="type-hero">{children}</h1>
    </div>
  )
}
