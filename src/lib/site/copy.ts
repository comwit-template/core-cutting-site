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
  size: '손바닥·배관과 구멍 지름 비교',
  /** 현장 사진의 단계. 첫 번째가 전, 마지막이 후로 비교된다. */
  stages: ['작업 전', '작업 후'],
  before: '전',
  after: '후',
  hole: {
    diameter: '지름',
    thickness: '벽 두께',
    count: '개수',
    weight: '코어 예상 무게',
    /** 크기를 고른 뒤 첫 화면과 아래 막대의 단추. */
    ask: '이 크기로 문의',
    add: '다른 크기 더하기',
    unknown: '치수 미정',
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
    kind: '작업 종류',
    size: '작업 치수',
    days: '작업 기간',
  },
  form: {
    works: { label: '작업 종류', hint: '여러 작업을 함께 선택할 수 있습니다.' },
    holes: { label: '천공 치수' },
    cut: {
      label: '절단 치수',
      placeholder: '예: 가로 90cm, 세로 210cm',
      hint: '치수를 모르면 비워 두셔도 됩니다. 현장에서 측정합니다.',
    },
    surface: {
      label: '작업 부위',
      options: ['실내 벽', '바깥 벽', '바닥', '천장', '잘 모르겠어요'],
    },
    area: { label: '현장 지역', placeholder: '예: 서울 성동구' },
    date: { label: '희망 작업일', unknown: '일정 미정' },
    photos: {
      label: '도면·현장 사진',
      hint: '도면과 현장 사진은 이미지로 총 5장까지 첨부할 수 있습니다.',
    },
    note: { label: '추가 요청 사항', placeholder: '예: 2층 외벽, 주말에만 작업 가능' },
    phone: { label: '연락처', placeholder: '010-0000-0000' },
  },
  /** 개인정보 동의 문구. 실제로 쓰기 전에 업체의 보관 기간에 맞게 고친다. */
  consent: {
    label: '개인정보 수집·이용에 동의합니다',
    rows: [
      ['수집 항목', '연락처, 지역, 작업 내용, 도면과 현장 사진'],
      ['이용 목적', '견적 상담과 방문 일정 안내'],
      ['보관 기간', '상담 종료 후 최대 1년'],
    ],
    note: '동의를 거부할 수 있습니다. 동의하지 않으실 경우 전화로 문의해 주세요.',
  },
} as const
