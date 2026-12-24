/** 네모난 벽에 뚫린 원 하나. 글자색을 따른다. 탭 아이콘과 앱 아이콘도 이 모양이다. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M0 0h40v40H0Zm20 8a12 12 0 1 0 0 24 12 12 0 0 0 0-24Z"
      />
    </svg>
  )
}
