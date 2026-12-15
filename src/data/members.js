import heroKv from '../assets/images/v2/hero-kv.webp'

import shizukuPortrait from '../assets/images/v2/shizuku.webp'
import shizukuStage from '../assets/images/v2/shizuku-live.webp'
import shizukuOffshot from '../assets/images/v2/shizuku-offshot.webp'

import nagiPortrait from '../assets/images/v2/nagi.webp'
import nagiStage from '../assets/images/v2/nagi-live.webp'
import nagiOffshot from '../assets/images/v2/nagi-offshot.webp'

import fumiPortrait from '../assets/images/v2/fumi.webp'
import fumiStage from '../assets/images/v2/fumi-live.webp'
import fumiOffshot from '../assets/images/v2/fumi-offshot.webp'

import senaPortrait from '../assets/images/v2/sena.webp'
import senaStage from '../assets/images/v2/sena-live.webp'
import senaOffshot from '../assets/images/v2/sena-offshot.webp'

import reiPortrait from '../assets/images/v2/rei.webp'
import reiStage from '../assets/images/v2/rei-live.webp'
import reiOffshot from '../assets/images/v2/rei-offshot.webp'

export const groupProfile = {
  name: 'aquratum',
  reading: 'アクラタム',
  since: '2025.04.19',
  originVenue: '立川BABEL',
  agency: 'STRATUM WORKS LLC.',
  agencyJa: '合同会社ストラタムワークス',
  label: 'DEEPWATER TAPES',
  postalAddress: '〒196-0005 東京都昭島市代官山2-X-X ストラタムワークス aquratum 宛',
  heroKv,
  heroWidth: 1376,
  heroHeight: 768,
  locationCredit: 'Haijima Viaduct / Tama River, Tokyo',
  officialX: '@aquratum_info',
  officialIg: '@aquratum_official',
  officialYt: '@aquratum_official',
  bioLines: [
    '東京・多摩を拠点に活動する5人組アイドルグループ。',
    '郊外の静けさと都市の境界線を、エレクトロニカとギターサウンドで鳴らす。',
    '2025年4月、立川BABELにて始動。',
  ],
}

/**
 * 引き算プロフィール設計（正本: v2設計書 §2.1 & §2.2）
 * 公開項目: 氏名・ローマ字・くすみカラー・誕生日・出身地・身長・SNSリンク + NOTE / 5 TRACKS
 * ※ #E8E6DF (Fossil White) は明地での文字不可視を防ぐため装飾スウォッチ専用とし、テキストには使用しない
 */
