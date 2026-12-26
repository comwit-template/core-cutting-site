import type { ImageAsset } from '@/lib/image'
import type { SiteContent, WorkInput } from '@/lib/site'

/**
 * 견본 내용. 연결하기 전에는 이 파일이 곧 홈페이지이고, `pnpm seed:site` 가 이 내용을 DB로 옮긴다.
 * 업체 정보와 현장 기록은 모두 지어낸 예시이고 사진과 그림은 AI로 만들었다(docs/photos.md).
 */

/** `public/site/` 의 사진. 목록에 쓰는 작은 파일(`-s`)이 함께 있다. */
const photo = (name: string): ImageAsset => ({
  url: `/site/${name}.webp`,
  width: 1448,
  height: 1086,
  thumb: `/site/${name}-s.webp`,
})
const stages = (place: string) => [
  { label: '작업 전', image: photo(`${place}-before`) },
  { label: '작업 후', image: photo(`${place}-after`) },
]
/** 구멍 옆에 놓는 그림. 그림 크기(px)와 실제 세로 길이(mm). */
const reference = (id: string, name: string, [width, height]: [number, number], tall: number) => ({
  id,
  name,
  image: { url: `/site/compare/${id}.webp`, width, height, thumb: `/site/compare/${id}-s.webp` },
  height: tall,
  shown: true,
})

export const content: SiteContent = {
  company: {
    name: 'ROUNDCUT',
    phone: '010-0000-0000',
    email: 'hello@example.com',
    owner: '홍길동',
    businessNumber: '000-00-00000',
    address: '경기도 ○○시 ○○로 00',
    area: '서울 · 경기 · 인천',
  },
  hero: {
    headline: ['One clean', 'circle'],
    body: '콘크리트 코어 천공과 벽체·바닥 절단',
    image: { url: '/site/hero.webp', width: 1536, height: 1024, thumb: '/site/hero-s.webp' },
    tall: { url: '/site/hero-tall.webp', width: 1024, height: 1536, thumb: '/site/hero-tall-s.webp' },
  },
  hole: {
    min: 20,
    max: 500,
    start: { diameter: 300, thickness: 200, count: 1 },
    // 철근이 들지 않은 보통 콘크리트의 어림값.
    density: 2300,
    note: '견적은 현장 확인 후 안내합니다.',
    // 흔히 쓰는 크기의 어림값이다. 배관과 보온재 굵기에 따라 달라지니 관리자에서 우리 기준으로 고친다.
    presets: [
      { name: '전선관', diameter: 40 },
      { name: '에어컨 배관', diameter: 70 },
      { name: '환풍기', diameter: 110 },
      { name: '하수관', diameter: 130 },
      { name: '주방 후드', diameter: 150 },
      { name: '환기 덕트', diameter: 250 },
    ],
    thicknesses: [100, 150, 200, 250, 300, 400],
    references: [
      reference('hand', '손바닥', [352, 640], 190),
      reference('pipe', '100mm 배관', [640, 640], 114),
      reference('aircon', '에어컨 배관', [604, 640], 62),
    ],
  },
  services: [
    {
      title: '코어 천공',
      body: '콘크리트에 원형 구멍을 뚫습니다. 구멍 지름과 벽 두께에 맞춰 다이아몬드 코어 비트를 사용합니다.',
      image: photo('craft-core'),
      shape: 'round',
      diameter: 150,
    },
    {
      title: '배관 구멍',
      body: '에어컨 배관이나 하수관, 환기 덕트가 지날 구멍을 뚫습니다. 배관 굵기와 보온재 두께를 고려해 지름을 정합니다.',
      image: photo('craft-pipe'),
      shape: 'pipes',
      diameter: 130,
    },
    {
      title: '벽체 절단',
      body: '벽에 고정한 레일을 따라 절단기를 움직여 곧게 자릅니다. 잘라 낸 콘크리트는 운반할 수 있는 크기로 나눠 내립니다.',
      image: photo('craft-wall'),
      shape: 'wall',
      diameter: null,
    },
    {
      title: '문·창 개구부',
      body: '문틀이나 창틀 치수에 맞춰 벽을 잘라 냅니다. 문의할 때는 개구부의 가로와 세로 길이를 알려 주세요.',
      image: photo('craft-door'),
      shape: 'door',
      diameter: null,
    },
    {
      title: '바닥 절단',
      body: '배수로나 배관을 놓을 폭과 길이에 맞춰 바닥을 자릅니다. 작업 중에는 물을 뿌려 먼지를 줄입니다.',
      image: photo('craft-floor'),
      shape: 'floor',
      diameter: null,
    },
  ],
  check: {
    title: '시공 전 확인 사항',
    body: '시공 전에 내력벽 여부와 철근 위치를 확인합니다. 확인을 마치기 전에는 구멍을 뚫지 않습니다. 도면이 있으면 문의할 때 함께 첨부해 주세요.',
    items: ['내력벽 여부', '철근과 전선 위치', '벽 반대편의 배관과 설비', '현장 급수·전기 사용 가능 여부'],
    image: photo('work-cores'),
  },
  contact: {
    title: '전화 견적 상담',
    body: '치수를 모르면 현장 위치와 작업 용도만 알려 주세요.',
  },
}

