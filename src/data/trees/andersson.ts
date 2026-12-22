/* Generated from portraits.canvas.tsx Anderson records. Do not drop sourced people, places, or records. */
import type { FamilyTreeDataset } from "../types";

export const andersson: FamilyTreeDataset = {
  "meta": {
    "id": "andersson",
    "title": "Anderson Family Tree",
    "shortTitle": "Anderson",
    "subtitle": "Swedish grandparent branch",
    "status": "complete",
    "origin": "Ore parish, Dalarna · Alfta, Hälsingland · Fryksände, Värmland · Alberta",
    "summary": "An interactive record of Annie (Änny Maria) Andersson (b. 1912), daughter of Grot Erik Andersson (1862–1926) and Anna Karolina Eriksdotter (b. 1870): the Alfta twin birth, the Ore parish household, and the maternal line back through Erik Ersson and Greta Kajsa Sundberg to Elin Larsdotter in late-1500s Ore.",
    "dataFile": "src/data/trees/andersson.ts",
    "branches": [
      {
        "id": "anderson",
        "label": "Anderson (Swedish)",
        "color": "#3F5E78"
      }
    ],
    "anchorIds": [
      "grotErik",
      "annaKarolina"
    ],
    "childIds": [
      "annie"
    ],
    "defaultPersonId": "annie",
    "defaultSourceId": "annieBap",
    "defaultPlaceId": "ostanvik"
  },
  "people": [
    {
      "id": "annie",
      "name": "Annie (Änny / Enny Maria) Andersson Younggren",
      "short": "Annie",
      "branch": "anderson",
      "gen": -1,
      "tree": true,
      "lifespan": "b. 1912",
      "born": "15 July 1912, Östanvik, Ore församling, Kopparbergs län (Dalarna), Sweden",
      "parents": [
        "grotErik",
        "annaKarolina"
      ],
      "spouse": "franzR",
      "siblings": [
        "albinEdvard"
      ],
      "story": "Born Änny Maria Andersson on 15 July 1912 in the village of Östanvik in Ore parish, Dalarna, the daughter of the forest worker Grot Erik Andersson and Anna Karolina Eriksdotter. She was baptized in Ore on 8 November 1912 by the kyrkoherde Aug. Dalqvist; her godparents were Per Erik Andersson and his wife of Finsthögst, and Elin Maria and Klas Edvin Sundberg of Åsjöbo, her first cousins. The vaccination certificate of 1925 records her as Enny Maria Andersson. In Alberta she married Franz Raymond Younggren, son of Franz and Pauline.",
      "notes": [
        "Primary: birth and baptism certificate (issued 8 January 1953) and smallpox vaccination certificate, 22 August 1925, Furudal, Ore, by Dr. Olof Hagström, age 13.",
        "The name is written Änny Maria on the birth certificate and Enny Maria on the vaccination certificate; in Canada she was known as Annie Anderson.",
        "Her marriage to Franz Raymond Younggren is known from family records; its date and place have not yet been confirmed in an Alberta record.",
        "Her older brother Albin Edvard was born in 1892; other siblings born between 1893 and 1911 probably appear in Ore A I:18a fol. 37 and A II a:1a / 2a, which have not yet been read."
      ],
      "sources": [
        "annieBap",
        "annieVacc",
        "oreHfl18c"
      ],
      "places": [
        "ostanvik",
        "furudal"
      ]
    },
    {
      "id": "albinEdvard",
      "name": "Albin Edvard Eriksson (Andersson)",
      "short": "Albin Edvard",
      "branch": "anderson",
      "gen": -1,
      "tree": false,
      "lifespan": "b. 1892",
      "born": "14 February 1892, Ore församling, Dalarna, Sweden",
      "parents": [
        "grotErik",
        "annaKarolina"
      ],
      "siblings": [
        "annie"
      ],
      "story": "Annie's older brother, born 14 February 1892. He is recorded as the son (Sn. Albin Edvard, 92 14/2) in his parents' household on page 75 of the Ore household examination book A I:18c, before the family moved to fol. 37 of A I:18a later in 1892.",
      "notes": [
        "Primary: Ore husförhörslängd A I:18c p. 75."
      ],
      "sources": [
        "oreHfl18c"
      ],
      "places": [
        "asjobo"
      ]
    },
    {
      "id": "grotErik",
      "name": "Grot Erik Andersson (Anderson)",
      "short": "Grot Erik",
      "branch": "anderson",
      "gen": 0,
      "tree": true,
      "lifespan": "1862–1926",
      "born": "25 March 1862, Gundbo, Alfta församling, Gävleborgs län (Hälsingland), Sweden — twin of Anders",
      "died": "13 November 1926, Rocky Mountain House, Alberta (AB Death Index 1925–1929, reg. 406-659)",
      "parents": [
        "andersAnderssonAlfta",
        "saraLisaNorling"
      ],
      "spouse": "annaKarolina",
      "children": [
        "albinEdvard",
        "annie"
      ],
      "siblings": [
        "andersTwin"
      ],
      "story": "A twin, Erik was born on 25 March 1862 in Gundbo, Alfta parish in Hälsingland, son of the cottager (husman) Anders Andersson and Sara Lisa Norling. In 1891 he moved from Alfta to Ore, where he married Anna Karolina Eriksdotter on 26 July 1891 and took the local farm name (gårdsnamn) Grot. The couple lived first at Åsjöbo / Finsthögst in her father's household, where Erik worked as a labourer, and later at Östanvik, where he was a forest worker. In 1925 he sailed third class on the S/S Bergensfjord and was examined at Halifax on 8 September 1925. He died at Rocky Mountain House, Alberta, on 13 November 1926.",
      "notes": [
        "Primary: Alfta birth book C:7, Ore marriage book E I 1891 no. 7, Ore household book A I:18c p. 75, the 1925 immigration card, and the Alberta Death Index (ANDERSON GROTT ERIC).",
        "He was born in Alfta, not in Ore as might be assumed from the farm name Grot."
      ],
      "sources": [
        "alftaC7",
        "oreMarriage1891",
        "oreHfl18c",
        "grotImmCard",
        "annieBap",
        "abDeathGrot"
      ],
      "places": [
        "gundbo",
        "asjobo",
        "ostanvik",
        "rockymountain"
      ]
    },
    {
      "id": "andersTwin",
      "name": "Anders Andersson",
      "short": "Anders (twin)",
      "branch": "anderson",
      "gen": 0,
      "tree": false,
      "lifespan": "b. 1862",
      "born": "25 March 1862, Gundbo, Alfta församling, Hälsingland, Sweden — twin of Erik",
      "parents": [
        "andersAnderssonAlfta",
        "saraLisaNorling"
      ],
      "siblings": [
        "grotErik"
      ],
      "story": "Twin brother of Grot Erik, born with him on 25 March 1862 in Gundbo, Alfta, to Anders Andersson and Sara Lisa Norling.",
      "notes": [
        "Primary: Alfta birth book C:7, image 10."
      ],
      "sources": [
        "alftaC7"
      ],
      "places": [
        "gundbo"
      ]
    },
    {
      "id": "andersAnderssonAlfta",
      "name": "Anders Andersson",
      "short": "Anders (husman)",
      "branch": "anderson",
      "gen": 1,
      "tree": true,
      "lifespan": "fl. 1862",
      "spouse": "saraLisaNorling",
      "children": [
        "andersTwin",
        "grotErik"
      ],
      "story": "A cottager (husman) in Gundbo, Alfta parish, Hälsingland, and father of the twins Anders and Erik, born 25 March 1862.",
      "notes": [
        "Primary: Alfta birth book C:7. His birth date and birthplace are not yet known; Alfta A I:17 (1861–1865, Gundbo) is the next record to check."
      ],
      "sources": [
        "alftaC7"
      ],
      "places": [
        "gundbo"
      ]
    },
    {
      "id": "saraLisaNorling",
      "name": "Sara Lisa Norling",
      "short": "Sara Lisa",
      "branch": "anderson",
      "gen": 1,
      "tree": true,
      "lifespan": "fl. 1862",
      "spouse": "andersAnderssonAlfta",
      "children": [
        "andersTwin",
        "grotErik"
      ],
      "story": "Wife of the cottager Anders Andersson of Gundbo, Alfta, and mother of the twins Anders and Erik, born 25 March 1862.",
      "notes": [
        "Primary: Alfta birth book C:7. Norling is a non-patronymic family, soldier or craftsman's surname. Her birth date and birthplace are not yet known."
      ],
      "sources": [
        "alftaC7"
      ],
      "places": [
        "gundbo"
      ]
    },
    {
      "id": "annaKarolina",
      "name": "Anna Karolina Eriksdotter",
      "short": "Anna Karolina",
      "branch": "anderson",
      "gen": 0,
      "tree": true,
      "lifespan": "b. 1870",
      "born": "28 January 1870, Ore församling, Dalarna, Sweden",
      "parents": [
        "erikErsson1841",
        "gretaKajsa"
      ],
      "spouse": "grotErik",
      "children": [
        "albinEdvard",
        "annie"
      ],
      "siblings": [
        "mariaUlrika",
        "johanEmil",
        "johannaViktoria",
        "gustafLeonard",
        "hilmaKristina"
      ],
      "story": "Born 28 January 1870 in Ore, the eldest of the six children of the tenant farmer Erik Ersson and Greta Kajsa Sundberg. She grew up at Åsjöbo / Finsthögst, married Grot Erik Andersson on 26 July 1891, and by 1912 lived at Östanvik, where Annie was born.",
      "notes": [
        "Primary: Ore marriage book E I 1891 no. 7, Ore A I:18c p. 75, and Annie's birth certificate."
      ],
      "sources": [
        "oreMarriage1891",
        "oreHfl18c",
        "annieBap",
        "oreCong584"
      ],
      "places": [
        "asjobo",
        "korsasen",
        "ostanvik"
      ]
    },
    {
      "id": "mariaUlrika",
      "name": "Maria Ulrika Eriksson",
      "short": "Maria Ulrika",
      "branch": "anderson",
      "gen": 0,
      "tree": false,
      "lifespan": "b. 1875",
      "born": "15 August 1875, Ore församling, Dalarna, Sweden",
      "parents": [
        "erikErsson1841",
        "gretaKajsa"
      ],
      "story": "Sister of Anna Karolina, born 15 August 1875. She married Anders Johan Sundberg (born 1 June 1873, Voxna) on 29 September 1895 and lived at Åsjöbo, next to her parents. Her two eldest children, Elin Maria (born 26 January 1896) and Klas Edvin (born 31 March 1898), are the Elin and Edvin Sundberg of Åsjöbo named as Annie's godparents in 1912.",
      "notes": [
        "Primary: Ore församlingsbok A II a:1c p. 583, Åsjöbo."
      ],
      "sources": [
        "oreCong583",
        "annieBap"
      ],
      "places": [
        "asjobo"
      ]
    },
    {
      "id": "johanEmil",
      "name": "Johan Emil Eriksson",
      "short": "Johan Emil",
      "branch": "anderson",
      "gen": 0,
      "tree": false,
      "lifespan": "b. 1879",
      "born": "24 September 1879, Ore församling, Dalarna, Sweden",
      "parents": [
        "erikErsson1841",
        "gretaKajsa"
      ],
      "story": "Brother of Anna Karolina, born 24 September 1879; he married in 1903.",
      "notes": [
        "Primary: Ore församlingsbok A II a:1c p. 584."
      ],
      "sources": [
        "oreCong584"
      ],
      "places": [
        "asjobo"
      ]
    },
    {
      "id": "johannaViktoria",
      "name": "Johanna Vilhelmina Viktoria Eriksdotter",
      "short": "Johanna V. V.",
      "branch": "anderson",
      "gen": 0,
      "tree": false,
      "lifespan": "b. 1883",
      "born": "12 March 1883, Ore församling, Dalarna, Sweden",
      "parents": [
        "erikErsson1841",
        "gretaKajsa"
      ],
      "story": "Sister of Anna Karolina, born 12 March 1883.",
      "notes": [
        "Primary: Ore församlingsbok A II a:1c p. 584."
      ],
      "sources": [
        "oreCong584"
      ],
      "places": [
        "asjobo"
      ]
    },
    {
      "id": "gustafLeonard",
      "name": "Gustaf Leonard Eriksson",
      "short": "Gustaf Leonard",
      "branch": "anderson",
      "gen": 0,
      "tree": false,
      "lifespan": "1886–1904",
      "born": "14 January 1886, Ore församling, Dalarna, Sweden",
      "died": "11 December 1904, Åsjöbo, Ore",
      "parents": [
        "erikErsson1841",
        "gretaKajsa"
      ],
      "story": "Brother of Anna Karolina, born 14 January 1886. He died at Åsjöbo on 11 December 1904, aged 18.",
      "notes": [
        "Primary: Ore församlingsbok A II a:1c p. 584."
      ],
      "sources": [
        "oreCong584"
      ],
      "places": [
        "asjobo"
      ]
    },
    {
      "id": "hilmaKristina",
      "name": "Hilma Kristina Eriksdotter",
      "short": "Hilma Kristina",
      "branch": "anderson",
      "gen": 0,
      "tree": false,
      "lifespan": "b. 1889",
      "born": "4 April 1889, Ore församling, Dalarna, Sweden",
      "parents": [
        "erikErsson1841",
        "gretaKajsa"
      ],
      "story": "Youngest sister of Anna Karolina, born 4 April 1889. She married in 1907 and moved to page 586 of the congregation book on 23 June 1907.",
      "notes": [
        "Primary: Ore församlingsbok A II a:1c p. 584."
      ],
      "sources": [
        "oreCong584"
      ],
      "places": [
        "asjobo"
      ]
    },
    {
      "id": "erikErsson1841",
      "name": "Erik Ersson",
      "short": "Erik (arrendator)",
      "branch": "anderson",
      "gen": 1,
      "tree": true,
      "lifespan": "1841–1909",
      "born": "28 June 1841, Fryksände församling, Värmlands län, Sweden",
      "died": "19 August 1909, Åsjöbo, Ore församling, Dalarna",
      "spouse": "gretaKajsa",
      "children": [
        "annaKarolina",
        "mariaUlrika",
        "johanEmil",
        "johannaViktoria",
        "gustafLeonard",
        "hilmaKristina"
      ],
      "story": "Born 28 June 1841 in Fryksände parish, Värmland, Erik became a tenant farmer (arrendator) at Åsjöbo in Ore. He married Greta Kajsa Sundberg on 18 July 1869, and they had six children, including Annie's mother Anna Karolina. He died at Åsjöbo on 19 August 1909.",
      "notes": [
        "Primary: Ore församlingsbok A II a:1c p. 584, Åsjöbo.",
        "Not the same man as Blank Erik Ersson (born 14 December 1841, Östanvik, Ore; died 1915), WikiTree Ersson-2577.",
        "His parents in Värmland have not yet been traced; Fryksände C:5 / C:6 for June 1841 is the next record to check."
      ],
      "sources": [
        "oreCong584",
        "oreHfl18c"
      ],
      "places": [
        "fryksande",
        "asjobo"
      ]
    },
    {
      "id": "gretaKajsa",
      "name": "Greta Kajsa (Cajsa) Sundberg",
      "short": "Greta Kajsa",
      "branch": "anderson",
      "gen": 1,
      "tree": true,
      "lifespan": "1848–1929",
      "born": "9 September 1848, Korsåsen, Ore församling, Dalarna, Sweden",
      "died": "4 February 1929, Ore församling, Dalarna",
      "parents": [
        "andersErsson1800",
        "majaTungstrom"
      ],
      "spouse": "erikErsson1841",
      "children": [
        "annaKarolina",
        "mariaUlrika",
        "johanEmil",
        "johannaViktoria",
        "gustafLeonard",
        "hilmaKristina"
      ],
      "story": "Born 9 September 1848 at Korsåsen in Ore, Greta Kajsa married Erik Ersson on 18 July 1869 and raised six children at Åsjöbo. Widowed in 1909, she died on 4 February 1929.",
      "notes": [
        "Primary: birth date 9 September 1848, Ore, in Ore A II a:1c p. 584; the village Korsåsen and her death date come from WikiTree (secondary).",
        "Her neighbour at Åsjöbo, Anders Gustaf Sundberg (born 25 October 1847, Voxna), was probably her brother."
      ],
      "sources": [
        "oreCong584",
        "oreCong583",
        "wikitreeSundberg"
      ],
      "places": [
        "korsasen",
        "asjobo"
      ]
    },
    {
      "id": "andersErsson1800",
      "name": "Anders Ersson",
      "short": "Anders Ersson",
      "branch": "anderson",
      "gen": 2,
      "tree": true,
      "lifespan": "1800–1887",
      "born": "11 May 1800, Ore församling, Dalarna, Sweden",
      "died": "31 December 1887, Finsthögst, Ore",
      "parents": [
        "erikErsson1758",
        "lisaErsdotter"
      ],
      "spouse": "majaTungstrom",
      "children": [
        "gretaKajsa"
      ],
      "story": "Father of Greta Kajsa Sundberg, born 11 May 1800 in Ore. He died at Finsthögst on 31 December 1887.",
      "notes": [
        "Secondary: WikiTree, citing Ore household books and Sveriges dödbok; the parish scans have not yet been checked."
      ],
      "sources": [
        "wikitreeSundberg"
      ],
      "places": [
        "korsasen"
      ]
    },
    {
      "id": "majaTungstrom",
      "name": "Maja Tungström (or Ljungström)",
      "short": "Maja Tungström",
      "branch": "anderson",
      "gen": 2,
      "tree": true,
      "lifespan": "dates unknown",
      "spouse": "andersErsson1800",
      "children": [
        "gretaKajsa"
      ],
      "story": "Wife of Anders Ersson (1800–1887) and mother of Greta Kajsa Sundberg. Her surname is recorded as Tungström or Ljungström.",
      "notes": [
        "Secondary: WikiTree. Her birth date and parish are not yet known; the Sundberg family's links to Voxna suggest she may have come from there."
      ],
      "sources": [
        "wikitreeSundberg"
      ],
      "places": [
        "korsasen"
      ]
    },
    {
      "id": "erikErsson1758",
      "name": "Erik Ersson",
      "short": "Erik Ersson",
      "branch": "anderson",
      "gen": 3,
      "tree": true,
      "lifespan": "1758–1832",
      "born": "17 October 1758, Dalbyn, Ore församling, Dalarna, Sweden",
      "died": "22 February 1832, Dalbyn, Ore",
      "parents": [
        "stahle",
        "britaAndersdotter1722"
      ],
      "spouse": "lisaErsdotter",
      "children": [
        "andersErsson1800"
      ],
      "story": "Born 17 October 1758 at Dalbyn in Ore, son of the soldier Erik Andersson Ståhle and Brita Andersdotter. He married Lisa Ersdotter and died at Dalbyn on 22 February 1832.",
      "notes": [
        "Secondary: WikiTree and lobel.se, citing Ore Hfl AI:5."
      ],
      "sources": [
        "lobelErik1758",
        "wikitreeSundberg",
        "lobelStahle"
      ],
      "places": [
        "dalbyn"
      ]
    },
    {
      "id": "lisaErsdotter",
      "name": "Lisa Ersdotter",
      "short": "Lisa Ersdotter",
      "branch": "anderson",
      "gen": 3,
      "tree": true,
      "lifespan": "dates unknown",
      "spouse": "erikErsson1758",
      "children": [
        "andersErsson1800"
      ],
      "story": "Wife of Erik Ersson (1758–1832) of Dalbyn, Ore, and mother of Anders Ersson (1800–1887).",
      "notes": [
        "Secondary: WikiTree."
      ],
      "sources": [
        "wikitreeSundberg"
      ],
      "places": [
        "dalbyn"
      ]
    },
    {
      "id": "stahle",
      "name": "Erik Andersson Ståhle",
      "short": "E. Ståhle",
      "branch": "anderson",
      "gen": 4,
      "tree": true,
      "lifespan": "1722–1790",
      "born": "12 December 1722, Dalbyn, Ore församling, Dalarna, Sweden",
      "died": "20 November 1790, Dalbyn, Ore (old-age infirmity); buried 28 November 1790",
      "parents": [
        "patsAnders",
        "annaMickelsdotter"
      ],
      "spouse": "britaAndersdotter1722",
      "children": [
        "erikErsson1758"
      ],
      "story": "A soldier (soldat) living at Dalbyn No. 14 in Ore, born 12 December 1722, son of Päts Anders Andersson and Anna Mickelsdotter. He married Brita Andersdotter in 1744. Their known children were Kerstin (1746–1747), Anders (born 1748), Anna (born 1755) and Erik (born 1758). He died at Dalbyn on 20 November 1790.",
      "notes": [
        "Secondary: lobel.se, citing Ore C:1, Hfl AI:4 and FI:1."
      ],
      "sources": [
        "lobelStahle"
      ],
      "places": [
        "dalbyn"
      ]
    },
    {
      "id": "britaAndersdotter1722",
      "name": "Brita Andersdotter",
      "short": "Brita Andersdr",
      "branch": "anderson",
      "gen": 4,
      "tree": true,
      "lifespan": "1722–1806",
      "born": "21 January 1722, Ore församling, Dalarna, Sweden",
      "died": "13 January 1806, Dalbyn, Ore",
      "parents": [
        "holAnders",
        "kerstinErsdotter"
      ],
      "spouse": "stahle",
      "children": [
        "erikErsson1758"
      ],
      "story": "Born 21 January 1722 in Ore, daughter of the shoemaker Hol Anders Ersson and Kerstin Ersdotter. She married the soldier Erik Andersson Ståhle in 1744 and died at Dalbyn on 13 January 1806.",
      "notes": [
        "Secondary: lobel.se and WikiTree."
      ],
      "sources": [
        "lobelBrita1722",
        "wikitreeSundberg"
      ],
      "places": [
        "dalbyn"
      ]
    },
    {
      "id": "patsAnders",
      "name": "Päts Anders Andersson",
      "short": "Päts Anders",
      "branch": "anderson",
      "gen": 5,
      "tree": true,
      "lifespan": "1697–1744",
      "born": "26 July 1697, Ore församling, Dalarna, Sweden",
      "died": "1744, Ore församling",
      "spouse": "annaMickelsdotter",
      "children": [
        "stahle"
      ],
      "story": "Of Dalbyn No. 16 in Ore, born 26 July 1697, father of the soldier Erik Andersson Ståhle. He died in 1744.",
      "notes": [
        "Secondary: lobel.se, citing Ore Hfl AI:2 and AI:3. His parents are not yet traced."
      ],
      "sources": [
        "lobelPats"
      ],
      "places": [
        "dalbyn"
      ]
    },
    {
      "id": "annaMickelsdotter",
      "name": "Anna Mickelsdotter",
      "short": "Anna Mickelsdr",
      "branch": "anderson",
      "gen": 5,
      "tree": true,
      "lifespan": "b. 1689",
      "born": "21 April 1689, Ore församling, Dalarna, Sweden",
      "parents": [
        "ruckMickel",
        "britaMatsdotter"
      ],
      "spouse": "patsAnders",
      "children": [
        "stahle"
      ],
      "story": "Born 21 April 1689 in Ore, daughter of the lay judge Ruck Mickel Ersson and Brita Matsdotter, and wife of Päts Anders Andersson.",
      "notes": [
        "Secondary: lobel.se, citing Ore Hfl AI:2."
      ],
      "sources": [
        "lobelAnnaMickels",
        "lobelPats"
      ],
      "places": [
        "dalbyn"
      ]
    },
    {
      "id": "holAnders",
      "name": "Hol Anders Ersson",
      "short": "Hol Anders",
      "branch": "anderson",
      "gen": 5,
      "tree": true,
      "lifespan": "1685–1771",
      "born": "15 March 1685, Dalbyn, Ore församling, Dalarna, Sweden",
      "died": "20 February 1771, Dalbyn, Ore",
      "parents": [
        "martsErik",
        "britaOlsdotter"
      ],
      "spouse": "kerstinErsdotter",
      "children": [
        "britaAndersdotter1722"
      ],
      "story": "A shoemaker (skomakare) at Dalbyn, born 15 March 1685, son of Mårts Erik Andersson and Brita Olsdotter. He married Kerstin Ersdotter in 1712 and died at Dalbyn on 20 February 1771.",
      "notes": [
        "Secondary: lobel.se."
      ],
      "sources": [
        "lobelHol"
      ],
      "places": [
        "dalbyn"
      ]
    },
    {
      "id": "kerstinErsdotter",
      "name": "Kerstin Ersdotter",
      "short": "Kerstin Ersdr",
      "branch": "anderson",
      "gen": 5,
      "tree": true,
      "lifespan": "1684–1765",
      "born": "28 September 1684, Ore församling, Dalarna, Sweden",
      "died": "31 March 1765, Dalbyn, Ore",
      "parents": [
        "finnErikGlad",
        "kerstinGudmunds"
      ],
      "spouse": "holAnders",
      "children": [
        "britaAndersdotter1722"
      ],
      "story": "Born 28 September 1684 in Ore, daughter of Finn Erik Olsson Glad and Kerstin Gudmundsdotter. She married Hol Anders Ersson in 1712 and died at Dalbyn on 31 March 1765.",
      "notes": [
        "Secondary: lobel.se and WikiTree."
      ],
      "sources": [
        "lobelHol",
        "wikitreeSundberg"
      ],
      "places": [
        "dalbyn"
      ]
    },
    {
      "id": "ruckMickel",
      "name": "Ruck Mickel Ersson",
      "short": "Ruck Mickel",
      "branch": "anderson",
      "gen": 6,
      "tree": true,
      "lifespan": "1660–1727",
      "born": "1660, Ore församling, Dalarna, Sweden",
      "died": "2 October 1727, Ore församling",
      "spouse": "britaMatsdotter",
      "children": [
        "annaMickelsdotter"
      ],
      "story": "A nämndeman, or lay judge of the district court, living at Dalbyn No. 14 in Ore. Born in 1660, he died on 2 October 1727.",
      "notes": [
        "Secondary: lobel.se, citing Ore Hfl AI:2."
      ],
      "sources": [
        "lobelRuck"
      ],
      "places": [
        "dalbyn"
      ]
    },
    {
      "id": "britaMatsdotter",
      "name": "Brita Matsdotter",
      "short": "Brita Matsdr",
      "branch": "anderson",
      "gen": 6,
      "tree": true,
      "lifespan": "d. 1699",
      "died": "3 July 1699, Dalbyn, Ore församling, Dalarna",
      "spouse": "ruckMickel",
      "children": [
        "annaMickelsdotter"
      ],
      "story": "Wife of the lay judge Ruck Mickel Ersson. She died at Dalbyn on 3 July 1699.",
      "notes": [
        "Secondary: lobel.se, citing Ore Hfl AI:1."
      ],
      "sources": [
        "lobelBritaMats"
      ],
      "places": [
        "dalbyn"
      ]
    },
    {
      "id": "martsErik",
      "name": "Mårts Erik Andersson",
      "short": "Mårts Erik",
      "branch": "anderson",
      "gen": 6,
      "tree": true,
      "lifespan": "1658–1692",
      "born": "1658, Ore församling, Dalarna, Sweden",
      "died": "9 February 1692, Ore församling",
      "spouse": "britaOlsdotter",
      "children": [
        "holAnders"
      ],
      "story": "Of Dalbyn No. 8 in Ore, born in 1658 (aged 34 at death). He died on 9 February 1692.",
      "notes": [
        "Secondary: lobel.se, citing Ore Hfl AI:1."
      ],
      "sources": [
        "lobelMarts"
      ],
      "places": [
        "dalbyn"
      ]
    },
    {
      "id": "britaOlsdotter",
      "name": "Brita Olsdotter (also Jonsdotter)",
      "short": "Brita Olsdr",
      "branch": "anderson",
      "gen": 6,
      "tree": true,
      "lifespan": "c. 1659–1724",
      "born": "c. 1659, Ore församling, Dalarna, Sweden",
      "died": "4 April 1724, Ore församling",
      "spouse": "martsErik",
      "children": [
        "holAnders"
      ],
      "story": "Wife of Mårts Erik Andersson and mother of Hol Anders Ersson. She died on 4 April 1724.",
      "notes": [
        "Secondary: lobel.se, citing Ore Hfl AI:1 and AI:2; recorded as Jonsdotter in Hfl AI:1.",
        "lobel.se prints her birth as 1759, a digit transposition for 1659: her husband was born in 1658 and their son in 1685."
      ],
      "sources": [
        "lobelBritaOls"
      ],
      "places": [
        "dalbyn"
      ]
    },
    {
      "id": "finnErikGlad",
      "name": "Finn Erik Olsson Glad",
      "short": "Finn E. Glad",
      "branch": "anderson",
      "gen": 6,
      "tree": true,
      "lifespan": "c. 1647/1663–1697/1705",
      "born": "c. 1647–1663, Dalen, Ore församling, Dalarna, Sweden",
      "died": "1697–1705, Ore församling",
      "parents": [
        "finnOlof",
        "annaAndersdotterFinn"
      ],
      "spouse": "kerstinGudmunds",
      "children": [
        "kerstinErsdotter"
      ],
      "story": "Of Dalen in Ore, son of Finn Olof Ersson and Anna Andersdotter. He married Kerstin Gudmundsdotter on 19 May 1681.",
      "notes": [
        "Secondary, with conflicting dates: lobel.se gives 1647–1697, while WikiTree Olsson-4934 gives about 1663–1705 (married 1681 aged 18). Both cite Ore A I:1 (1690–1709); checking A I:1 nos. 28 and 30 directly should settle it."
      ],
      "sources": [
        "lobelFinn",
        "wikitreeGlad"
      ],
      "places": [
        "dalbyn"
      ]
    },
    {
      "id": "kerstinGudmunds",
      "name": "Kerstin Gudmundsdotter",
      "short": "Kerstin Gudm.",
      "branch": "anderson",
      "gen": 6,
      "tree": true,
      "lifespan": "c. 1653–1732",
      "born": "c. 1653, Ore församling, Dalarna, Sweden",
      "died": "1732, Ore församling",
      "spouse": "finnErikGlad",
      "children": [
        "kerstinErsdotter"
      ],
      "story": "Born about 1653 in Ore, she married Finn Erik Olsson Glad on 19 May 1681 and died in 1732.",
      "notes": [
        "Secondary: lobel.se and WikiTree."
      ],
      "sources": [
        "lobelFinn",
        "wikitreeGlad"
      ],
      "places": [
        "dalbyn"
      ]
    },
    {
      "id": "finnOlof",
      "name": "Finn Olof Ersson",
      "short": "Finn Olof",
      "branch": "anderson",
      "gen": 7,
      "tree": true,
      "lifespan": "c. 1630–after 1669",
      "born": "c. 1630, Ore församling, Dalarna, Sweden",
      "died": "after 1669, Ore församling",
      "spouse": "annaAndersdotterFinn",
      "children": [
        "finnErikGlad"
      ],
      "story": "Of Dalen in Ore, born about 1630, father of Finn Erik Olsson Glad. He was still living after 1669.",
      "notes": [
        "Secondary: lobel.se and WikiTree."
      ],
      "sources": [
        "lobelFinn",
        "wikitreeGlad"
      ],
      "places": [
        "dalbyn"
      ]
    },
    {
      "id": "annaAndersdotterFinn",
      "name": "Anna Andersdotter",
      "short": "Anna Andersdr",
      "branch": "anderson",
      "gen": 7,
      "tree": true,
      "lifespan": "c. 1617/1632–1694/1701",
      "born": "c. 1617–1632, Ore församling, Dalarna, Sweden",
      "died": "1694–1701, Ore församling",
      "parents": [
        "elinLarsdotter"
      ],
      "spouse": "finnOlof",
      "children": [
        "finnErikGlad"
      ],
      "story": "Wife of Finn Olof Ersson of Dalen, Ore, and daughter of Elin Larsdotter.",
      "notes": [
        "Secondary, with conflicting dates: lobel.se gives 1617–1694, WikiTree gives about 1632–1701."
      ],
      "sources": [
        "lobelFinn",
        "wikitreeGlad"
      ],
      "places": [
        "dalbyn"
      ]
    },
    {
      "id": "elinLarsdotter",
      "name": "Elin Larsdotter",
      "short": "Elin Larsdr",
      "branch": "anderson",
      "gen": 8,
      "tree": true,
      "lifespan": "c. 1590s–1610s–1669",
      "born": "c. 1590s–1610s, Ore församling, Dalarna, Sweden",
      "died": "30 May 1669, Ore församling",
      "children": [
        "annaAndersdotterFinn"
      ],
      "story": "Mother of Anna Andersdotter and the earliest known ancestor of Annie's Swedish family, born in Ore in the late 1500s or early 1600s. She died on 30 May 1669.",
      "notes": [
        "Secondary: lobel.se and WikiTree. The 1600s tax rolls (mantalslängder) may push this line further back into the 1500s."
      ],
      "sources": [
        "lobelFinn",
        "wikitreeGlad"
      ],
      "places": [
        "dalbyn"
      ]
    }
  ],
  "sources": [
    {
      "id": "annieBap",
      "title": "Birth and baptism certificate of Änny Maria Andersson",
      "kind": "Primary · Church certificate (birth & baptism)",
      "repo": "Ore församling, Dalarna; family certificate issued 8 January 1953",
      "date": "15 July 1912",
      "place": "ostanvik",
      "people": [
        "annie",
        "grotErik",
        "annaKarolina",
        "mariaUlrika"
      ],
      "facts": [
        "Änny Maria, born 15 July 1912 at Östanvik, Ore församling",
        "Baptized 8 November 1912 by kyrkoherde Aug. Dalqvist",
        "Parents: Grot Erik Andersson, forest worker, and Anna Karolina Eriksdotter",
        "Godparents: Per Erik Andersson and wife (Finsthögst); Elin and Edvin Sundberg (Åsjöbo)"
      ]
    },
    {
      "id": "annieVacc",
      "title": "Smallpox vaccination certificate of Enny Maria Andersson",
      "kind": "Primary · Vaccination certificate",
      "repo": "Furudal, Ore socken; family certificate",
      "date": "22 August 1925",
      "place": "furudal",
      "people": [
        "annie"
      ],
      "facts": [
        "Enny Maria Andersson, age 13",
        "Vaccinated 22 August 1925 at Furudal, Ore socken, by Dr. Olof Hagström"
      ]
    },
    {
      "id": "grotImmCard",
      "title": "Immigration identification card of Grot Erik Anderson, S/S Bergensfjord",
      "kind": "Primary · Immigration card",
      "repo": "Third class card; Halifax civil examination",
      "date": "8 September 1925",
      "place": "rockymountain",
      "people": [
        "grotErik"
      ],
      "facts": [
        "Anderson, Grot Erik, third class passenger on the S/S Bergensfjord",
        "Halifax civil examination stamp 8 September 1925"
      ]
    },
    {
      "id": "alftaC7",
      "title": "Alfta birth book C:7: twin births of Anders and Erik",
      "kind": "Primary · Church book (births)",
      "repo": "Riksarkivet, Alfta kyrkoarkiv SE/HLA/1010001/C/7 (1861–1868), image 10",
      "date": "25 March 1862",
      "href": "https://lbiiif.riksarkivet.se/arkis!A0017403_00010/full/3200,/0/default.jpg",
      "place": "gundbo",
      "people": [
        "grotErik",
        "andersTwin",
        "andersAnderssonAlfta",
        "saraLisaNorling"
      ],
      "facts": [
        "Twins Anders and Erik born 25 March 1862 in Gundbo, Alfta",
        "Parents: husman Anders Andersson and Sara Lisa Norling"
      ]
    },
    {
      "id": "oreMarriage1891",
      "title": "Marriage of Erik Andersson and Anna Karolina Eriksdotter, Ore",
      "kind": "Primary · Church book (marriage)",
      "repo": "Riksarkivet, Ore kyrkoarkiv SE/ULA/12224/E I (1891), no. 7",
      "date": "26 July 1891",
      "place": "asjobo",
      "people": [
        "grotErik",
        "annaKarolina"
      ],
      "facts": [
        "Married 26 July 1891, Ore församling, marriage no. 7"
      ]
    },
    {
      "id": "oreHfl18c",
      "title": "Ore household examination book A I:18c, page 75",
      "kind": "Primary · Church book (household examination)",
      "repo": "Riksarkivet, Ore kyrkoarkiv SE/ULA/12224/A I/18c (1891–1899), p. 75, image 90",
      "date": "1891–1892",
      "place": "asjobo",
      "people": [
        "grotErik",
        "annaKarolina",
        "albinEdvard",
        "erikErsson1841",
        "annie"
      ],
      "facts": [
        "Erik Andersson, born 25 March 1862, Alfta, Gävleborgs län; moved from Alfta 1891",
        "Son-in-law (mågen), labourer (arbetaren), in his father-in-law's household",
        "Anna Karolina Eriksdotter, born 28 January 1870",
        "Son Albin Edvard, born 14 February 1892",
        "Family moved to fol. 37 of A I:18a in 1892"
      ]
    },
    {
      "id": "oreCong584",
      "title": "Ore congregation book A II a:1c, page 584, Åsjöbo",
      "kind": "Primary · Church book (congregation)",
      "repo": "Riksarkivet, Ore kyrkoarkiv SE/ULA/12224/A II a/1c (1900–1910), p. 584, image 107",
      "date": "1900–1910",
      "place": "asjobo",
      "people": [
        "erikErsson1841",
        "gretaKajsa",
        "annaKarolina",
        "johanEmil",
        "johannaViktoria",
        "gustafLeonard",
        "hilmaKristina"
      ],
      "facts": [
        "Erik Ersson, arrendator, born 28 June 1841, Fryksände, Värmlands län; died 19 August 1909",
        "Greta Kajsa Sundberg, born 9 September 1848, Ore; married 18 July 1869",
        "Children Johan Emil (b. 1879), Johanna Vilhelmina Viktoria (b. 1883), Gustaf Leonard (b. 1886, d. 11 December 1904), Hilma Kristina (b. 1889)"
      ]
    },
    {
      "id": "oreCong583",
      "title": "Ore congregation book A II a:1c, page 583, Åsjöbo",
      "kind": "Primary · Church book (congregation)",
      "repo": "Riksarkivet, Ore kyrkoarkiv SE/ULA/12224/A II a/1c (1900–1910), p. 583, image 106",
      "date": "1900–1910",
      "place": "asjobo",
      "people": [
        "mariaUlrika",
        "gretaKajsa",
        "annie"
      ],
      "facts": [
        "Anders Gustaf Sundberg, arrendator, born 25 October 1847, Voxna",
        "His son Anders Johan Sundberg (b. 1 June 1873, Voxna) and wife Maria Ulrika Eriksson (b. 15 August 1875, Ore)",
        "Their children Elin Maria (b. 26 January 1896) and Klas Edvin (b. 31 March 1898), Annie's godparents"
      ]
    },
    {
      "id": "abDeathGrot",
      "title": "Alberta Death Index 1925–1929: Anderson, Grott Eric",
      "kind": "Primary · Death index",
      "repo": "Provincial Archives of Alberta",
      "date": "13 November 1926",
      "place": "rockymountain",
      "people": [
        "grotErik"
      ],
      "facts": [
        "ANDERSON GROTT ERIC, male",
        "Died 13 November 1926 at Rocky Mountain (Rocky Mountain House), Alberta",
        "Registration no. 406-659"
      ]
    },
    {
      "id": "wikitreeSundberg",
      "title": "WikiTree profiles: Greta Cajsa Sundberg, Anders Ersson and Kerstin Ersdotter",
      "kind": "Secondary · Compiled genealogy profile",
      "repo": "WikiTree, citing Ore AI:16c, AI:17c, AI:18c, AIIa:1c and Sveriges dödbok",
      "date": "1684–1929",
      "place": "korsasen",
      "people": [
        "gretaKajsa",
        "andersErsson1800",
        "majaTungstrom",
        "erikErsson1758",
        "lisaErsdotter",
        "britaAndersdotter1722",
        "kerstinErsdotter"
      ],
      "facts": [
        "Greta Kajsa Sundberg born at Korsåsen; died 4 February 1929",
        "Anders Ersson born 11 May 1800, died 31 December 1887 at Finsthögst; wife Maja Tungström / Ljungström",
        "Erik Ersson born 17 October 1758, died 22 February 1832, Dalbyn; wife Lisa Ersdotter"
      ]
    },
    {
      "id": "lobelErik1758",
      "title": "Antavla: Erik Ersson (1758–1832)",
      "kind": "Secondary · Compiled pedigree",
      "repo": "lobel.se, citing Ore AI:5",
      "date": "1758–1832",
      "href": "https://www.lobel.se/Antavla/0007/8540.htm",
      "place": "dalbyn",
      "people": [
        "erikErsson1758"
      ],
      "facts": [
        "Born 17 October 1758, Ore"
      ]
    },
    {
      "id": "lobelStahle",
      "title": "Antavla: Erik Andersson Ståhle (1722–1790)",
      "kind": "Secondary · Compiled pedigree",
      "repo": "lobel.se, citing Ore C:1, AI:4, FI:1",
      "date": "1722–1790",
      "href": "https://www.lobel.se/Antavla/0005/6412.htm",
      "place": "dalbyn",
      "people": [
        "stahle",
        "erikErsson1758",
        "patsAnders",
        "annaMickelsdotter"
      ],
      "facts": [
        "Born 12 December 1722, Dalbyn; soldier at Dalbyn No. 14",
        "Married 1744; died 20 November 1790, buried 28 November 1790",
        "Children Kerstin (1746–1747), Anders (b. 1748), Anna (b. 1755), Erik (b. 1758)"
      ]
    },
    {
      "id": "lobelBrita1722",
      "title": "Antavla: Brita Andersdotter (1722–1806)",
      "kind": "Secondary · Compiled pedigree",
      "repo": "lobel.se",
      "date": "1722–1806",
      "href": "https://www.lobel.se/Antavla/0005/6224.htm",
      "place": "dalbyn",
      "people": [
        "britaAndersdotter1722",
        "holAnders",
        "kerstinErsdotter"
      ],
      "facts": [
        "Born 21 January 1722, Ore; died 13 January 1806, Dalbyn"
      ]
    },
    {
      "id": "lobelPats",
      "title": "Antavla: Päts Anders Andersson (1697–1744)",
      "kind": "Secondary · Compiled pedigree",
      "repo": "lobel.se, citing Ore AI:2, AI:3",
      "date": "1697–1744",
      "href": "https://www.lobel.se/Antavla/0005/6319.htm",
      "place": "dalbyn",
      "people": [
        "patsAnders",
        "stahle"
      ],
      "facts": [
        "Born 26 July 1697, Ore; Dalbyn No. 16; died 1744"
      ]
    },
    {
      "id": "lobelAnnaMickels",
      "title": "Antavla: Anna Mickelsdotter (b. 1689)",
      "kind": "Secondary · Compiled pedigree",
      "repo": "lobel.se, citing Ore AI:2",
      "date": "1689",
      "href": "https://www.lobel.se/Antavla/0007/8679.htm",
      "place": "dalbyn",
      "people": [
        "annaMickelsdotter",
        "ruckMickel"
      ],
      "facts": [
        "Born 21 April 1689, Ore"
      ]
    },
    {
      "id": "lobelHol",
      "title": "Antavla: Hol Anders Ersson (1685–1771)",
      "kind": "Secondary · Compiled pedigree",
      "repo": "lobel.se",
      "date": "1685–1771",
      "href": "https://www.lobel.se/Antavla/0005/6207.htm",
      "place": "dalbyn",
      "people": [
        "holAnders",
        "kerstinErsdotter",
        "britaAndersdotter1722"
      ],
      "facts": [
        "Shoemaker, born 15 March 1685, Dalbyn; married 1712; died 20 February 1771",
        "Kerstin Ersdotter born 28 September 1684, died 31 March 1765"
      ]
    },
    {
      "id": "lobelRuck",
      "title": "Antavla: Ruck Mickel Ersson (1660–1727)",
      "kind": "Secondary · Compiled pedigree",
      "repo": "lobel.se, citing Ore AI:2",
      "date": "1660–1727",
      "href": "https://www.lobel.se/Antavla/0007/8675.htm",
      "place": "dalbyn",
      "people": [
        "ruckMickel",
        "annaMickelsdotter"
      ],
      "facts": [
        "Nämndeman at Dalbyn No. 14; born 1660; died 2 October 1727"
      ]
    },
    {
      "id": "lobelBritaMats",
      "title": "Antavla: Brita Matsdotter (d. 1699)",
      "kind": "Secondary · Compiled pedigree",
      "repo": "lobel.se, citing Ore AI:1",
      "date": "1699",
      "href": "https://www.lobel.se/Antavla/0007/8678.htm",
      "place": "dalbyn",
      "people": [
        "britaMatsdotter",
        "ruckMickel"
      ],
      "facts": [
        "Died 3 July 1699, Dalbyn"
      ]
    },
    {
      "id": "lobelMarts",
      "title": "Antavla: Mårts Erik Andersson (1658–1692)",
      "kind": "Secondary · Compiled pedigree",
      "repo": "lobel.se, citing Ore AI:1",
      "date": "1658–1692",
      "href": "https://www.lobel.se/Antavla/0008/9826.htm",
      "place": "dalbyn",
      "people": [
        "martsErik",
        "holAnders"
      ],
      "facts": [
        "Born 1658; Dalbyn No. 8; died 9 February 1692"
      ]
    },
    {
      "id": "lobelBritaOls",
      "title": "Antavla: Brita Olsdotter / Jonsdotter (c. 1659–1724)",
      "kind": "Secondary · Compiled pedigree",
      "repo": "lobel.se, citing Ore AI:1, AI:2",
      "date": "c. 1659–1724",
      "href": "https://www.lobel.se/Antavla/0008/9827.htm",
      "place": "dalbyn",
      "people": [
        "britaOlsdotter",
        "martsErik"
      ],
      "facts": [
        "Died 4 April 1724",
        "Prints birth year 1759, a typo for 1659"
      ]
    },
    {
      "id": "lobelFinn",
      "title": "Antavla: the Finn / Glad family of Dalen, Ore",
      "kind": "Secondary · Compiled pedigree",
      "repo": "lobel.se (0003/2642, 2643, 3483, 3484, 3486)",
      "date": "1600s–1732",
      "href": "https://www.lobel.se/Antavla/0003/2643.htm",
      "place": "dalbyn",
      "people": [
        "finnErikGlad",
        "kerstinGudmunds",
        "finnOlof",
        "annaAndersdotterFinn",
        "elinLarsdotter"
      ],
      "facts": [
        "Finn Erik Olsson Glad 1647–1697; Kerstin Gudmundsdotter c. 1653–1732",
        "Finn Olof Ersson born c. 1630; Anna Andersdotter 1617–1694",
        "Elin Larsdotter died 30 May 1669"
      ]
    },
    {
      "id": "wikitreeGlad",
      "title": "WikiTree Olsson-4934: Finn Erik Olsson Glad",
      "kind": "Secondary · Compiled genealogy profile",
      "repo": "WikiTree, citing Ore SE/ULA/12224/A I/1 (1690–1709) nos. 28 & 30",
      "date": "1600s–1705",
      "href": "https://www.wikitree.com/wiki/Olsson-4934",
      "place": "dalbyn",
      "people": [
        "finnErikGlad",
        "kerstinGudmunds",
        "finnOlof",
        "annaAndersdotterFinn",
        "elinLarsdotter"
      ],
      "facts": [
        "Finn Erik Olsson Glad about 1663–1705; married 19 May 1681",
        "Anna Andersdotter about 1632–1701",
        "Elin Larsdotter died 30 May 1669"
      ]
    }
  ],
  "places": [
    {
      "id": "ostanvik",
      "name": "Östanvik (Ore)",
      "region": "Dalarna, Sweden",
      "lat": 61.1667,
      "lng": 15.2167,
      "era": "1912–1925",
      "eras": [
        "1900"
      ],
      "text": "Village on the eastern shore of Lake Oresjön; home of Grot Erik Andersson and Anna Karolina Eriksdotter and birthplace of Annie in 1912.",
      "people": [
        "annie",
        "grotErik",
        "annaKarolina"
      ]
    },
    {
      "id": "asjobo",
      "name": "Åsjöbo (Åssjöbo), Ore",
      "region": "Dalarna, Sweden",
      "lat": 61.2667,
      "lng": 15.45,
      "era": "1869–1912",
      "eras": [
        "1800",
        "1900"
      ],
      "text": "Forest hamlet in Ore; home of the tenant farmer Erik Ersson and Greta Kajsa Sundberg, of their daughter Anna Karolina and her husband Grot Erik in 1891–1892, and of Maria Ulrika Eriksson and Anders Johan Sundberg, parents of Annie's godparents.",
      "people": [
        "erikErsson1841",
        "gretaKajsa",
        "annaKarolina",
        "grotErik",
        "albinEdvard",
        "mariaUlrika",
        "johanEmil",
        "johannaViktoria",
        "gustafLeonard",
        "hilmaKristina"
      ]
    },
    {
      "id": "korsasen",
      "name": "Korsåsen & Finsthögst (Ore)",
      "region": "Dalarna, Sweden",
      "lat": 61.32,
      "lng": 15.44,
      "era": "1800–1887",
      "eras": [
        "1800"
      ],
      "text": "Neighbouring villages in northern Ore. Greta Kajsa Sundberg was born at Korsåsen in 1848, and her father Anders Ersson died at Finsthögst in 1887; Annie's godparents Per Erik Andersson and his wife lived at Finsthögst in 1912.",
      "people": [
        "gretaKajsa",
        "andersErsson1800",
        "majaTungstrom",
        "annaKarolina"
      ]
    },
    {
      "id": "dalbyn",
      "name": "Dalbyn & Dalen (Ore)",
      "region": "Dalarna, Sweden",
      "lat": 61.1167,
      "lng": 15.15,
      "era": "c. 1600–1832",
      "eras": [
        "1600",
        "1700",
        "1800"
      ],
      "text": "Dalbyn, the principal historic village of Ore parish, was home of the Ståhle, Päts, Ruck, Hol and Mårts farms (Dalbyn Nos. 8, 14, 16) from the 1650s to the 1830s; nearby Dalen was home of Finn Olof Ersson and Finn Erik Olsson Glad.",
      "people": [
        "erikErsson1758",
        "lisaErsdotter",
        "stahle",
        "britaAndersdotter1722",
        "patsAnders",
        "annaMickelsdotter",
        "holAnders",
        "kerstinErsdotter",
        "ruckMickel",
        "britaMatsdotter",
        "martsErik",
        "britaOlsdotter",
        "finnErikGlad",
        "kerstinGudmunds",
        "finnOlof",
        "annaAndersdotterFinn",
        "elinLarsdotter"
      ]
    },
    {
      "id": "furudal",
      "name": "Furudal (Ore)",
      "region": "Dalarna, Sweden",
      "lat": 61.1667,
      "lng": 15.1333,
      "era": "1925",
      "eras": [
        "1900"
      ],
      "text": "Centre of Ore socken, where Annie was vaccinated against smallpox on 22 August 1925.",
      "people": [
        "annie"
      ]
    },
    {
      "id": "gundbo",
      "name": "Gundbo (Alfta)",
      "region": "Hälsingland, Sweden",
      "lat": 61.3667,
      "lng": 16.05,
      "era": "1862",
      "eras": [
        "1800"
      ],
      "text": "Village in Alfta parish where the cottager Anders Andersson and Sara Lisa Norling lived and where the twins Anders and Erik (later Grot Erik) were born on 25 March 1862.",
      "people": [
        "grotErik",
        "andersTwin",
        "andersAnderssonAlfta",
        "saraLisaNorling"
      ]
    },
    {
      "id": "fryksande",
      "name": "Fryksände (Torsby)",
      "region": "Värmland, Sweden",
      "lat": 60.1375,
      "lng": 13.014,
      "era": "1841",
      "eras": [
        "1800"
      ],
      "text": "Parish in northern Värmland where Annie's grandfather Erik Ersson was born on 28 June 1841.",
      "people": [
        "erikErsson1841"
      ]
    },
    {
      "id": "rockymountain",
      "name": "Rocky Mountain House",
      "region": "Alberta, Canada",
      "lat": 52.3667,
      "lng": -114.9167,
      "era": "1925–1926",
      "eras": [
        "1900"
      ],
      "text": "Where Grot Erik Andersson died on 13 November 1926, fourteen months after landing at Halifax on the S/S Bergensfjord.",
      "people": [
        "grotErik"
      ]
    }
  ],
  "timeline": [
    {
      "year": "c. 1600",
      "sort": 1600,
      "title": "Elin Larsdotter is born in Ore",
      "text": "Born in the late 1500s or early 1600s, the earliest known ancestor of Annie's Swedish family (secondary sources).",
      "people": [
        "elinLarsdotter"
      ]
    },
    {
      "year": "1669",
      "sort": 1669,
      "title": "Elin Larsdotter dies in Ore",
      "text": "Died 30 May 1669.",
      "people": [
        "elinLarsdotter",
        "annaAndersdotterFinn"
      ]
    },
    {
      "year": "1681",
      "sort": 1681,
      "title": "Finn Erik Olsson Glad marries Kerstin Gudmundsdotter",
      "text": "Married 19 May 1681 in Ore; their daughter Kerstin was born in 1684.",
      "people": [
        "finnErikGlad",
        "kerstinGudmunds",
        "kerstinErsdotter"
      ]
    },
    {
      "year": "1744",
      "sort": 1744,
      "title": "Soldier Erik Andersson Ståhle marries Brita Andersdotter",
      "text": "Married in Ore; they lived at Dalbyn No. 14.",
      "people": [
        "stahle",
        "britaAndersdotter1722"
      ]
    },
    {
      "year": "1841",
      "sort": 1841,
      "title": "Erik Ersson is born in Fryksände, Värmland",
      "text": "Born 28 June 1841; he later became a tenant farmer at Åsjöbo in Ore.",
      "people": [
        "erikErsson1841"
      ]
    },
    {
      "year": "1862",
      "sort": 1862,
      "title": "Twins Erik and Anders are born in Gundbo, Alfta",
      "text": "Born 25 March 1862 to the cottager Anders Andersson and Sara Lisa Norling; Erik later became Grot Erik Andersson.",
      "people": [
        "grotErik",
        "andersTwin",
        "andersAnderssonAlfta",
        "saraLisaNorling"
      ]
    },
    {
      "year": "1869",
      "sort": 1869,
      "title": "Erik Ersson marries Greta Kajsa Sundberg",
      "text": "Married 18 July 1869 in Ore.",
      "people": [
        "erikErsson1841",
        "gretaKajsa"
      ]
    },
    {
      "year": "1870",
      "sort": 1870,
      "title": "Anna Karolina Eriksdotter is born",
      "text": "Born 28 January 1870 in Ore, the eldest of six children.",
      "people": [
        "annaKarolina",
        "erikErsson1841",
        "gretaKajsa"
      ]
    },
    {
      "year": "1891",
      "sort": 1891,
      "title": "Grot Erik Andersson moves to Ore and marries",
      "text": "Erik moved from Alfta to Ore and married Anna Karolina Eriksdotter on 26 July 1891.",
      "people": [
        "grotErik",
        "annaKarolina"
      ]
    },
    {
      "year": "1892",
      "sort": 1892,
      "title": "Albin Edvard is born",
      "text": "Annie's older brother was born 14 February 1892 in Ore.",
      "people": [
        "albinEdvard",
        "grotErik",
        "annaKarolina"
      ]
    },
    {
      "year": "1909",
      "sort": 1909,
      "title": "Erik Ersson dies at Åsjöbo",
      "text": "Died 19 August 1909.",
      "people": [
        "erikErsson1841",
        "gretaKajsa"
      ]
    },
    {
      "year": "1912",
      "sort": 1912,
      "title": "Annie (Änny Maria) Andersson is born at Östanvik",
      "text": "Born 15 July 1912 and baptized in Ore on 8 November 1912; her godparents included her cousins Elin and Edvin Sundberg.",
      "people": [
        "annie",
        "grotErik",
        "annaKarolina"
      ]
    },
    {
      "year": "1925",
      "sort": 1925,
      "title": "Grot Erik emigrates to Canada",
      "text": "Annie was vaccinated at Furudal on 22 August 1925, and her father reached Halifax on the S/S Bergensfjord on 8 September 1925.",
      "people": [
        "annie",
        "grotErik"
      ]
    },
    {
      "year": "1926",
      "sort": 1926,
      "title": "Grot Erik Andersson dies at Rocky Mountain House",
      "text": "Died 13 November 1926, recorded in the Alberta Death Index as Anderson Grott Eric.",
      "people": [
        "grotErik"
      ]
    },
    {
      "year": "1929",
      "sort": 1929,
      "title": "Greta Kajsa Sundberg dies",
      "text": "Died 4 February 1929 in Ore (secondary source).",
      "people": [
        "gretaKajsa"
      ]
    }
  ],
  "research": [
    {
      "heading": "The Swedish Andersons of Ore, Alfta and Fryksände",
      "paras": [
        {
          "text": "Franz Raymond Younggren, son of Franz and Pauline, married Annie Anderson, born Änny Maria Andersson on 15 July 1912 at Östanvik in Ore parish, Dalarna, and baptized there on 8 November 1912. Her godparents included Elin and Edvin Sundberg of Åsjöbo, her first cousins, children of her mother's sister Maria Ulrika. She had at least one older brother, Albin Edvard, born 14 February 1892.",
          "refs": [
            "annieBap",
            "oreCong583",
            "oreHfl18c"
          ]
        },
        {
          "text": "Her father, Grot Erik Andersson, was not born in Ore. The Alfta birth book shows that he and his twin brother Anders were born on 25 March 1862 in Gundbo, Alfta parish, Hälsingland, sons of the cottager Anders Andersson and Sara Lisa Norling. Erik moved to Ore in 1891, married Anna Karolina Eriksdotter on 26 July 1891 and took the farm name Grot. He sailed to Canada on the S/S Bergensfjord in 1925 and died at Rocky Mountain House, Alberta, on 13 November 1926.",
          "refs": [
            "alftaC7",
            "oreMarriage1891",
            "oreHfl18c",
            "grotImmCard",
            "abDeathGrot"
          ]
        },
        {
          "text": "Her mother Anna Karolina, born 28 January 1870, was the eldest of six children of Erik Ersson, a tenant farmer at Åsjöbo born on 28 June 1841 in Fryksände, Värmland, who died in 1909, and Greta Kajsa Sundberg, born at Korsåsen in Ore on 9 September 1848, who died in 1929.",
          "refs": [
            "oreCong584",
            "annieBap",
            "wikitreeSundberg"
          ]
        },
        {
          "text": "Through Greta Kajsa the line runs back through Anders Ersson (1800–1887) of Finsthögst and Erik Ersson (1758–1832) of Dalbyn to the soldier Erik Andersson Ståhle (1722–1790) and Brita Andersdotter (1722–1806). It then fans out into the Päts, Ruck, Hol, Mårts and Finn (Glad) families of Dalbyn and Dalen in Ore, reaching Finn Olof Ersson (born about 1630), his wife Anna Andersdotter, and her mother Elin Larsdotter, who died on 30 May 1669. These older generations come from compiled pedigrees citing the Ore parish books and have not yet been checked against the original scans.",
          "refs": [
            "wikitreeSundberg",
            "lobelStahle",
            "lobelFinn",
            "wikitreeGlad"
          ]
        },
        {
          "text": "Open questions on this branch: Annie's siblings born between 1893 and 1911; the parents of Anders Andersson and Sara Lisa Norling in Alfta and of Erik Ersson in Fryksände; and the conflicting dates given for Finn Erik Olsson Glad (1647–1697 or about 1663–1705) and Anna Andersdotter (1617–1694 or about 1632–1701).",
          "refs": [
            "lobelFinn",
            "wikitreeGlad"
          ]
        }
      ]
    }
  ],
  "methodology": [
    "Compiled 22 December 2026 from parish-register scans, family certificates, the Alberta Death Index, and cited compiled pedigrees. Primary records are distinguished from secondary compilations.",
    "Grot Erik Andersson was born a twin in Gundbo, Alfta, not in Ore. The farm name Grot was taken after he moved to Ore in 1891.",
    "Annie's older brother Albin Edvard and Anna Karolina's siblings are recorded for context and are not drawn on the tree. Living siblings and later descendants are omitted.",
    "The older Ore generations from Anders Ersson (1800–1887) back to Elin Larsdotter come from WikiTree and lobel.se pedigrees citing Ore household books; those scans have not all been re-read.",
    "Open questions: Annie's siblings born between 1893 and 1911; the parents of Anders Andersson, Sara Lisa Norling and Erik Ersson of Fryksände; and conflicting dates for Finn Erik Olsson Glad and Anna Andersdotter."
  ]
};