export const members = [
  {
    id: 'shizuku',
    no: '01',
    nameJa: '澄川 しずく',
    nameRomaji: 'Sumikawa Shizuku',
    color: {
      name: 'Deep Slate',
      hex: '#2B3E50',
      sheerBg: 'rgba(43, 62, 80, 0.14)',
    },
    birthday: '11.08',
    birthplace: '神奈川県',
    height: '164cm',
    sns: {
      x: '@aqr_shizuku',
      xUrl: 'https://x.com/aqr_shizuku',
      instagram: '@aqr_shizuku',
      instagramUrl: 'https://instagram.com/aqr_shizuku',
    },
    note: '新宿23:42の青梅行きに乗れた日は、立川を過ぎたあたりでイヤホンを外す。線路の音が急に軽くなるのが好き。',
    tracksTaste: 'Electronica / Dream Pop / JP Alternative Rock',
    tracks: [
      'Asobi Seksu — Thursday',
      '君島大空 — 遠視のコントラルト',
      '羊文学 — 光るとき',
      'FKA twigs — cellophane',
      'Supercar — STORYWRITER',
    ],
    images: {
      portrait: shizukuPortrait,
      stage: shizukuStage,
      offshot: shizukuOffshot,
    },
    photos: [
      { key: 'portrait', label: 'ARTIST', src: shizukuPortrait, width: 896, height: 1200, credit: 'Akishima North / Daikanyama' },
      { key: 'stage', label: 'LIVE', src: shizukuStage, width: 1000, height: 1333, credit: 'Tachikawa BABEL — Live' },
      { key: 'offshot', label: 'OFF-SHOT', src: shizukuOffshot, width: 1000, height: 1333, credit: 'Ome Line — Dusk Walk' },
    ],
  },
  {
    id: 'nagi',
    no: '02',
    nameJa: '白瀬 なぎ',
    nameRomaji: 'Shirase Nagi',
    color: {
      name: 'Fossil White',
      hex: '#E8E6DF',
      sheerBg: 'rgba(186, 182, 170, 0.22)',
    },
    birthday: '06.19',
    birthplace: '東京都（多摩）',
    height: '166cm',
    sns: {
      x: '@aqr_nagi',
      xUrl: 'https://x.com/aqr_nagi',
      instagram: '@aqr_nagi',
      instagramUrl: 'https://instagram.com/aqr_nagi',
    },
    note: '雨上がりの拝島水道橋、赤いアーチの下だけ風が違う。35mmの残りが4枚あると必ずあそこへ歩いてしまう。',
    tracksTaste: 'Ambient / Post-Classical / Shoegaze',
    tracks: [
      'きのこ帝国 — クロノスタシス',
      '青葉市子 — Porcelain',
      'Nils Frahm — Says',
      'RAY — plasma',
      'Sigur Rós — Svefn-g-englar',
    ],
    images: {
      portrait: nagiPortrait,
      stage: nagiStage,
      offshot: nagiOffshot,
    },
    photos: [
      { key: 'portrait', label: 'ARTIST', src: nagiPortrait, width: 896, height: 1200, credit: 'Haijima Viaduct / 05:50' },
      { key: 'stage', label: 'LIVE', src: nagiStage, width: 1000, height: 1333, credit: 'Kichijoji NEPO — Projection Set' },
      { key: 'offshot', label: 'OFF-SHOT', src: nagiOffshot, width: 1000, height: 1333, credit: 'Tama River / 35mm Film' },
    ],
  },
  {
    id: 'fumi',
    no: '03',
    nameJa: '藤森 ふみ',
    nameRomaji: 'Fujimori Fumi',
    color: {
      name: 'Dusty Wisteria',
      hex: '#7D6E87',
      sheerBg: 'rgba(125, 110, 135, 0.16)',
    },
    birthday: '04.27',
    birthplace: '長野県',
    height: '158cm',
    sns: {
      x: '@aqr_fumi',
      xUrl: 'https://x.com/aqr_fumi',
      instagram: '@aqr_fumi',
      instagramUrl: 'https://instagram.com/aqr_fumi',
    },
    note: '東中神のアーケード、夕方17時の蛍光灯が一番きれい。リハ前に団地の下で缶コーヒーを飲んでから立川へ向かう。',
    tracksTaste: 'City Pop / Neo-Acoustic / 90s Shibuya-kei – Indie Pop',
    tracks: [
      'Lamp — ゆめうつつ',
      'KIRINJI — エイリアンズ',
      'airattic — フラストレーション',
      'Men I Trust — Show Me How',
      'フィッシュマンズ — ナイトクルージング',
    ],
    images: {
      portrait: fumiPortrait,
      stage: fumiStage,
      offshot: fumiOffshot,
    },
    photos: [
      { key: 'portrait', label: 'ARTIST', src: fumiPortrait, width: 896, height: 1200, credit: 'Higashi-Nakagami / Concrete Terrace' },
      { key: 'stage', label: 'LIVE', src: fumiStage, width: 1000, height: 1333, credit: 'Shimokitazawa MOSAiC — Live' },
      { key: 'offshot', label: 'OFF-SHOT', src: fumiOffshot, width: 1000, height: 1333, credit: 'Kujira Road Arcade — 17:00' },
    ],
  },
  {
    id: 'sena',
    no: '04',
    nameJa: '砂川 せな',
    nameRomaji: 'Sunagawa Sena',
    color: {
      name: 'Moss Green',
      hex: '#4A6B5D',
      sheerBg: 'rgba(74, 107, 93, 0.16)',
    },
    birthday: '08.14',
    birthplace: '東京都（昭島）',
    height: '160cm',
    sns: {
      x: '@aqr_sena',
      xUrl: 'https://x.com/aqr_sena',
      instagram: '@aqr_sena',
      instagramUrl: 'https://instagram.com/aqr_sena',
    },
    note: '北口がどんどん白くて大きな箱になっていくのを、南口の踏切から見ている。変わる街で変わらない声を鳴らしたい。',
    tracksTaste: 'Breakbeats / UK Garage / JP Hip-Hop & Mixture',
    tracks: [
      'パソコン音楽クラブ — Day After Day',
      'Overmono — Good Lies',
      'tofubeats — 水星',
      'STUTS — 夜を使いはたして',
      'PinkPantheress — Pain',
    ],
    images: {
      portrait: senaPortrait,
      stage: senaStage,
      offshot: senaOffshot,
    },
    photos: [
      { key: 'portrait', label: 'ARTIST', src: senaPortrait, width: 896, height: 1200, credit: 'Ome Line Overpass / Dusk' },
      { key: 'stage', label: 'LIVE', src: senaStage, width: 1000, height: 1333, credit: 'Shinjuku MARZ — Live' },
      { key: 'offshot', label: 'OFF-SHOT', src: senaOffshot, width: 1000, height: 1333, credit: 'Showa-cho Alley — Backstage' },
    ],
  },
  {
    id: 'rei',
    no: '05',
    nameJa: '浅見 れい',
    nameRomaji: 'Asami Rei',
    color: {
      name: 'Sand Amber',
      hex: '#A67B5B',
      sheerBg: 'rgba(166, 123, 91, 0.16)',
    },
    birthday: '02.03',
    birthplace: '埼玉県',
    height: '154cm',
    sns: {
      x: '@aqr_rei',
      xUrl: 'https://x.com/aqr_rei',
      instagram: '@aqr_rei',
      instagramUrl: 'https://instagram.com/aqr_rei',
    },
    note: '八清ロータリーの噴水まわり、夜の残響が妙にいい。次のインタールードにフィールドレコーディングを混ぜるか迷っている。',
    tracksTaste: 'IDM / Modular Synth / Lo-Fi Electro',
    tracks: [
      'Boards of Canada — Roygbiv',
      'Rival Consoles — Recovery',
      'Rei Harakami — joy',
      'Four Tet — Two Thousand and Seventeen',
      'コーネリアス — Drop',
    ],
    images: {
      portrait: reiPortrait,
      stage: reiStage,
      offshot: reiOffshot,
    },
    photos: [
      { key: 'portrait', label: 'ARTIST', src: reiPortrait, width: 896, height: 1200, credit: 'Nakagami Glass Corridor' },
      { key: 'stage', label: 'LIVE', src: reiStage, width: 1000, height: 1333, credit: 'Nishi-Eifuku JAM — Live' },
      { key: 'offshot', label: 'OFF-SHOT', src: reiOffshot, width: 1000, height: 1333, credit: 'Hassei Rotary / Field Rec' },
    ],
  },
]