/** 보이는 순서대로 적는다. id 는 주소가 된다: /works/pipes */
export const works: (WorkInput & { id: string })[] = [
  {
    id: 'pipes',
    title: '지하 기계실 배관 구멍 4개',
    area: '서울 성동구',
    space: '건물 지하',
    kind: '배관 구멍',
    hole: { diameter: 150, thickness: 300, count: 4 },
    cut: '',
    days: 1,
    summary:
      '기계실과 옆방 사이에 배관 4개가 지나는 구간입니다. 먹줄로 높이를 표시해 구멍을 한 줄로 맞추고, 천공할 때 나오는 물은 바닥에 고이지 않도록 받습니다.',
    photos: stages('pipes'),
    published: true,
  },
  {
    id: 'door',
    title: '두 매장 사이 출입문 개구부',
    area: '경기 고양시',
    space: '상가',
    kind: '문·창 개구부',
    hole: null,
    cut: '가로 100cm, 세로 210cm',
    days: 2,
    summary:
      '두 매장을 연결하는 출입문 자리입니다. 절단 전 관리사무소와 건물 도면을 보고 내력벽 여부를 확인합니다. 운반을 위해 절단부를 네 조각으로 나눕니다.',
    photos: stages('door'),
    published: true,
  },
  {
    id: 'aircon',
    title: '안방 에어컨 배관 구멍',
    area: '서울 노원구',
    space: '아파트',
    kind: '코어 천공',
    hole: { diameter: 70, thickness: 200, count: 1 },
    cut: '',
    days: 1,
    summary:
      '안방에서 실외기로 이어지는 배관 자리입니다. 빗물 유입을 줄이기 위해 바깥쪽으로 약간 기울여 뚫고, 바닥과 벽지는 비닐로 보호합니다.',
    photos: stages('aircon'),
    published: true,
  },
  {
    id: 'floor',
    title: '상가 주방 바닥 배수로',
    area: '인천 미추홀구',
    space: '상가 1층',
    kind: '바닥 절단',
    hole: null,
    cut: '폭 30cm, 길이 6m',
    days: 1,
    summary:
      '주방 바닥에 배수관을 묻을 자리입니다. 배수로 양쪽을 길이 방향으로 먼저 절단한 뒤 가운데 콘크리트를 걷어 냅니다.',
    photos: stages('floor'),
    published: true,
  },
  {
    id: 'hood',
    title: '주방 후드 덕트 구멍',
    area: '경기 부천시',
    space: '음식점',
    kind: '코어 천공',
    hole: { diameter: 200, thickness: 200, count: 1 },
    cut: '',
    days: 1,
    summary:
      '주방 후드 덕트가 타일 벽을 통과하는 자리입니다. 타일에 테이프를 붙이고 조리대에 물막이를 설치한 뒤 표면부터 천천히 뚫습니다.',
    photos: stages('hood'),
    published: true,
  },
  {
    id: 'window',
    title: '작업실 가로창 개구부',
    area: '경기 파주시',
    space: '작업실',
    kind: '문·창 개구부',
    hole: null,
    cut: '가로 180cm, 세로 90cm',
    days: 2,
    summary:
      '창틀을 설치할 여유 공간까지 고려해 절단선을 표시합니다. 모서리에 먼저 구멍을 뚫고 절단선을 따라 벽을 자릅니다.',
    photos: stages('window'),
    published: true,
  },
]
