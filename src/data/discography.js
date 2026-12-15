import coverAqr001 from '../assets/images/v2/cover-aqr001.svg'
import coverAqr002 from '../assets/images/v2/cover-aqr002.svg'
import coverAqr003 from '../assets/images/v2/cover-aqr003.webp'

/**
 * ディスコグラフィマスタ（正本: v2設計書 §5.1 Web掲載用3作品 AQR-001〜AQR-003）
 * レーベル表記: DEEPWATER TAPES
 */
export const discographyList = [
  {
    id: 'aqr-003',
    no: '03',
    catalogNo: 'AQR-003',
    badge: '1st EP',
    formats: ['CD', 'DIGITAL'],
    title: 'Stratum 01',
    releaseDate: '2026.11.29',
    priceLabel: '会場・通販CD ¥2,500（税込） / Digital',
    label: 'DEEPWATER TAPES',
    cover: coverAqr003,
    linkCore: 'https://linkco.re/aquratum-03',
    specNote: '帯付きジュエルケース仕様・初回プレスのみ白瀬なぎ撮影ZINE引換券封入',
    credits: 'Words & Music: ハセガワケイ, R. Morita / Arrangement & Mix: STRATUM WORKS / Cover Photo: Shirase Nagi (Haijima Viaduct)',
    linerNotes:
      '朝靄の拝島水道橋から終電後の多摩川まで、JR青梅線4駅ベルトの風景と時間帯を6つのトラックに定着させた1st EP。既発シングル「北口の白い箱」の再ミックスとリード曲「拝島ブルー」インストを含む全6曲収録。',
    tracks: [
      { no: '01', title: 'Depth 000 (Intro)', duration: '01:36', isInst: true },
      { no: '02', title: '拝島ブルー', duration: '04:18', isInst: false },
      { no: '03', title: '北口の白い箱 (EP Mix)', duration: '03:56', isInst: false },
      { no: '04', title: 'ロータリーの残響', duration: '04:09', isInst: false },
      { no: '05', title: '終電後の多摩川', duration: '04:32', isInst: false },
      { no: '06', title: '拝島ブルー -Instrumental-', duration: '04:18', isInst: true },
    ],
  },
  {
    id: 'aqr-002',
    no: '02',
    catalogNo: 'AQR-002',
    badge: '2nd Single',
    formats: ['DIGITAL', 'VENUE CD'],
    title: '北口の白い箱',
    releaseDate: '2025.11.22',
    priceLabel: 'Digital & 会場限定CD ¥1,200',
    label: 'DEEPWATER TAPES',
    cover: coverAqr002,
    linkCore: 'https://linkco.re/aquratum-02',
    specNote: '紙ジャケットスリム仕様（ライブ会場物販限定プレス）',
    credits: 'Words & Music: ハセガワケイ / Guest Guitar: Y. Kurosawa (indie session) / Arrangement: STRATUM WORKS',
    linerNotes:
      '再開発で巨大な白い物流倉庫とデータセンターが立ち並ぶ駅北口と、南口の細い路地の対比をタイトなギターカッティングとブレイクビーツに乗せた2ndシングル。カップリング「23:42」は新宿発・青梅行直通終電をモチーフに制作。',
    tracks: [
      { no: '01', title: '北口の白い箱', duration: '03:54', isInst: false },
      { no: '02', title: '23:42', duration: '03:42', isInst: false },
      { no: '03', title: '北口の白い箱 -Instrumental-', duration: '03:54', isInst: true },
      { no: '04', title: '23:42 -Instrumental-', duration: '03:42', isInst: true },
    ],
  },
  {
    id: 'aqr-001',
    no: '01',
    catalogNo: 'AQR-001',
    badge: '1st Digital Single',
    formats: ['DIGITAL'],
    title: '水脈と踏切',
    releaseDate: '2025.06.14',
    priceLabel: 'Digital Only',
    label: 'DEEPWATER TAPES',
    cover: coverAqr001,
    linkCore: 'https://linkco.re/aquratum-01',
    specNote: '各種サブスクリプション・ハイレゾ配信（24bit/48kHz）対応',
    credits: '作詞・作曲：ハセガワケイ / 編曲：STRATUM WORKS',
    linerNotes:
      '2025年4月の立川BABELお披露目ステージの1曲目を飾ったデビュー音源。踏切の警報機にも似たミニマルなシンセアルペジオと、5人の抑制の効いたユニゾンが交差する初期代表曲。',
    tracks: [
      { no: '01', title: '水脈と踏切', duration: '04:05', isInst: false },
      { no: '02', title: '透層', duration: '03:48', isInst: false },
      { no: '03', title: '水脈と踏切 -Instrumental-', duration: '04:05', isInst: true },
      { no: '04', title: '透層 -Instrumental-', duration: '03:48', isInst: true },
    ],
  },
]
