import type { TierList } from '../types'

const MINUTO = 60 * 1000
const DIA = 24 * 60 * MINUTO

export const mockLists: TierList[] = [
  {
    "id": "mock-1",
    "title": "Melhores de todos os tempos",
    "createdAt": Date.now() - DIA * 30,
    "updatedAt": Date.now() - MINUTO * 5,
    "tiers": [
      {
        "id": "l1-s",
        "label": "S",
        "color": "#FF7F7F",
        "itemIds": [
          105398,
          119257,
          85143
        ]
      },
      {
        "id": "l1-a",
        "label": "A",
        "color": "#FFBF7F",
        "itemIds": [
          86964,
          140407,
          128067,
          100568
        ]
      },
      {
        "id": "l1-b",
        "label": "B",
        "color": "#FFDF7F",
        "itemIds": [
          126297,
          100954,
          85141
        ]
      },
      {
        "id": "l1-c",
        "label": "C",
        "color": "#BFFF7F",
        "itemIds": [
          137280,
          105393
        ]
      },
      {
        "id": "l1-d",
        "label": "D",
        "color": "#7FBFFF",
        "itemIds": [
          120980
        ]
      }
    ],
    "pool": [
      119521,
      106929,
      159441
    ],
    "items": {
      "85141": {
        "id": 85141,
        "title": "The God of High School",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx85141-qHR957V3FVco.png",
        "color": "#f16b5d",
        "score": 7.6
      },
      "85143": {
        "id": 85143,
        "title": "Tower of God",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx85143-23oup3ETbFJk.jpg",
        "color": null,
        "score": 8.1
      },
      "86964": {
        "id": 86964,
        "title": "Bastard",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/b86964-vTdn1Esqw3va.jpg",
        "color": null,
        "score": 8.3
      },
      "100568": {
        "id": 100568,
        "title": "The Horizon",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx100568-4BC0PsdwU4bL.png",
        "color": null,
        "score": 8.5
      },
      "100954": {
        "id": 100954,
        "title": "Sweet Home",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx100954-xY0Vw2sRRo8t.png",
        "color": "#d64350",
        "score": 8.2
      },
      "105393": {
        "id": 105393,
        "title": "A Returner's Magic Should Be Special",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx105393-oiHumQoBGKG5.jpg",
        "color": "#e4bb5d",
        "score": 7.6
      },
      "105398": {
        "id": 105398,
        "title": "Solo Leveling",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx105398-b673Vt5ZSuz3.jpg",
        "color": null,
        "score": 8.4
      },
      "106929": {
        "id": 106929,
        "title": "Eleceed",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx106929-flAUvHZDUz5v.jpg",
        "color": "#35c9e4",
        "score": 8.5
      },
      "119257": {
        "id": 119257,
        "title": "Omniscient Reader",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx119257-Pi21aq3ey9GG.jpg",
        "color": null,
        "score": 8.6
      },
      "119521": {
        "id": 119521,
        "title": "The Legend of the Northern Blade",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx119521-qYqxFvn0NnXo.png",
        "color": null,
        "score": 8.6
      },
      "120980": {
        "id": 120980,
        "title": "Nano Machine",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx120980-RZ9WLd0o9hyo.jpg",
        "color": "#e4506b",
        "score": 8.1
      },
      "126297": {
        "id": 126297,
        "title": "Teenage Mercenary",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx126297-SPiM7QtUnJ4P.jpg",
        "color": "#f1c9a1",
        "score": 7.9
      },
      "128067": {
        "id": 128067,
        "title": "SSS-Class Revival Hunter",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx128067-wnLBg6Cy1ncs.jpg",
        "color": "#f16b5d",
        "score": 8.3
      },
      "137280": {
        "id": 137280,
        "title": "I’m the Max-Level Newbie",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx137280-juUL79K7f9s7.png",
        "color": "#c9e4f1",
        "score": 7.7
      },
      "140407": {
        "id": 140407,
        "title": "The Greatest Estate Developer",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx140407-fJQr0fmqq1IO.png",
        "color": "#ffc943",
        "score": 9
      },
      "159441": {
        "id": 159441,
        "title": "Pick Me Up",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx159441-9W8201jAT9Yv.jpg",
        "color": "#5dc9f1",
        "score": 8.4
      }
    }
  },
  {
    "id": "mock-2",
    "title": "Ação para maratonar",
    "createdAt": Date.now() - DIA * 10,
    "updatedAt": Date.now() - DIA * 2,
    "tiers": [
      {
        "id": "l2-s",
        "label": "S",
        "color": "#FF7F7F",
        "itemIds": [
          163824,
          86848
        ]
      },
      {
        "id": "l2-a",
        "label": "A",
        "color": "#FFBF7F",
        "itemIds": [
          132144,
          123573
        ]
      },
      {
        "id": "l2-b",
        "label": "B",
        "color": "#FFDF7F",
        "itemIds": [
          119174
        ]
      },
      {
        "id": "l2-c",
        "label": "C",
        "color": "#BFFF7F",
        "itemIds": []
      },
      {
        "id": "l2-d",
        "label": "D",
        "color": "#7FBFFF",
        "itemIds": []
      },
      {
        "id": "l2-dropei",
        "label": "Dropei",
        "color": "#9A9AA8",
        "itemIds": []
      }
    ],
    "pool": [
      144957,
      109957,
      149332,
      118408
    ],
    "items": {
      "86848": {
        "id": 86848,
        "title": "Lookism",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx86848-4CSItSclJUvi.jpg",
        "color": "#f1c935",
        "score": 7.8
      },
      "109957": {
        "id": 109957,
        "title": "Second Life Ranker",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx109957-EgJWdR7l9TBG.jpg",
        "color": "#356be4",
        "score": 7.7
      },
      "118408": {
        "id": 118408,
        "title": "Villains Are Destined to Die",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx118408-zZuOINqjBZYn.jpg",
        "color": "#e45d93",
        "score": 8.4
      },
      "119174": {
        "id": 119174,
        "title": "The Boxer",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/b119174-nFMZSHbrDDbt.png",
        "color": "#f15d6b",
        "score": 8.4
      },
      "123573": {
        "id": 123573,
        "title": "Lout of Count’s Family",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx123573-LKoCKwRouEMW.png",
        "color": "#e45d50",
        "score": 7.8
      },
      "132144": {
        "id": 132144,
        "title": "Return of the Blossoming Blade",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx132144-i5B4VnG9sRgh.png",
        "color": "#e45078",
        "score": 8.5
      },
      "144957": {
        "id": 144957,
        "title": "The World After the Fall",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx144957-h0qIwRwxOEdg.jpg",
        "color": "#f1ae5d",
        "score": 7.7
      },
      "149332": {
        "id": 149332,
        "title": "The Swordmaster's Son",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx149332-adkSyOFY3c5U.jpg",
        "color": null,
        "score": 7.9
      },
      "163824": {
        "id": 163824,
        "title": "Revenge of the Baskerville Bloodhound",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx163824-KiablxybJD6i.jpg",
        "color": "#5078e4",
        "score": 7.9
      }
    }
  },
  {
    "id": "mock-3",
    "title": "Sem título",
    "createdAt": Date.now() - DIA * 1,
    "updatedAt": Date.now() - DIA * 1,
    "tiers": [
      {
        "id": "l3-s",
        "label": "S",
        "color": "#FF7F7F",
        "itemIds": []
      },
      {
        "id": "l3-a",
        "label": "A",
        "color": "#FFBF7F",
        "itemIds": []
      },
      {
        "id": "l3-b",
        "label": "B",
        "color": "#FFDF7F",
        "itemIds": []
      },
      {
        "id": "l3-c",
        "label": "C",
        "color": "#BFFF7F",
        "itemIds": []
      },
      {
        "id": "l3-d",
        "label": "D",
        "color": "#7FBFFF",
        "itemIds": []
      }
    ],
    "pool": [
      159930,
      86099
    ],
    "items": {
      "86099": {
        "id": 86099,
        "title": "Wind Breaker",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx86099-lgjjEP3wqzB8.jpg",
        "color": null,
        "score": 8.4
      },
      "159930": {
        "id": 159930,
        "title": "The Infinite Mage",
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx159930-qK1P4BNQL0zG.jpg",
        "color": "#1a78f1",
        "score": 7.8
      }
    }
  }
]
