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
    body: '콘크리트를 뚫고 자릅니다. 딱 그 자리에, 딱 그 크기로.',
    image: { url: '/site/hero.webp', width: 1536, height: 1024, thumb: '/site/hero-s.webp' },
    tall: { url: '/site/hero-tall.webp', width: 1024, height: 1536, thumb: '/site/hero-tall-s.webp' },
  },
  hole: {
    min: 20,
    max: 500,
    start: { diameter: 300, thickness: 200, count: 1 },
    // 철근이 들지 않은 보통 콘크리트의 어림값.
    density: 2300,
    note: '가격은 현장을 보고 정해요.',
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
      body: '다이아몬드 날이 달린 원통으로 콘크리트를 돌려 깎아 냅니다. 두드리지 않아서 가장자리가 깨지지 않고 원이 반듯하게 나옵니다.',
      image: photo('craft-core'),
      shape: 'round',
      diameter: 150,
    },
    {
      title: '배관 구멍',
      body: '에어컨, 하수관, 환기 덕트가 지나갈 구멍을 배관 굵기에 맞춰 뚫습니다. 여러 개를 한 줄로 맞춰 뚫을 때는 먼저 먹줄을 놓습니다.',
      image: photo('craft-pipe'),
      shape: 'pipes',
      diameter: 130,
    },
    {
      title: '벽체 절단',
      body: '벽에 레일을 붙이고 날을 태워 곧게 자릅니다. 자른 벽은 나를 수 있는 크기로 나눠서 내립니다.',
      image: photo('craft-wall'),
      shape: 'wall',
      diameter: null,
    },
    {
      title: '문·창 개구부',
      body: '문이나 창을 낼 자리를 네모나게 잘라 냅니다. 창틀과 문틀 치수를 알려 주시면 거기에 맞춰 선을 긋습니다.',
      image: photo('craft-door'),
      shape: 'door',
      diameter: null,
    },
    {
      title: '바닥 절단',
      body: '배수로나 배관이 지나갈 길을 바닥에 곧게 냅니다. 물을 뿌리며 잘라서 먼지가 덜 날립니다.',
      image: photo('craft-floor'),
      shape: 'floor',
      diameter: null,
    },
  ],
  check: {
    title: '뚫기 전에 먼저 확인해요',
    body: '내력벽과 철근은 미리 확인이 필요해요. 도면이 있으면 함께 보내 주세요. 확인이 끝나지 않은 자리는 뚫지 않아요.',
    items: ['건물을 받치는 벽인지', '철근과 전선이 지나는 자리', '벽 뒤쪽에 무엇이 있는지', '물과 전기를 쓸 수 있는지'],
    image: photo('work-cores'),
  },
  contact: {
    title: '전화로 물어보셔도 돼요',
    body: '지름을 몰라도 괜찮아요. 무엇이 지나갈 구멍인지만 알려 주세요.',
  },
}

/** 보이는 순서대로 적는다. id 는 주소가 된다: /works/pipes */
export const works: (WorkInput & { id: string })[] = [
  {
    id: 'pipes',
    title: '지하 기계실 배관 구멍 네 개',
    area: '서울 성동구',
    space: '건물 지하',
    kind: '배관 구멍',
    hole: { diameter: 150, thickness: 300, count: 4 },
    cut: '',
    days: 1,
    summary:
      '새 배관이 옆방으로 넘어갈 자리입니다. 네 구멍의 높이가 어긋나지 않게 먹줄을 먼저 놓고 한 줄로 뚫었습니다. 물은 받아 내서 바닥에 고이지 않게 했습니다.',
    photos: stages('pipes'),
    published: true,
  },
  {
    id: 'door',
    title: '두 매장을 잇는 문 자리',
    area: '경기 고양시',
    space: '상가',
    kind: '문·창 개구부',
    hole: null,
    cut: '가로 100cm, 세로 210cm',
    days: 2,
    summary:
      '나란히 붙은 두 칸을 오갈 수 있게 벽을 잘랐습니다. 건물 도면으로 받치는 벽이 아닌 것을 관리사무소와 확인한 뒤 시작했고, 자른 벽은 네 조각으로 나눠 내렸습니다.',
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
      '에어컨을 새로 다는 방입니다. 배관이 바깥으로 살짝 기울게 뚫어 빗물이 들지 않게 했고, 바닥과 벽지는 비닐로 덮어 두었습니다.',
    photos: stages('aircon'),
    published: true,
  },
  {
    id: 'floor',
    title: '가게 바닥 배수로 내기',
    area: '인천 미추홀구',
    space: '상가 1층',
    kind: '바닥 절단',
    hole: null,
    cut: '폭 30cm, 길이 6m',
    days: 1,
    summary:
      '주방이 들어올 자리에 배수관이 지나갈 길을 냈습니다. 양쪽을 먼저 곧게 자르고 가운데를 들어내서 나머지 바닥에 금이 가지 않게 했습니다.',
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
      '타일을 붙인 벽이라 표면부터 천천히 깎았습니다. 타일이 깨지지 않게 테이프를 대고, 조리대에는 물막이를 둘렀습니다.',
    photos: stages('hood'),
    published: true,
  },
  {
    id: 'window',
    title: '작업실 벽에 낸 가로 창',
    area: '경기 파주시',
    space: '작업실',
    kind: '문·창 개구부',
    hole: null,
    cut: '가로 180cm, 세로 90cm',
    days: 2,
    summary:
      '어두운 벽에 창을 낼 자리를 잘랐습니다. 창틀 치수를 먼저 받아 사방으로 여유를 두고 선을 그었고, 모서리는 둥근 구멍을 먼저 뚫어 금이 번지지 않게 했습니다.',
    photos: stages('window'),
    published: true,
  },
]
