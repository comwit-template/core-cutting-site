/** 벽에 난 구멍과 빠져나온 원통. 글자색과 안전 주황 두 색이다. 탭 아이콘과 공유 이미지도 이 모양을 쓴다. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M0 0h40v40H0Zm20 6.500a13.500 13.500 0 1 0 0 27 13.500 13.500 0 0 0 0-27Z"
      />
      <circle cx="25" cy="25" r="8.500" fill="var(--safety, #ff5f24)" />
    </svg>
  )
}
