// Canonical tree catalog. Add languages with a unique id, parent id, name and optional date. No coordinates required.
const baseLanguageNodes=[
  {
    "id": "na",
    "parent": null,
    "name": "Na",
    "date": "54,662 BCE"
  },
  {
    "id": "a",
    "parent": "na",
    "name": "Kakus",
    "date": "43,322 BCE"
  },
  {
    "id": "b",
    "parent": "na",
    "name": "Tata",
    "date": "43,156 BCE"
  },
  {
    "id": "tatak",
    "parent": "a",
    "name": "Tatak",
    "date": "42,921 BCE"
  },
  {
    "id": "ratsak",
    "parent": "a",
    "name": "Ratsak",
    "date": "43,004 BCE"
  },
  {
    "id": "tantak",
    "parent": "a",
    "name": "Tantak",
    "date": "43,069 BCE"
  },
  {
    "id": "bapek",
    "parent": "a",
    "name": "Bapek",
    "date": "43,156 BCE"
  },
  {
    "id": "hank",
    "parent": "a",
    "name": "Hank",
    "date": "42,869 BCE"
  },
  {
    "id": "b1",
    "parent": "b",
    "name": "TBD B1"
  },
  {
    "id": "b2",
    "parent": "b",
    "name": "TBD B2"
  },
  {
    "id": "beipeg",
    "parent": "bapek",
    "name": "βɛipeg",
    "date": "34,661 BCE"
  },
  {
    "id": "fuveife",
    "parent": "beipeg",
    "name": "fuvɛife",
    "date": "1082 CE"
  }
];
const hankLineage=[
  {
    "id": "hank",
    "name": "Hank",
    "year": -42869,
    "date": "42,869 BCE"
  },
  {
    "id": "batalg",
    "name": "Batalg",
    "year": -41446,
    "date": "41,446 BCE"
  },
  {
    "id": "nuglta",
    "name": "Nuglta",
    "year": -41033,
    "date": "41,033 BCE"
  },
  {
    "id": "old-gabu",
    "name": "Old Gabu",
    "year": -40192,
    "date": "40,192 BCE"
  },
  {
    "id": "gabu",
    "name": "Gabu",
    "year": -38147,
    "date": "38,147 BCE"
  },
  {
    "id": "south-gabu",
    "name": "South Gabu",
    "year": -37547,
    "date": "37,547 BCE"
  },
  {
    "id": "kutlgs",
    "name": "Kutlgs",
    "year": -36914,
    "date": "36,914 BCE"
  },
  {
    "id": "hubsatl",
    "name": "Hubsatl",
    "year": -36234,
    "date": "36,234 BCE"
  },
  {
    "id": "kuktdut",
    "name": "Kuktdut",
    "year": -35762,
    "date": "35,762 BCE"
  },
  {
    "id": "old-betr",
    "name": "Old Bətr",
    "year": -33023,
    "date": "33,023 BCE"
  },
  {
    "id": "south-betr",
    "name": "South Bətr",
    "year": -31362,
    "date": "31,362 BCE"
  },
  {
    "id": "btrk",
    "name": "Btrk",
    "year": -30061,
    "date": "30,061 BCE"
  },
  {
    "id": "kubfta",
    "name": "Kubfta",
    "year": -28334,
    "date": "28,334 BCE"
  },
  {
    "id": "hgt",
    "name": "Hgt",
    "year": -27546,
    "date": "27,546 BCE"
  },
  {
    "id": "old-ahgt",
    "name": "Old ahgt",
    "year": -26333,
    "date": "26,333 BCE"
  },
  {
    "id": "south-ahgt",
    "name": "South ahgt",
    "year": -23183,
    "date": "23,183 BCE"
  },
  {
    "id": "tahgt",
    "name": "Tahgt",
    "year": -20564,
    "date": "20,564 BCE"
  },
  {
    "id": "hgkun",
    "name": "Hgkun",
    "year": -20116,
    "date": "20,116 BCE"
  },
  {
    "id": "south-hgkun",
    "name": "South Hgkun",
    "year": -18935,
    "date": "18,935 BCE"
  },
  {
    "id": "ankh",
    "name": "Ankh",
    "year": -17638,
    "date": "17,638 BCE"
  },
  {
    "id": "dhudash",
    "name": "Dhudaš",
    "year": -16893,
    "date": "16,893 BCE"
  },
  {
    "id": "brtks",
    "name": "Brtks",
    "year": -15477,
    "date": "15,477 BCE"
  },
  {
    "id": "south-brtks",
    "name": "South Brtks",
    "year": -13227,
    "date": "13,227 BCE"
  },
  {
    "id": "brutksus",
    "name": "Brutksus",
    "year": -11385,
    "date": "11,385 BCE"
  },
  {
    "id": "rtbs",
    "name": "Rtbs",
    "year": -9835,
    "date": "9,835 BCE"
  },
  {
    "id": "robtsuzs",
    "name": "Robtsuzs",
    "year": -9537,
    "date": "9,537 BCE"
  },
  {
    "id": "babfsut",
    "name": "Babfsut",
    "year": -9128,
    "date": "9,128 BCE"
  },
  {
    "id": "ghagst",
    "name": "Ghagst",
    "year": -8264,
    "date": "8,264 BCE"
  },
  {
    "id": "west-taba",
    "name": "West taba",
    "year": -7848,
    "date": "7,848 BCE"
  },
  {
    "id": "vgha",
    "name": "Vgha",
    "year": -6928,
    "date": "6,928 BCE"
  },
  {
    "id": "auts",
    "name": "Auts",
    "year": -6285,
    "date": "6,285 BCE"
  },
  {
    "id": "fthak",
    "name": "Fthak",
    "year": -5674,
    "date": "5,674 BCE"
  },
  {
    "id": "thukus",
    "name": "Thukus",
    "year": -4944,
    "date": "4,944 BCE"
  },
  {
    "id": "fskhus",
    "name": "Fskhus",
    "year": -4385,
    "date": "4,385 BCE"
  },
  {
    "id": "tunk",
    "name": "Tunk",
    "year": -3579,
    "date": "3,579 BCE"
  },
  {
    "id": "west-tunk",
    "name": "West Tunk",
    "year": -2194,
    "date": "2,194 BCE"
  },
  {
    "id": "kupantrk",
    "name": "Kupantrk",
    "year": -257,
    "date": "257 BCE"
  },
  {
    "id": "nutolk",
    "name": "Nutolk",
    "year": 573,
    "date": "573 CE"
  },
  {
    "id": "futolk",
    "name": "Futolk",
    "year": 1136,
    "date": "1,136 CE"
  },
  {
    "id": "utolk",
    "name": "Utolk",
    "year": 1513,
    "date": "1,513 CE"
  }
];
const nodes=[...baseLanguageNodes,...hankLineage.slice(1).map((n,i)=>({...n,parent:hankLineage[i].id}))];
