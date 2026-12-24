/**
 * 업종마다 달라지는 낱말. 다른 업종으로 만들 때 이 파일과 `src/lib/sample-site/content.ts` 를 바꾼다.
 * 업체 정보, 구멍 크기의 선택지, 현장 기록처럼 관리자에서 고치는 내용은 여기에 두지 않는다.
 */
export const siteCopy = {
  nav: {
    services: '작업 종류',
    works: '현장 기록',
    contact: '견적 문의',
  },
  /** 큰 영어 제목. 짧고 쉬운 말로 쓰고, 바로 아래에 우리말을 붙인다. */
  titles: {
    size: 'Size it',
    services: 'Services',
    works: 'Works',
    check: 'Before we drill',
    contact: 'Contact',
  },
  size: '손바닥 옆에서 크기를 맞춰 보세요',
  /** 현장 사진의 단계. 첫 번째가 전, 마지막이 후로 비교된다. */
  stages: ['작업 전', '작업 후'],
  before: '전',
  after: '후',
  hole: {
    diameter: '지름',
    thickness: '벽 두께',
    count: '개수',
    weight: '빠지는 콘크리트',
    /** 크기를 고른 뒤 첫 화면과 아래 막대의 단추. */
    ask: '이 크기로 문의',
    add: '다른 크기 더하기',
    unknown: '크기는 아직 몰라요',
  },
  /** 벽에 난 구멍의 모양. 작업 종류마다 하나를 고른다. */
  shapes: {
    round: '둥근 구멍 하나',
    pipes: '둥근 구멍 여러 개',
    wall: '세로로 긴 틈',
    door: '문 모양',
    floor: '가로로 긴 틈',
  },
  work: {
    kind: '작업',
    size: '크기',
    days: '작업 기간',
  },
  form: {
    works: { label: '어떤 작업이에요?', hint: '여러 개를 골라도 돼요.' },
    holes: { label: '구멍 크기' },
    cut: {
      label: '자를 크기',
      placeholder: '예: 가로 90cm, 세로 210cm',
      hint: '모르면 비워 두세요. 현장에서 재요.',
    },
    surface: {
      label: '어디에 하는 작업이에요?',
      options: ['실내 벽', '바깥 벽', '바닥', '천장', '잘 모르겠어요'],
    },
    area: { label: '지역', placeholder: '예: 서울 성동구' },
    date: { label: '희망 날짜', unknown: '아직 안 정했어요' },
    photos: {
      label: '도면이나 현장 사진',
      hint: '도면은 사진으로 찍어 주세요. 5장까지 넣을 수 있어요.',
    },
    note: { label: '더 알려 줄 것', placeholder: '예: 2층 높이예요, 주말에만 할 수 있어요' },
    phone: { label: '연락처', placeholder: '010-0000-0000' },
  },
  /** 개인정보 동의 문구. 실제로 쓰기 전에 업체의 보관 기간에 맞게 고친다. */
  consent: {
    label: '개인정보 수집과 이용에 동의합니다',
    rows: [
      ['모으는 정보', '연락처, 지역, 작업 내용, 도면과 현장 사진'],
      ['쓰는 곳', '견적 상담과 방문 일정 안내'],
      ['보관 기간', '상담을 마친 뒤 1년까지'],
    ],
    note: '동의하지 않으셔도 됩니다. 그때는 전화로 문의해 주세요.',
  },
} as const
