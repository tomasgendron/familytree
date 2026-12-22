/* Generated from portraits.canvas.tsx Gendron records. Do not drop sourced people, places, or records. */
import type { FamilyTreeDataset } from "../types";

export const gendron: FamilyTreeDataset = {
  "meta": {
    "id": "gendron",
    "title": "Gendron Family Tree",
    "shortTitle": "Gendron",
    "subtitle": "French-Canadian grandparent branch",
    "status": "complete",
    "origin": "Percé, Gaspésie · Lac-Saint-Jean · Montmagny · Île d'Oléron · Paris",
    "summary": "An interactive record of Célestin Gendron (baptized Gendreau, 1901–1989) and Anita-Jeannette-Alida Villeneuve (1914–2002): the Gendreau line back to Georges Gendron and Jeanne Coulon of Île d'Oléron, and the Fournier–Hébert line back to Guillaume Dupré of Paris about 1425. Alida's Villeneuve and Tremblay ancestry is on the Villeneuve tree.",
    "dataFile": "src/data/trees/gendron.ts",
    "branches": [
      {
        "id": "gendron",
        "label": "Gendreau / Gendron",
        "color": "#6B4F3A"
      },
      {
        "id": "fournier",
        "label": "Fournier / Hébert",
        "color": "#A8763E"
      },
      {
        "id": "villeneuve",
        "label": "Villeneuve (spouse)",
        "color": "#4F5D4A"
      }
    ],
    "anchorIds": [
      "celestinG",
      "alidaV"
    ],
    "childIds": [
      "raymondG"
    ],
    "defaultPersonId": "celestinG",
    "defaultSourceId": "nosCelestin",
    "defaultPlaceId": "perce"
  },
  "people": [
    {
      "id": "raymondG",
      "name": "Joseph Raymond Gendron",
      "short": "Raymond",
      "branch": "gendron",
      "gen": -1,
      "tree": true,
      "lifespan": "1942–2010",
      "born": "1942 (family records)",
      "died": "14 June 2010, Lacombe, Alberta",
      "parents": [
        "celestinG",
        "alidaV"
      ],
      "story": "Son of Célestin Gendron (baptized Gendreau) and Anita-Jeannette-Alida Villeneuve, born in 1942. He later lived in Alberta and died at Lacombe on 14 June 2010. His obituary in the Red Deer Advocate names his parents, his wife and his sons.",
      "notes": [
        "Primary: Red Deer Advocate obituary, 14 June 2010.",
        "Célestin and Alida had eleven children. Two of Raymond's brothers, Marcel and Yvon, both of Montreal, died before their mother in November 2002. The other siblings are not shown here."
      ],
      "sources": [
        "raymondObit",
        "alidaObit"
      ],
      "places": [
        "lacombe"
      ]
    },
    {
      "id": "celestinG",
      "name": "Célestin Gendron (baptized Gendreau)",
      "short": "Célestin",
      "branch": "gendron",
      "gen": 0,
      "tree": true,
      "lifespan": "1901–1989",
      "born": "Baptized 9 January 1901, St-Michel-de-Percé, Gaspé, Quebec",
      "died": "17 October 1989, St-Nazaire, Saguenay–Lac-Saint-Jean, Quebec",
      "parents": [
        "noelGendreau",
        "alphonsineF"
      ],
      "spouse": "alidaV",
      "children": [
        "raymondG"
      ],
      "siblings": [
        "alphonseG1904",
        "floreG",
        "lucienG"
      ],
      "story": "Baptized Célestin Gendreau on 9 January 1901 at St-Michel-de-Percé in the Gaspé, the eldest known child of Noël Gendreau and Marie-Alphonsine Fournier. He later moved to the Saguenay–Lac-Saint-Jean region, where the family name came to be written Gendron, a spelling that had long been interchangeable with Gendreau in Quebec and France. He married Anita-Jeannette-Alida Villeneuve on 9 July 1936 at Saint-Nazaire, and died there on 17 October 1989, aged 88. Through his father he descends from the pioneer Pierre Gendreau dit La Poussière of Île d'Oléron, and through his mother from Guillaume Fournier and the Hébert family of early Quebec.",
      "notes": [
        "Secondary: NosOrigines #1259842 and Man8rove.",
        "Discrepancy: the family chart noted that Célestin's parents were deceased by 1936, but Percé records in NosOrigines and Man8rove give Noël's death as 18 June 1943 and Alphonsine's as 7 January 1974. The original 9 July 1936 Saint-Nazaire marriage act would show whether the priest wrote feu or feue.",
        "Discrepancy: NosOrigines #1259842 also attaches an earlier marriage of a Célestin Gendreau to Adeline Dorion on 19 April 1927 at Sacré-Coeur-de-Jésus, Montreal, although Adeline lived until 1987 and married Alexander Clouatre in 1957. Either that marriage was annulled, or NosOrigines has merged two different men named Célestin Gendreau. The 1927 and 1936 marriage acts would settle it.",
        "The family chart's possible early ancestor Nicolas Gendron (married 1656) does not fit this line, which runs through the Gendreau family of Montmagny and Percé."
      ],
      "sources": [
        "nosCelestin",
        "man8roveGendron",
        "alidaObit"
      ],
      "places": [
        "perce",
        "stnazaire"
      ]
    },
    {
      "id": "alidaV",
      "name": "Anita-Jeannette-Alida Villeneuve (baptized Marie Anita Jeannida Villeneuve)",
      "short": "Alida Villeneuve",
      "branch": "villeneuve",
      "gen": 0,
      "tree": true,
      "lifespan": "1914–2002",
      "born": "28 January 1914, baptized 29 January 1914, Saint-Coeur-de-Marie (Delisle), Lac-Saint-Jean, Quebec",
      "died": "24 November 2002, Métabetchouan-Lac-à-la-Croix, Quebec",
      "spouse": "celestinG",
      "children": [
        "raymondG"
      ],
      "story": "Born on 28 January 1914 and baptized the next day at Saint-Coeur-de-Marie (Delisle), daughter of Joseph Villeneuve and Marie Tremblay; her godparents were David Dallaire and Sophie Villeneuve. She married Célestin Gendron on 9 July 1936 at Saint-Nazaire. She died on 24 November 2002 at Métabetchouan, aged 88; her funeral was held on 27 November 2002 at the Saint-Nazaire church, and she was buried in the parish cemetery.",
      "notes": [
        "Primary: Société d'histoire du Lac-Saint-Jean baptism extraction, fiche #21722; obituary in Le Quotidien / Le Progrès Dimanche, 26 November 2002 (Fédération québécoise des sociétés de généalogie #122155).",
        "Her parents Joseph Villeneuve (1876–1960) and Marie Tremblay (1878–1958) married on 8 January 1901 at Saint-Dominique, Jonquière. Her Villeneuve and Tremblay ancestry is shown on the Villeneuve (Alida) branch.",
        "Her godmother Sophie Villeneuve, wife of David Dallaire, was a first cousin of her father Joseph."
      ],
      "sources": [
        "shlsjAlida",
        "alidaObit",
        "nosCelestin"
      ],
      "places": [
        "delisle",
        "stnazaire",
        "metabetchouan"
      ]
    },
    {
      "id": "alphonseG1904",
      "name": "Alphonse Gendreau",
      "short": "Alphonse",
      "branch": "gendron",
      "gen": 0,
      "tree": false,
      "lifespan": "1904",
      "born": "29 August 1904",
      "died": "7 September 1904",
      "parents": [
        "noelGendreau",
        "alphonsineF"
      ],
      "siblings": [
        "celestinG",
        "floreG",
        "lucienG"
      ],
      "story": "A younger brother of Célestin who lived only nine days.",
      "sources": [
        "nosNoel"
      ],
      "places": [
        "perce"
      ]
    },
    {
      "id": "floreG",
      "name": "Flore Gendreau",
      "short": "Flore",
      "branch": "gendron",
      "gen": 0,
      "tree": false,
      "lifespan": "1905–1914",
      "born": "11 December 1905",
      "died": "7 April 1914",
      "parents": [
        "noelGendreau",
        "alphonsineF"
      ],
      "siblings": [
        "celestinG",
        "alphonseG1904",
        "lucienG"
      ],
      "story": "A younger sister of Célestin, who died as a child.",
      "sources": [
        "nosNoel"
      ],
      "places": [
        "perce"
      ]
    },
    {
      "id": "lucienG",
      "name": "Lucien Gendreau",
      "short": "Lucien",
      "branch": "gendron",
      "gen": 0,
      "tree": false,
      "lifespan": "1909–1923",
      "born": "18 January 1909",
      "died": "24 October 1923",
      "parents": [
        "noelGendreau",
        "alphonsineF"
      ],
      "siblings": [
        "celestinG",
        "alphonseG1904",
        "floreG"
      ],
      "story": "A younger brother of Célestin. His baptism names his mother as Marie-Alphonsine Fournier. He died at 14.",
      "sources": [
        "nosNoel"
      ],
      "places": [
        "perce"
      ]
    },
    {
      "id": "noelGendreau",
      "name": "Noël Gendreau",
      "short": "Noël",
      "branch": "gendron",
      "gen": 1,
      "tree": true,
      "lifespan": "1868–1943",
      "born": "25 December 1868, St-Michel-de-Percé, Gaspé, Quebec (the 1901 census gives 25 December 1866)",
      "died": "18 June 1943, St-Michel-de-Percé, Quebec",
      "parents": [
        "langeJoseph",
        "charlotteDorion"
      ],
      "spouse": "alphonsineF",
      "children": [
        "celestinG",
        "alphonseG1904",
        "floreG",
        "lucienG"
      ],
      "story": "Born on 25 December 1868 at Percé, son of the fisherman Lange-Joseph Gendreau and Charlotte Dorion. He married Marie-Alphonsine Fournier on 30 January 1900 at St-Pierre-de-la-Malbaie (Barachois). The 1901 census lists him with his wife Marie at Percé. He died at St-Michel-de-Percé on 18 June 1943, aged 74.",
      "notes": [
        "Primary: 1901 Census of Canada, Gaspé / Percé, household 17 (index). Secondary: NosOrigines #1259819, Man8rove.",
        "Discrepancy: the family chart said Noël and Marie were deceased by 1936, but these records give 1943 and 1974."
      ],
      "sources": [
        "nosNoel",
        "census1901Noel",
        "man8roveGendron"
      ],
      "places": [
        "perce",
        "barachois"
      ]
    },
    {
      "id": "alphonsineF",
      "name": "Marie-Alphonsine Fournier",
      "short": "Alphonsine",
      "branch": "fournier",
      "gen": 1,
      "tree": true,
      "lifespan": "1879–1974",
      "born": "7 October 1879, Barachois (St-Pierre-de-la-Malbaie), Percé, Quebec",
      "died": "7 January 1974, Percé, Quebec",
      "parents": [
        "josephF1826",
        "josephteBacon"
      ],
      "spouse": "noelGendreau",
      "children": [
        "celestinG",
        "alphonseG1904",
        "floreG",
        "lucienG"
      ],
      "story": "Born on 7 October 1879 at Barachois, daughter of Joseph Fournier and Marie-Josephte Bacon. She married Noël Gendreau on 30 January 1900 at St-Pierre-de-la-Malbaie. After Noël died in 1943 she married Eugène Laberge on 29 October 1944 at Percé. She died at Percé on 7 January 1974, aged 94. Through her the family descends from the Fourniers of the Côte-du-Sud and from Louis Hébert, the first permanent French settler at Quebec.",
      "notes": [
        "Primary: 1881 and 1891 censuses of Malbaie, via WikiTree Bacon-4229. Secondary: NosOrigines #426518, Man8rove."
      ],
      "sources": [
        "nosNoel",
        "wikitreeBacon",
        "man8roveGendron"
      ],
      "places": [
        "barachois",
        "perce"
      ]
    },
    {
      "id": "langeJoseph",
      "name": "Lange-Joseph Gendreau",
      "short": "Lange-Joseph",
      "branch": "gendron",
      "gen": 2,
      "tree": true,
      "lifespan": "1839–1908",
      "born": "16 February 1839, Percé, Quebec",
      "died": "19 March 1908, St-Michel-de-Percé, Quebec",
      "parents": [
        "pierreG1795",
        "roseLanglois"
      ],
      "spouse": "charlotteDorion",
      "children": [
        "noelGendreau"
      ],
      "story": "A fisherman of Percé, born there on 16 February 1839, son of Pierre Gendreau and Rose Langlois. He married Charlotte Dorion in 1860. He died at St-Michel-de-Percé on 19 March 1908.",
      "notes": [
        "Secondary citing BMS2000 #6719: NosOrigines #974709."
      ],
      "sources": [
        "nosGendreauChain"
      ],
      "places": [
        "perce"
      ]
    },
    {
      "id": "charlotteDorion",
      "name": "Charlotte Dorion",
      "short": "Charlotte Dorion",
      "branch": "gendron",
      "gen": 2,
      "tree": true,
      "lifespan": "1842–1888",
      "born": "26 November 1842, baptized 4 December 1842, Percé, Quebec",
      "died": "27 October 1888, Percé, Quebec",
      "spouse": "langeJoseph",
      "children": [
        "noelGendreau"
      ],
      "story": "Born at Percé in November 1842, daughter of Étienne Dorion (1799–1882) and Marguerite Baker, called Blondin (1815–1879). She married Lange-Joseph Gendreau in 1860 and died at Percé in 1888, aged 45.",
      "notes": [
        "Secondary: NosOrigines #974710 and #974960."
      ],
      "sources": [
        "nosGendreauChain"
      ],
      "places": [
        "perce"
      ]
    },
    {
      "id": "pierreG1795",
      "name": "Pierre Gendreau",
      "short": "Pierre (1795)",
      "branch": "gendron",
      "gen": 3,
      "tree": true,
      "lifespan": "1795–1863",
      "born": "13 April 1795, Montmagny (St-Thomas), Quebec",
      "died": "18 May 1863, Percé, Quebec",
      "parents": [
        "jacquesG1752",
        "martheThibault"
      ],
      "spouse": "roseLanglois",
      "children": [
        "langeJoseph"
      ],
      "story": "Born on 13 April 1795 at Montmagny on the south shore of the St. Lawrence, son of Jacques Gendreau and Marthe Thibault. He moved to Percé in the Gaspé, where he married Rose Langlois on 16 September 1828 at St-Michel-de-Percé. He died at Percé in 1863, aged 68.",
      "notes": [
        "Secondary citing parish registers: NosOrigines #974713."
      ],
      "sources": [
        "nosGendreauChain"
      ],
      "places": [
        "montmagny",
        "perce"
      ]
    },
    {
      "id": "roseLanglois",
      "name": "Rose Langlois",
      "short": "Rose Langlois",
      "branch": "gendron",
      "gen": 3,
      "tree": true,
      "lifespan": "b. 1799",
      "born": "4 October 1799, Percé, Quebec",
      "spouse": "pierreG1795",
      "children": [
        "langeJoseph"
      ],
      "story": "Born at Percé on 4 October 1799, daughter of Charles Langlois (1760–1837) and Louise Daraiche (born 1762). She married Pierre Gendreau in 1828.",
      "notes": [
        "Secondary: NosOrigines #430854."
      ],
      "sources": [
        "nosGendreauChain"
      ],
      "places": [
        "perce"
      ]
    },
    {
      "id": "jacquesG1752",
      "name": "Jacques Gendreau",
      "short": "Jacques (1752)",
      "branch": "gendron",
      "gen": 4,
      "tree": true,
      "lifespan": "1752–1832",
      "born": "16 January 1752, Montmagny, Quebec",
      "died": "Buried 18 February 1832, St-Thomas, Montmagny, Quebec",
      "parents": [
        "jacquesG1727",
        "marianneGagne"
      ],
      "spouse": "martheThibault",
      "children": [
        "pierreG1795"
      ],
      "story": "Born on 16 January 1752 at Montmagny, son of Jacques Gendreau and Marie-Anne Gagné. He married Marthe Thibault on 22 June 1778 at L'Islet-sur-Mer (marriage contract 10 June 1778, notary L.C.C. de Saint-Aubin). After Marthe's death he married Reine-Pélagie Lefebvre Boulanger on 28 August 1804 at St-Thomas, Montmagny. He was buried there on 18 February 1832, aged 80.",
      "notes": [
        "Secondary citing the St-Thomas Montmagny register: NosOrigines #42509."
      ],
      "sources": [
        "nosGendreauChain"
      ],
      "places": [
        "montmagny",
        "lislet"
      ]
    },
    {
      "id": "martheThibault",
      "name": "Marthe Thibault",
      "short": "Marthe Thibault",
      "branch": "gendron",
      "gen": 4,
      "tree": true,
      "lifespan": "1754–1799",
      "born": "5 August 1754",
      "died": "20 March 1799",
      "spouse": "jacquesG1752",
      "children": [
        "pierreG1795"
      ],
      "story": "Daughter of Jean-François Thibault (1709–1777) and Geneviève Cloutier (1719–1770). Through her grandmother Angélique Proulx (1688–1763), daughter of Jacquette Fournier, she was herself descended from Guillaume Fournier and Françoise Hébert, the ancestors of the Fournier line on the other side of Célestin's family.",
      "notes": [
        "Secondary: NosOrigines #42508."
      ],
      "sources": [
        "nosGendreauChain"
      ],
      "places": [
        "lislet",
        "montmagny"
      ]
    },
    {
      "id": "jacquesG1727",
      "name": "Jacques Gendreau",
      "short": "Jacques (1727)",
      "branch": "gendron",
      "gen": 5,
      "tree": true,
      "lifespan": "1727–1811",
      "born": "29 March 1727, St-Thomas, Montmagny, Quebec",
      "died": "2 April 1811, buried 3 April 1811, Montmagny, Quebec",
      "parents": [
        "jacquesG1694",
        "elisabethDandurand"
      ],
      "spouse": "marianneGagne",
      "children": [
        "jacquesG1752"
      ],
      "story": "Born on 29 March 1727 at St-Thomas, Montmagny, son of Jacques Gendreau and Élisabeth Dandurand. He married Marie-Anne Gagné on 19 April 1751 at Saint-François-de-la-Rivière-du-Sud. He died at Montmagny in April 1811.",
      "notes": [
        "Secondary citing PRDH and the Montmagny burial register: NosOrigines #194432."
      ],
      "sources": [
        "nosGendreauChain"
      ],
      "places": [
        "montmagny",
        "stfrancois"
      ]
    },
    {
      "id": "marianneGagne",
      "name": "Marie-Anne Gagné",
      "short": "M.-Anne Gagné",
      "branch": "gendron",
      "gen": 5,
      "tree": true,
      "lifespan": "c. 1734–1806",
      "born": "About 1734",
      "died": "17 March 1806, buried 18 March 1806, Montmagny, Quebec",
      "spouse": "jacquesG1727",
      "children": [
        "jacquesG1752"
      ],
      "story": "Daughter of Jean-Baptiste Gagné (born 1707) and Marie-Anne Fournier (born 1700), and through her mother a descendant of Guillaume Fournier and Françoise Hébert, so the Gendreau line joins the Fournier–Hébert line here as well.",
      "notes": [
        "Secondary: NosOrigines #194433."
      ],
      "sources": [
        "nosGendreauChain"
      ],
      "places": [
        "stfrancois",
        "montmagny"
      ]
    },
    {
      "id": "jacquesG1694",
      "name": "Jacques Gendreau",
      "short": "Jacques (1694)",
      "branch": "gendron",
      "gen": 6,
      "tree": true,
      "lifespan": "1694–1780",
      "born": "20 May 1694, Saint-Laurent, Île d'Orléans, Quebec",
      "died": "1 April 1780, St-Thomas, Montmagny, Quebec",
      "parents": [
        "jacquesG1667",
        "marianneDalleray"
      ],
      "spouse": "elisabethDandurand",
      "children": [
        "jacquesG1727"
      ],
      "story": "Born on 20 May 1694 at Saint-Laurent on the Île d'Orléans, son of Jacques Gendreau and Marie-Anne Dalleray. He married Élisabeth Dandurand on 26 January 1722 at Montmagny, where the family settled. He died at St-Thomas, Montmagny, in 1780, aged 85.",
      "notes": [
        "Secondary citing register #81038: NosOrigines #55997."
      ],
      "sources": [
        "nosGendreauChain"
      ],
      "places": [
        "ileorleans",
        "montmagny"
      ]
    },
    {
      "id": "elisabethDandurand",
      "name": "Élisabeth Dandurand",
      "short": "É. Dandurand",
      "branch": "gendron",
      "gen": 6,
      "tree": true,
      "lifespan": "1699–1777",
      "born": "15 September 1699",
      "died": "11 August 1777",
      "spouse": "jacquesG1694",
      "children": [
        "jacquesG1727"
      ],
      "story": "Daughter of Antoine Dandurand (1663–1738) and Marie Verieu (born 1679). She married Jacques Gendreau in 1722.",
      "notes": [
        "Secondary: NosOrigines #55996."
      ],
      "sources": [
        "nosGendreauChain"
      ],
      "places": [
        "montmagny"
      ]
    },
    {
      "id": "jacquesG1667",
      "name": "Jacques Gendreau (baptized Jacques Gandron)",
      "short": "Jacques (1667)",
      "branch": "gendron",
      "gen": 7,
      "tree": true,
      "lifespan": "1667–1739",
      "born": "7 February 1667, baptized 8 February 1667, Château-Richer (probably born at L'Ange-Gardien), New France",
      "died": "Buried 26 April 1739, Saint-Laurent, Île d'Orléans, New France",
      "parents": [
        "pierreGendreau1633",
        "jeanneGarnier"
      ],
      "spouse": "marianneDalleray",
      "children": [
        "jacquesG1694"
      ],
      "story": "Son of the pioneer Pierre Gendreau and Jeanne Garnier, born in February 1667 near Château-Richer; his baptism spells the surname Gandron. He married Marie-Anne Dalleray on 12 February 1691 at Saint-Pierre on the Île d'Orléans (marriage contract 3 February 1691, notary Étienne Jacob). He lived at Saint-Laurent on the island and was buried there in 1739, aged 72.",
      "notes": [
        "Secondary citing the Château-Richer and Saint-Laurent registers: WikiTree Gendreau-39, NosOrigines #56001."
      ],
      "sources": [
        "wikitreeJacques1667",
        "nosGendreauChain"
      ],
      "places": [
        "chateauricher",
        "ileorleans"
      ]
    },
    {
      "id": "marianneDalleray",
      "name": "Marie-Anne Dalleray (Daleret)",
      "short": "M.-A. Dalleray",
      "branch": "gendron",
      "gen": 7,
      "tree": true,
      "lifespan": "1671–1725",
      "born": "25 April 1671",
      "died": "21 May 1725",
      "spouse": "jacquesG1667",
      "children": [
        "jacquesG1694"
      ],
      "story": "Widow of Jean Valleron when she married Jacques Gendreau in 1691 on the Île d'Orléans.",
      "notes": [
        "Secondary: WikiTree Dalleray-6, NosOrigines #56002."
      ],
      "sources": [
        "wikitreeJacques1667"
      ],
      "places": [
        "ileorleans"
      ]
    },
    {
      "id": "pierreGendreau1633",
      "name": "Pierre Gendreau (Gendron) dit La Poussière / dit Maton",
      "short": "Pierre (1633)",
      "branch": "gendron",
      "gen": 8,
      "tree": true,
      "lifespan": "1633–bef. 1673",
      "born": "Baptized January 1633, Saint-Denis-d'Oléron, Île d'Oléron, Saintonge (Charente-Maritime), France",
      "died": "Before 24 October 1673, L'Ange-Gardien, New France",
      "parents": [
        "georgesGendron",
        "jeanneCoulon"
      ],
      "spouse": "jeanneGarnier",
      "children": [
        "jacquesG1667"
      ],
      "story": "The pioneer ancestor of the Quebec Gendreau family, baptized in January 1633 at Saint-Denis-d'Oléron on the Île d'Oléron, son of Georges Gendron and Jeanne Coulon. In New France he married Jeanne Garnier on 24 January 1663 at Château-Richer (marriage contract 12 January 1663, notary Guillaume Audouart). He died before 24 October 1673, when his youngest daughter Geneviève was baptized at Quebec as his posthumous child.",
      "notes": [
        "Primary cited via WikiTree Gendreau-228: Archives départementales de Charente-Maritime, E-Dépôt 8/347 GG9, Saint-Denis-d'Oléron BMS 1627–1668; notary Audouart; Château-Richer parish register.",
        "Discrepancy: WikiTree, citing the Charente-Maritime archives, gives the baptism as 31 January 1633, while NosOrigines #52808 gives 3 January 1633. The archive image would show which day is written."
      ],
      "sources": [
        "wikitreePierre1633"
      ],
      "places": [
        "oleron",
        "chateauricher"
      ]
    },
    {
      "id": "jeanneGarnier",
      "name": "Jeanne Garnier",
      "short": "Jeanne Garnier",
      "branch": "gendron",
      "gen": 8,
      "tree": true,
      "lifespan": "c. 1632–c. 1703",
      "born": "About 1632–1635, Saint-Denis-d'Oléron, France",
      "died": "About 1703, New France",
      "spouse": "pierreGendreau1633",
      "children": [
        "jacquesG1667"
      ],
      "story": "Born at Saint-Denis-d'Oléron, widow of Louis de la Marre (Gasion), she married Pierre Gendreau at Château-Richer in 1663.",
      "notes": [
        "Secondary: WikiTree Garnier-171, NosOrigines #35642."
      ],
      "sources": [
        "wikitreePierre1633"
      ],
      "places": [
        "oleron",
        "chateauricher"
      ]
    },
    {
      "id": "georgesGendron",
      "name": "Georges Gendron (Gendreau)",
      "short": "Georges Gendron",
      "branch": "gendron",
      "gen": 9,
      "tree": true,
      "lifespan": "b. c. 1610",
      "born": "About 1610, France",
      "spouse": "jeanneCoulon",
      "children": [
        "pierreGendreau1633"
      ],
      "story": "Of Saint-Denis-d'Oléron in Saintonge, father of the pioneer Pierre Gendreau. He is named in Pierre's 1633 baptism.",
      "notes": [
        "Primary cited via WikiTree Gendreau-228: AD17 Saint-Denis-d'Oléron baptism of 1633."
      ],
      "sources": [
        "wikitreePierre1633"
      ],
      "places": [
        "oleron"
      ]
    },
    {
      "id": "jeanneCoulon",
      "name": "Jeanne Coulon",
      "short": "Jeanne Coulon",
      "branch": "gendron",
      "gen": 9,
      "tree": true,
      "lifespan": "b. c. 1610",
      "born": "About 1610, France",
      "spouse": "georgesGendron",
      "children": [
        "pierreGendreau1633"
      ],
      "story": "Of Saint-Denis-d'Oléron, mother of the pioneer Pierre Gendreau.",
      "sources": [
        "wikitreePierre1633"
      ],
      "places": [
        "oleron"
      ]
    },
    {
      "id": "josephF1826",
      "name": "Joseph Fournier",
      "short": "Joseph F. (1826)",
      "branch": "fournier",
      "gen": 2,
      "tree": true,
      "lifespan": "1826–bef. 1891",
      "born": "17 November 1826, baptized 28 November 1826, St-Michel-de-Percé, Quebec",
      "died": "Between 1881 and 1891",
      "parents": [
        "josephF1796",
        "veroniqueChicoine"
      ],
      "spouse": "josephteBacon",
      "children": [
        "alphonsineF"
      ],
      "story": "A farmer and fisherman of Percé, born there in November 1826, son of Joseph Fournier and Véronique Chicoine. He married Marie-Josephte Bacon on 19 May 1864 at Douglastown. He appears in the 1881 census but not in 1891.",
      "notes": [
        "Primary: 1881 and 1891 censuses via WikiTree Bacon-4229. Secondary: NosOrigines #1555117."
      ],
      "sources": [
        "nosFournierChain",
        "wikitreeBacon"
      ],
      "places": [
        "perce",
        "douglastown"
      ]
    },
    {
      "id": "josephteBacon",
      "name": "Marie-Josephte (Joséphine) Bacon",
      "short": "Josephte Bacon",
      "branch": "fournier",
      "gen": 2,
      "tree": true,
      "lifespan": "1841–bef. 1911",
      "born": "1 March 1841, baptized 6 June 1841, St-Michel-de-Percé, Quebec",
      "died": "Between 1901 and 1911, Barachois de Malbaie, Quebec",
      "spouse": "josephF1826",
      "children": [
        "alphonsineF"
      ],
      "story": "Born at Percé in 1841, daughter of François Bacon (born 1815) and Rose Rail (Rehel). She married Joseph Fournier at Douglastown in 1864 and lived at Barachois.",
      "notes": [
        "Primary: IGD baptism and 1881, 1891 and 1901 censuses via WikiTree Bacon-4229."
      ],
      "sources": [
        "wikitreeBacon"
      ],
      "places": [
        "perce",
        "douglastown",
        "barachois"
      ]
    },
    {
      "id": "josephF1796",
      "name": "Joseph Fournier",
      "short": "Joseph F. (c. 1796)",
      "branch": "fournier",
      "gen": 3,
      "tree": true,
      "lifespan": "b. c. 1796",
      "born": "About 1796",
      "parents": [
        "anselmeF",
        "mlouisePlante"
      ],
      "spouse": "veroniqueChicoine",
      "children": [
        "josephF1826"
      ],
      "story": "A fisherman, born about 1796, son of Anselme Fournier and Marie-Louise Plante. He married Véronique Chicoine on 6 December 1821 at St-Michel-de-Percé.",
      "notes": [
        "Secondary: NosOrigines #974728."
      ],
      "sources": [
        "nosFournierChain"
      ],
      "places": [
        "perce"
      ]
    },
    {
      "id": "veroniqueChicoine",
      "name": "Véronique Chicoine",
      "short": "V. Chicoine",
      "branch": "fournier",
      "gen": 3,
      "tree": true,
      "lifespan": "1795–bef. 1864",
      "born": "17 July 1795, Pointe-Saint-Pierre, Percé, Quebec",
      "died": "Before May 1864",
      "spouse": "josephF1796",
      "children": [
        "josephF1826"
      ],
      "story": "Born at Pointe-Saint-Pierre near Percé in 1795, daughter of Jean-Baptiste Chicoine (born 1761) and Véronique Quémeneur (1773–1843).",
      "notes": [
        "Secondary: NosOrigines #974729."
      ],
      "sources": [
        "nosFournierChain",
        "wikitreeBacon"
      ],
      "places": [
        "perce"
      ]
    },
    {
      "id": "anselmeF",
      "name": "Anselme (Joseph-Anselme) Fournier",
      "short": "Anselme",
      "branch": "fournier",
      "gen": 4,
      "tree": true,
      "lifespan": "c. 1774–1828",
      "born": "About 1774 (his burial gives age 64, which would suggest about 1764)",
      "died": "1 October 1828, buried 3 October 1828, Saint-Jean-Port-Joli, Quebec",
      "parents": [
        "louisF1740",
        "madeleineJean"
      ],
      "spouse": "mlouisePlante",
      "children": [
        "josephF1796"
      ],
      "story": "Son of Louis Fournier and Madeleine Jean, he married Marie-Louise Plante on 16 July 1792 at Saint-Jean-Port-Joli and was buried there in 1828.",
      "notes": [
        "Primary cited: Saint-Jean-Port-Joli burial register and BMS2000, via NosOrigines #952587."
      ],
      "sources": [
        "nosFournierChain"
      ],
      "places": [
        "stjeanportjoli"
      ]
    },
    {
      "id": "mlouisePlante",
      "name": "Marie-Louise Plante",
      "short": "M.-L. Plante",
      "branch": "fournier",
      "gen": 4,
      "tree": true,
      "lifespan": "1772–1841",
      "born": "18 September 1772, Neuville, Quebec",
      "died": "6 May 1841, Saint-Jean-Port-Joli, Quebec",
      "spouse": "anselmeF",
      "children": [
        "josephF1796"
      ],
      "story": "Daughter of Dominique-Bernard Plante (1727–1782) and Marie-Josephte Faucher (1739–1796). She married Anselme Fournier in 1792.",
      "notes": [
        "Secondary: NosOrigines #952588."
      ],
      "sources": [
        "nosFournierChain"
      ],
      "places": [
        "stjeanportjoli"
      ]
    },
    {
      "id": "louisF1740",
      "name": "Louis Fournier",
      "short": "Louis F. (1740)",
      "branch": "fournier",
      "gen": 5,
      "tree": true,
      "lifespan": "1740–1824",
      "born": "7 May 1740, L'Islet, Quebec",
      "died": "21 May 1824, buried 22 May 1824, Saint-Jean-Port-Joli, Quebec",
      "parents": [
        "louisF1713",
        "margueriteLetourneau"
      ],
      "spouse": "madeleineJean",
      "children": [
        "anselmeF"
      ],
      "story": "Born on 7 May 1740 at L'Islet, son of Louis Fournier and Marguerite Létourneau. He married Madeleine Jean in January 1759 and was buried at Saint-Jean-Port-Joli in 1824, aged 84.",
      "notes": [
        "Primary cited: Saint-Jean-Port-Joli burial register and PRDH, via NosOrigines #343945 and WikiTree Fournier-653."
      ],
      "sources": [
        "nosFournierChain"
      ],
      "places": [
        "lislet",
        "stjeanportjoli"
      ]
    },
    {
      "id": "madeleineJean",
      "name": "Madeleine Jean dit Pierrejean",
      "short": "Madeleine Jean",
      "branch": "fournier",
      "gen": 5,
      "tree": true,
      "lifespan": "1741–1791",
      "born": "10 February 1741, L'Islet, Quebec",
      "died": "23 December 1791, Saint-Jean-Port-Joli, Quebec",
      "spouse": "louisF1740",
      "children": [
        "anselmeF"
      ],
      "story": "Daughter of François-Pierre Jean (1701–1770) and Cécile Leclerc (1702–1775). She married Louis Fournier on 11 January 1759.",
      "notes": [
        "Primary cited: PRDH, via NosOrigines #343946."
      ],
      "sources": [
        "nosFournierChain"
      ],
      "places": [
        "lislet",
        "stjeanportjoli"
      ]
    },
    {
      "id": "louisF1713",
      "name": "Louis Fournier",
      "short": "Louis F. (1713)",
      "branch": "fournier",
      "gen": 6,
      "tree": true,
      "lifespan": "1713–1794",
      "born": "20 November 1713, Montmagny, New France",
      "died": "10 June 1794, Saint-Jean-Port-Joli, Quebec",
      "parents": [
        "charlesF",
        "elisabethBouchard"
      ],
      "spouse": "margueriteLetourneau",
      "children": [
        "louisF1740"
      ],
      "story": "Born on 20 November 1713 at Montmagny, son of Charles Fournier and Élisabeth-Agnès Bouchard. He married Marguerite Létourneau on 12 January 1739 at Notre-Dame-de-Bonsecours, L'Islet, and died at Saint-Jean-Port-Joli in 1794, aged 80.",
      "notes": [
        "Secondary: WikiTree Fournier-123, NosOrigines #410367."
      ],
      "sources": [
        "nosFournierChain"
      ],
      "places": [
        "montmagny",
        "lislet",
        "stjeanportjoli"
      ]
    },
    {
      "id": "margueriteLetourneau",
      "name": "Marie-Marguerite Létourneau",
      "short": "M. Létourneau",
      "branch": "fournier",
      "gen": 6,
      "tree": true,
      "lifespan": "b. 1707",
      "born": "9 December 1707",
      "spouse": "louisF1713",
      "children": [
        "louisF1740"
      ],
      "story": "Born on 9 December 1707; she married Louis Fournier at L'Islet in 1739.",
      "notes": [
        "Secondary: NosOrigines #25879."
      ],
      "sources": [
        "nosFournierChain"
      ],
      "places": [
        "lislet"
      ]
    },
    {
      "id": "charlesF",
      "name": "Charles Fournier",
      "short": "Charles Fournier",
      "branch": "fournier",
      "gen": 7,
      "tree": true,
      "lifespan": "1677–1739",
      "born": "20 June 1677, baptized 13 July 1677, Quebec",
      "died": "9 September 1739, buried 10 September 1739, Montmagny, New France",
      "parents": [
        "guillaumeF",
        "francoiseHebert"
      ],
      "spouse": "elisabethBouchard",
      "children": [
        "louisF1713"
      ],
      "story": "A militia lieutenant, born at Quebec in 1677, son of the pioneer Guillaume Fournier and Françoise Hébert. He married Élisabeth-Agnès Bouchard on 13 July 1699 at Cap-Saint-Ignace and was buried at Montmagny in 1739, aged 62.",
      "notes": [
        "Primary cited: register #17408, via NosOrigines #7254."
      ],
      "sources": [
        "nosFournierChain"
      ],
      "places": [
        "quebec",
        "capstignace",
        "montmagny"
      ]
    },
    {
      "id": "elisabethBouchard",
      "name": "Élisabeth-Agnès Bouchard",
      "short": "É. Bouchard",
      "branch": "fournier",
      "gen": 7,
      "tree": true,
      "lifespan": "b. 1677",
      "born": "6 October 1677, Cap-Saint-Ignace, New France",
      "spouse": "charlesF",
      "children": [
        "louisF1713"
      ],
      "story": "Born at Cap-Saint-Ignace in 1677, daughter of Nicolas Bouchard (born 1637) and Anne Roy (1654–1719).",
      "notes": [
        "Secondary: NosOrigines #7253."
      ],
      "sources": [
        "nosFournierChain"
      ],
      "places": [
        "capstignace"
      ]
    },
    {
      "id": "guillaumeF",
      "name": "Guillaume Fournier",
      "short": "Guillaume F.",
      "branch": "fournier",
      "gen": 8,
      "tree": true,
      "lifespan": "c. 1620–1699",
      "born": "About 1619–1623, Coulmer (Coulimer), diocese of Sées, Perche (Orne), France",
      "died": "24 October 1699, Montmagny, New France",
      "parents": [
        "gillesF",
        "noelleGageut"
      ],
      "spouse": "francoiseHebert",
      "children": [
        "charlesF"
      ],
      "story": "A pioneer of New France from Coulmer in the Perche, son of Gilles Fournier and Noëlle Gageut. He married Françoise Hébert, granddaughter of Louis Hébert, on 20 November 1651 at Notre-Dame de Québec. He is recorded in the censuses of 1666 and 1667 and died at Montmagny in 1699.",
      "notes": [
        "Primary cited: PRDH pioneer #27621, censuses of 1666–1667, via WikiTree Fournier-1017."
      ],
      "sources": [
        "nosFournierChain",
        "nosFournierChain"
      ],
      "places": [
        "coulmer",
        "quebec",
        "montmagny"
      ]
    },
    {
      "id": "francoiseHebert",
      "name": "Françoise Hébert",
      "short": "Françoise Hébert",
      "branch": "fournier",
      "gen": 8,
      "tree": true,
      "lifespan": "1638–1716",
      "born": "Baptized 23 January 1638, Notre-Dame de Québec",
      "died": "16 March 1716, Montmagny, New France",
      "parents": [
        "guillaumeHebert",
        "heleneDesportes"
      ],
      "spouse": "guillaumeF",
      "children": [
        "charlesF"
      ],
      "story": "Baptized at Quebec in January 1638, daughter of Guillaume Hébert and Hélène Desportes and granddaughter of Louis Hébert and Marie Rollet. She married Guillaume Fournier in 1651, at about thirteen, and died at Montmagny in 1716.",
      "notes": [
        "Primary cited: Notre-Dame-de-Québec registers, via WikiTree Hébert-347 and NosOrigines #6361."
      ],
      "sources": [
        "nosFournierChain",
        "nosFournierChain"
      ],
      "places": [
        "quebec",
        "montmagny"
      ]
    },
    {
      "id": "gillesF",
      "name": "Gilles Fournier",
      "short": "Gilles Fournier",
      "branch": "fournier",
      "gen": 9,
      "tree": true,
      "lifespan": "b. c. 1597",
      "born": "About 1597, Coulimer, Perche, France",
      "spouse": "noelleGageut",
      "children": [
        "guillaumeF"
      ],
      "story": "Of Coulimer in the Perche, father of the pioneer Guillaume Fournier.",
      "sources": [
        "nosFournierChain"
      ],
      "places": [
        "coulmer"
      ]
    },
    {
      "id": "noelleGageut",
      "name": "Noëlle Gageut",
      "short": "Noëlle Gageut",
      "branch": "fournier",
      "gen": 9,
      "tree": true,
      "lifespan": "b. c. 1601",
      "born": "About 31 August 1601, Tourouvre, Perche, France",
      "spouse": "gillesF",
      "children": [
        "guillaumeF"
      ],
      "story": "Born at Tourouvre in the Perche, mother of the pioneer Guillaume Fournier.",
      "sources": [
        "nosFournierChain"
      ],
      "places": [
        "coulmer"
      ]
    },
    {
      "id": "guillaumeHebert",
      "name": "Guillaume Hébert",
      "short": "Guillaume Hébert",
      "branch": "fournier",
      "gen": 9,
      "tree": true,
      "lifespan": "c. 1614–1639",
      "born": "About 1614, Paris, France",
      "died": "23 September 1639, Quebec, New France",
      "parents": [
        "louisHebert",
        "marieRollet"
      ],
      "spouse": "heleneDesportes",
      "children": [
        "francoiseHebert"
      ],
      "story": "Born in Paris about 1614, son of Louis Hébert and Marie Rollet. He came to Quebec with his parents in June 1617. He married Hélène Desportes on 1 October 1634 at Notre-Dame de Québec and died in 1639.",
      "notes": [
        "Primary cited: Fichier Origine #17080, Notre-Dame-de-Québec register, via WikiTree Hebert-1547."
      ],
      "sources": [
        "wikitreeHebert"
      ],
      "places": [
        "paris",
        "quebec"
      ]
    },
    {
      "id": "heleneDesportes",
      "name": "Marie-Hélène Desportes",
      "short": "Hélène Desportes",
      "branch": "fournier",
      "gen": 9,
      "tree": true,
      "lifespan": "c. 1620–1675",
      "born": "About 1620, Quebec, New France",
      "died": "24 June 1675, Quebec, New France",
      "spouse": "guillaumeHebert",
      "children": [
        "francoiseHebert"
      ],
      "story": "Widely recognized as the first European child born in New France, daughter of Pierre Desportes (about 1594–1629) of Lisieux, Normandy, and Françoise Langlois. She married Guillaume Hébert in 1634.",
      "notes": [
        "Primary cited via WikiTree Hebert-1547 and Desportes-5."
      ],
      "sources": [
        "wikitreeHebert"
      ],
      "places": [
        "quebec"
      ]
    },
    {
      "id": "louisHebert",
      "name": "Louis Hébert",
      "short": "Louis Hébert",
      "branch": "fournier",
      "gen": 10,
      "tree": true,
      "lifespan": "c. 1575–1627",
      "born": "About 1575, Paris (rue Saint-Honoré), France",
      "died": "25 January 1627, Quebec, New France",
      "parents": [
        "nicolasHebert",
        "jacquelinePajot"
      ],
      "spouse": "marieRollet",
      "children": [
        "guillaumeHebert"
      ],
      "story": "An apothecary born in Paris about 1575, son of Nicolas Hébert and Jacqueline Pajot. He married Marie Rollet on 19 February 1601 at the church of Saint-Sulpice in Paris. He went to Acadia in 1606 and in 1617 settled at Quebec with his family, becoming the first permanent French colonist in New France. He died at Quebec in January 1627.",
      "notes": [
        "Primary: Dictionary of Canadian Biography, vol. 1; Minutier Central des Notaires de Paris."
      ],
      "sources": [
        "wikitreeHebert"
      ],
      "places": [
        "paris",
        "quebec"
      ]
    },
    {
      "id": "marieRollet",
      "name": "Marie Rollet",
      "short": "Marie Rollet",
      "branch": "fournier",
      "gen": 10,
      "tree": true,
      "lifespan": "c. 1580–1649",
      "born": "About 1580, Saint-Germain-des-Prés, Paris, France",
      "died": "27 May 1649, Quebec, New France",
      "spouse": "louisHebert",
      "children": [
        "guillaumeHebert"
      ],
      "story": "Daughter of Jean Rollet and Anne Cogu of Paris. She married Louis Hébert in 1601, came with him to Quebec in 1617, and died there in 1649.",
      "notes": [
        "Primary: Dictionary of Canadian Biography, vol. 1."
      ],
      "sources": [
        "wikitreeHebert"
      ],
      "places": [
        "paris",
        "quebec"
      ]
    },
    {
      "id": "nicolasHebert",
      "name": "Nicolas Hébert",
      "short": "Nicolas Hébert",
      "branch": "fournier",
      "gen": 11,
      "tree": true,
      "lifespan": "c. 1545–1600",
      "born": "About 1545, Saint-Germain-des-Prés, Paris, France",
      "died": "1600, Paris, France",
      "spouse": "jacquelinePajot",
      "children": [
        "louisHebert"
      ],
      "story": "An apothecary and grocer in Paris, apothecary to the Queen Mother Catherine de' Medici, and father of Louis Hébert.",
      "notes": [
        "Primary archival study: Madeleine Jurgens, Minutier Central, Archives nationales, FCAGR vol. V (1975), pp. 35–73; Fournier & Macouin (2016), p. 102."
      ],
      "sources": [
        "wikitreeHebert"
      ],
      "places": [
        "paris"
      ]
    },
    {
      "id": "jacquelinePajot",
      "name": "Jacqueline Pajot",
      "short": "Jacqueline Pajot",
      "branch": "fournier",
      "gen": 11,
      "tree": true,
      "lifespan": "c. 1547–bef. 1580",
      "born": "About 1547, Paris, France",
      "died": "Before 15 July 1580, Paris, France",
      "parents": [
        "simonPajot",
        "jeanneGuerineau"
      ],
      "spouse": "nicolasHebert",
      "children": [
        "louisHebert"
      ],
      "story": "Daughter of Simon Pajot and Jeanne Guérineau. Her marriage to Nicolas Hébert, about 1564–1568, was her third.",
      "notes": [
        "Primary archival study: Jurgens (1975)."
      ],
      "sources": [
        "wikitreeHebert"
      ],
      "places": [
        "paris"
      ]
    },
    {
      "id": "simonPajot",
      "name": "Simon Pajot",
      "short": "Simon Pajot",
      "branch": "fournier",
      "gen": 12,
      "tree": true,
      "lifespan": "c. 1510–bef. 1563",
      "born": "About 1510, Paris, France",
      "died": "Before 9 November 1563, Paris, France",
      "spouse": "jeanneGuerineau",
      "children": [
        "jacquelinePajot"
      ],
      "story": "A master tallow candle-maker in Paris. An inventory of his estate was drawn up on 9 November 1563.",
      "notes": [
        "Primary archival study: Jurgens (1975)."
      ],
      "sources": [
        "wikitreeHebert"
      ],
      "places": [
        "paris"
      ]
    },
    {
      "id": "jeanneGuerineau",
      "name": "Jeanne Guérineau",
      "short": "J. Guérineau",
      "branch": "fournier",
      "gen": 12,
      "tree": true,
      "lifespan": "c. 1510–bef. 1572",
      "born": "About 1510, Paris, France",
      "died": "Before 16 October 1572, Paris, France",
      "parents": [
        "claudeGuerineau",
        "margueriteJumault"
      ],
      "spouse": "simonPajot",
      "children": [
        "jacquelinePajot"
      ],
      "story": "Daughter of Claude Guérineau and Marguerite Jumault of the rue Saint-Honoré, and wife of Simon Pajot.",
      "notes": [
        "Primary archival study: Jurgens (1975); Fournier & Macouin (2016), p. 102."
      ],
      "sources": [
        "wikitreeHebert"
      ],
      "places": [
        "paris"
      ]
    },
    {
      "id": "claudeGuerineau",
      "name": "Claude Guérineau",
      "short": "C. Guérineau",
      "branch": "fournier",
      "gen": 13,
      "tree": true,
      "lifespan": "c. 1465–bef. 1526",
      "born": "About 1465, Paris, France",
      "died": "Before 1526, Paris, France",
      "spouse": "margueriteJumault",
      "children": [
        "jeanneGuerineau"
      ],
      "story": "An oil merchant and tallow candle-maker living on the rue Saint-Honoré in Paris.",
      "notes": [
        "Primary archival study: Jurgens (1975)."
      ],
      "sources": [
        "wikitreeHebert"
      ],
      "places": [
        "paris"
      ]
    },
    {
      "id": "margueriteJumault",
      "name": "Marguerite Jumault",
      "short": "M. Jumault",
      "branch": "fournier",
      "gen": 13,
      "tree": true,
      "lifespan": "c. 1475–bef. 1537",
      "born": "About 1475, Paris, France",
      "died": "Before April 1537, Paris, France",
      "parents": [
        "jacquesJumault",
        "jeanneDupre"
      ],
      "spouse": "claudeGuerineau",
      "children": [
        "jeanneGuerineau"
      ],
      "story": "Daughter of Jacques Jumault and Jeanne Dupré; she married Claude Guérineau about 1495.",
      "notes": [
        "Primary archival study: Jurgens (1975)."
      ],
      "sources": [
        "wikitreeHebert"
      ],
      "places": [
        "paris"
      ]
    },
    {
      "id": "jacquesJumault",
      "name": "Jacques Jumault",
      "short": "Jacques Jumault",
      "branch": "fournier",
      "gen": 14,
      "tree": true,
      "lifespan": "c. 1445–c. 1481",
      "born": "About 1445, Paris, France",
      "died": "About 1481, Paris, France",
      "spouse": "jeanneDupre",
      "children": [
        "margueriteJumault"
      ],
      "story": "Of Paris, husband of Jeanne Dupré and father of Marguerite Jumault.",
      "notes": [
        "Primary archival study: Jurgens (1975)."
      ],
      "sources": [
        "wikitreeHebert"
      ],
      "places": [
        "paris"
      ]
    },
    {
      "id": "jeanneDupre",
      "name": "Jeanne Dupré",
      "short": "Jeanne Dupré",
      "branch": "fournier",
      "gen": 14,
      "tree": true,
      "lifespan": "c. 1455–1537",
      "born": "About 1455, Paris, France",
      "died": "An inventory of her estate was drawn up in April 1537, Paris, France",
      "parents": [
        "guillaumeDupre"
      ],
      "spouse": "jacquesJumault",
      "children": [
        "margueriteJumault"
      ],
      "story": "Daughter of Guillaume Dupré and wife of Jacques Jumault.",
      "notes": [
        "Primary archival study: Jurgens (1975)."
      ],
      "sources": [
        "wikitreeHebert"
      ],
      "places": [
        "paris"
      ]
    },
    {
      "id": "guillaumeDupre",
      "name": "Guillaume Dupré",
      "short": "Guillaume Dupré",
      "branch": "fournier",
      "gen": 15,
      "tree": true,
      "lifespan": "b. c. 1425",
      "born": "About 1425, Paris, France",
      "children": [
        "jeanneDupre"
      ],
      "story": "Of Paris, living after 1464, and the earliest known ancestor on this branch, seventeen generations before Joseph Raymond Gendron.",
      "notes": [
        "Secondary citing Jurgens (1975): WikiTree Jumault-1."
      ],
      "sources": [
        "wikitreeHebert"
      ],
      "places": [
        "paris"
      ]
    }
  ],
  "sources": [
    {
      "id": "raymondObit",
      "title": "Obituary of Joseph Raymond Gendron",
      "kind": "Primary · Newspaper obituary",
      "repo": "Red Deer Advocate, 14 June 2010",
      "date": "14 June 2010",
      "href": "https://reddeeradvocate.com/2010/06/14/joesph-gendron/",
      "place": "lacombe",
      "people": [
        "raymondG",
        "celestinG",
        "alidaV"
      ],
      "facts": [
        "Joseph Raymond Gendron died 14 June 2010 at Lacombe, Alberta",
        "Names his parents Célestin Gendron and Alida Villeneuve"
      ]
    },
    {
      "id": "alidaObit",
      "title": "Obituary of Alida Villeneuve",
      "kind": "Primary · Newspaper obituary",
      "repo": "Le Quotidien / Le Progrès Dimanche, 26 November 2002, via Fédération québécoise des sociétés de généalogie #122155",
      "date": "24 November 2002",
      "href": "https://www.federationgenealogie.qc.ca/avis/122155",
      "place": "metabetchouan",
      "people": [
        "alidaV",
        "celestinG",
        "raymondG"
      ],
      "facts": [
        "Died 24 November 2002 at Métabetchouan, aged 88 years and 10 months, formerly of Saint-Nazaire",
        "Funeral 27 November 2002 at the Saint-Nazaire church; burial in the parish cemetery",
        "Widow of Célestin Gendron",
        "Names her children"
      ]
    },
    {
      "id": "shlsjAlida",
      "title": "Baptism of Marie Anita Jeannida Villeneuve, Delisle",
      "kind": "Primary · Parish register extraction",
      "repo": "Société d'histoire du Lac-Saint-Jean, Genaise fiche #21722",
      "date": "29 January 1914",
      "href": "https://www.shlsj.org/genaise/fiches-completes?motherLastName=tre&page=86",
      "place": "delisle",
      "people": [
        "alidaV",
        "josephVilleneuve",
        "marieTremblay"
      ],
      "facts": [
        "Born 28 January 1914, baptized 29 January 1914, Saint-Coeur-de-Marie (Delisle)",
        "Parents: Joseph Villeneuve and Marie Tremblay",
        "Godparents: David Dallaire and Sophie Villeneuve"
      ]
    },
    {
      "id": "nosCelestin",
      "title": "NosOrigines: Célestin Gendreau (Gendron) and Anita-Jeannette-Alida Villeneuve",
      "kind": "Secondary · Compiled genealogy",
      "repo": "NosOrigines.qc.ca #1259842 and #1259843",
      "date": "1901–2002",
      "href": "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1259842&partID=1259849",
      "place": "stnazaire",
      "people": [
        "celestinG",
        "alidaV",
        "noelGendreau",
        "alphonsineF",
        "josephVilleneuve",
        "marieTremblay"
      ],
      "facts": [
        "Célestin Gendreau baptized 9 January 1901, St-Michel-de-Percé; died 17 October 1989",
        "Married Anita-Jeannette-Alida Villeneuve 9 July 1936, Saint-Nazaire",
        "Also lists a marriage of a Célestin Gendreau to Adeline Dorion, 19 April 1927, Montreal"
      ]
    },
    {
      "id": "nosNoel",
      "title": "NosOrigines: Noël Gendreau and Alphonsine Fournier",
      "kind": "Secondary · Compiled genealogy",
      "repo": "NosOrigines.qc.ca #1259819 and #426518",
      "date": "1868–1974",
      "href": "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?genealogie=Gendreau_Noel&pid=1259819",
      "place": "perce",
      "people": [
        "noelGendreau",
        "alphonsineF",
        "celestinG",
        "alphonseG1904",
        "floreG",
        "lucienG"
      ],
      "facts": [
        "Noël born 25 December 1868, died 18 June 1943, St-Michel-de-Percé",
        "Alphonsine born 7 October 1879, Barachois; died 7 January 1974, Percé",
        "Married 30 January 1900, St-Pierre-de-la-Malbaie",
        "Children Célestin (1901), Alphonse (1904), Flore (1905–1914), Lucien (1909–1923)",
        "Alphonsine remarried Eugène Laberge 29 October 1944"
      ]
    },
    {
      "id": "man8roveGendron",
      "title": "Man8rove: Célestin Gendron and Alphonsine Fournier",
      "kind": "Secondary · Compiled genealogy",
      "repo": "Man8rove",
      "date": "1879–1989",
      "href": "https://man8rove.com/en/profile/u1il3v4al-celestin-gendron",
      "place": "perce",
      "people": [
        "celestinG",
        "noelGendreau",
        "alphonsineF"
      ],
      "facts": [
        "Célestin Gendron 1901–1989",
        "Alphonsine Fournier 1879–1974"
      ]
    },
    {
      "id": "census1901Noel",
      "title": "1901 Census of Canada: household of Noël Gendreau, Percé",
      "kind": "Primary · Census index",
      "repo": "Automated Genealogy index, Gaspé / Percé, district sdid 3289, household 17",
      "date": "1901",
      "href": "http://automatedgenealogy.com/census/DisplayHousehold.jsp?sdid=3289&household=17",
      "place": "perce",
      "people": [
        "noelGendreau",
        "alphonsineF"
      ],
      "facts": [
        "Noël Gendreau, born 25 December 1866 (index), age 34",
        "Wife Marie"
      ]
    },
    {
      "id": "nosGendreauChain",
      "title": "NosOrigines: the Gendreau chain from Lange-Joseph to Jacques (1667)",
      "kind": "Secondary · Compiled genealogy citing BMS2000, PRDH and parish registers",
      "repo": "NosOrigines.qc.ca #974709, #974713, #42509, #194432, #55997, #56001, #974960",
      "date": "1667–1908",
      "place": "montmagny",
      "people": [
        "langeJoseph",
        "charlotteDorion",
        "pierreG1795",
        "roseLanglois",
        "jacquesG1752",
        "martheThibault",
        "jacquesG1727",
        "marianneGagne",
        "jacquesG1694",
        "elisabethDandurand",
        "jacquesG1667"
      ],
      "facts": [
        "Lange-Joseph Gendreau 1839–1908, fisherman, married Charlotte Dorion 1860",
        "Pierre Gendreau born 13 April 1795 Montmagny, died 18 May 1863 Percé; married Rose Langlois 16 September 1828",
        "Four generations of Jacques Gendreau: 1752–1832, 1727–1811, 1694–1780, 1667–1739"
      ]
    },
    {
      "id": "wikitreePierre1633",
      "title": "WikiTree Gendreau-228: Pierre Gendreau (1633–bef. 1673)",
      "kind": "Secondary · Compiled genealogy citing primary archives",
      "repo": "WikiTree, citing Archives départementales de Charente-Maritime GG9, notary Guillaume Audouart, and the Château-Richer register",
      "date": "1633–1673",
      "href": "https://www.wikitree.com/wiki/Gendreau-228",
      "place": "oleron",
      "people": [
        "pierreGendreau1633",
        "jeanneGarnier",
        "georgesGendron",
        "jeanneCoulon"
      ],
      "facts": [
        "Baptized 31 January 1633, Saint-Denis-d'Oléron (NosOrigines gives 3 January 1633)",
        "Parents Georges Gendron and Jeanne Coulon",
        "Marriage contract 12 January 1663, notary Guillaume Audouart",
        "Married Jeanne Garnier 24 January 1663, Château-Richer",
        "Died before 24 October 1673"
      ]
    },
    {
      "id": "wikitreeJacques1667",
      "title": "WikiTree Gendreau-39 and Dalleray-6: Jacques Gendreau and Marie-Anne Dalleray",
      "kind": "Secondary · Compiled genealogy citing primary registers",
      "repo": "WikiTree",
      "date": "1667–1739",
      "href": "https://www.wikitree.com/wiki/Gendreau-39",
      "place": "ileorleans",
      "people": [
        "jacquesG1667",
        "marianneDalleray",
        "jacquesG1694"
      ],
      "facts": [
        "Jacques born 7 February 1667, baptized 8 February 1667 as Jacques Gandron",
        "Married Marie-Anne Dalleray 12 February 1691, Saint-Pierre, Île d'Orléans",
        "Buried 26 April 1739, Saint-Laurent, Île d'Orléans"
      ]
    },
    {
      "id": "wikitreeBacon",
      "title": "WikiTree Bacon-4229: Josephte (Joséphine) Bacon",
      "kind": "Secondary · Compiled genealogy citing primary records",
      "repo": "WikiTree, citing IGD Percé / Douglastown acts and the 1881, 1891 and 1901 censuses",
      "date": "1841–1911",
      "href": "https://www.wikitree.com/wiki/Bacon-4229",
      "place": "douglastown",
      "people": [
        "josephteBacon",
        "josephF1826",
        "alphonsineF",
        "veroniqueChicoine"
      ],
      "facts": [
        "Born 1 March 1841, baptized 6 June 1841, Percé",
        "Married Joseph Fournier 19 May 1864, Douglastown",
        "Alphonsine born 7 October 1879, Barachois"
      ]
    },
    {
      "id": "nosFournierChain",
      "title": "NosOrigines and WikiTree: the Fournier chain from Joseph (1826) to Guillaume",
      "kind": "Secondary · Compiled genealogy citing primary records",
      "repo": "NosOrigines.qc.ca #1555117, #974728, #952587, #343945, #410367, #7254; WikiTree Fournier-1017 citing PRDH pioneer #27621",
      "date": "1651–1891",
      "href": "https://www.wikitree.com/wiki/Fournier-1017",
      "place": "stjeanportjoli",
      "people": [
        "josephF1826",
        "josephF1796",
        "anselmeF",
        "mlouisePlante",
        "louisF1740",
        "madeleineJean",
        "louisF1713",
        "margueriteLetourneau",
        "charlesF",
        "elisabethBouchard",
        "guillaumeF",
        "francoiseHebert"
      ],
      "facts": [
        "Joseph Fournier born 1826 Percé; his father Joseph married Véronique Chicoine 6 December 1821",
        "Anselme married Marie-Louise Plante 16 July 1792, Saint-Jean-Port-Joli",
        "Louis (1740) married Madeleine Jean 11 January 1759; Louis (1713) married Marguerite Létourneau 12 January 1739, L'Islet",
        "Charles Fournier married Élisabeth-Agnès Bouchard 13 July 1699, Cap-Saint-Ignace",
        "Guillaume Fournier married Françoise Hébert 20 November 1651, Notre-Dame de Québec"
      ]
    },
    {
      "id": "wikitreeHebert",
      "title": "WikiTree: the Hébert family and its Parisian ancestry",
      "kind": "Secondary · Compiled genealogy citing Fichier Origine, the Dictionary of Canadian Biography and Paris notarial studies",
      "repo": "WikiTree Hebert-1547, Hebert-1312, Jumault-1; Madeleine Jurgens, FCAGR vol. V (1975); Fournier & Macouin (2016)",
      "date": "c. 1425–1675",
      "href": "https://www.wikitree.com/wiki/Hebert-1312",
      "place": "paris",
      "people": [
        "guillaumeHebert",
        "heleneDesportes",
        "louisHebert",
        "marieRollet",
        "nicolasHebert",
        "jacquelinePajot",
        "simonPajot",
        "jeanneGuerineau",
        "claudeGuerineau",
        "margueriteJumault",
        "jacquesJumault",
        "jeanneDupre",
        "guillaumeDupre"
      ],
      "facts": [
        "Guillaume Hébert born about 1614 Paris, arrived Quebec June 1617, died 23 September 1639",
        "Louis Hébert born about 1575 Paris, married Marie Rollet 19 February 1601, Saint-Sulpice, died 25 January 1627 Quebec",
        "Nicolas Hébert, apothecary to Catherine de' Medici, and Jacqueline Pajot",
        "Simon Pajot and Jeanne Guérineau; Claude Guérineau and Marguerite Jumault; Jacques Jumault and Jeanne Dupré",
        "Guillaume Dupré born about 1425, living 1464, Paris"
      ]
    }
  ],
  "places": [
    {
      "id": "perce",
      "name": "St-Michel-de-Percé",
      "region": "Gaspésie, Quebec, Canada",
      "lat": 48.5239,
      "lng": -64.2128,
      "era": "1799–1974",
      "eras": [
        "1700",
        "1800",
        "1900"
      ],
      "text": "Percé, at the tip of the Gaspé Peninsula. Pierre Gendreau settled here from Montmagny, and his descendants Lange-Joseph and Noël Gendreau lived here; Célestin was baptized here in 1901. The Fournier family of Alphonsine also lived at Percé.",
      "people": [
        "pierreG1795",
        "roseLanglois",
        "langeJoseph",
        "charlotteDorion",
        "noelGendreau",
        "celestinG",
        "alphonseG1904",
        "floreG",
        "lucienG",
        "josephF1796",
        "veroniqueChicoine",
        "josephF1826",
        "josephteBacon",
        "alphonsineF"
      ]
    },
    {
      "id": "barachois",
      "name": "Barachois (St-Pierre-de-la-Malbaie)",
      "region": "Gaspésie, Quebec, Canada",
      "lat": 48.6167,
      "lng": -64.2833,
      "era": "1879–1900",
      "eras": [
        "1800",
        "1900"
      ],
      "text": "Village just north of Percé where Marie-Alphonsine Fournier was born in 1879 and where she married Noël Gendreau on 30 January 1900.",
      "people": [
        "alphonsineF",
        "noelGendreau",
        "josephteBacon"
      ]
    },
    {
      "id": "douglastown",
      "name": "Douglastown",
      "region": "Gaspésie, Quebec, Canada",
      "lat": 48.7667,
      "lng": -64.3833,
      "era": "1864",
      "eras": [
        "1800"
      ],
      "text": "Where Joseph Fournier and Marie-Josephte Bacon married on 19 May 1864.",
      "people": [
        "josephF1826",
        "josephteBacon"
      ]
    },
    {
      "id": "stnazaire",
      "name": "Saint-Nazaire",
      "region": "Saguenay–Lac-Saint-Jean, Quebec, Canada",
      "lat": 48.5833,
      "lng": -71.5333,
      "era": "1936–2002",
      "eras": [
        "1900",
        "2000"
      ],
      "text": "Where Célestin Gendron and Alida Villeneuve married on 9 July 1936 and where both were buried (1989 and 2002). Here the family name Gendreau came to be written Gendron.",
      "people": [
        "celestinG",
        "alidaV"
      ]
    },
    {
      "id": "delisle",
      "name": "Saint-Coeur-de-Marie (Delisle)",
      "region": "Saguenay–Lac-Saint-Jean, Quebec, Canada",
      "lat": 48.6378,
      "lng": -71.7081,
      "era": "1914",
      "eras": [
        "1900"
      ],
      "text": "Where Alida Villeneuve was born on 28 January 1914, daughter of Joseph Villeneuve and Marie Tremblay.",
      "people": [
        "alidaV",
        "josephVilleneuve",
        "marieTremblay"
      ]
    },
    {
      "id": "metabetchouan",
      "name": "Métabetchouan-Lac-à-la-Croix",
      "region": "Saguenay–Lac-Saint-Jean, Quebec, Canada",
      "lat": 48.4333,
      "lng": -71.8667,
      "era": "2002",
      "eras": [
        "2000"
      ],
      "text": "Where Alida Villeneuve died on 24 November 2002.",
      "people": [
        "alidaV"
      ]
    },
    {
      "id": "lacombe",
      "name": "Lacombe",
      "region": "Alberta, Canada",
      "lat": 52.4683,
      "lng": -113.7369,
      "era": "2010",
      "eras": [
        "2000"
      ],
      "text": "Where Joseph Raymond Gendron died on 14 June 2010.",
      "people": [
        "raymondG"
      ]
    },
    {
      "id": "montmagny",
      "name": "Montmagny (St-Thomas)",
      "region": "Chaudière-Appalaches, Quebec, Canada",
      "lat": 46.9806,
      "lng": -70.5547,
      "era": "1699–1832",
      "eras": [
        "1600",
        "1700",
        "1800"
      ],
      "text": "Home of four generations of Jacques Gendreau and of the Fourniers. Guillaume Fournier died here in 1699, and Pierre Gendreau was born here in 1795 before moving to Percé.",
      "people": [
        "guillaumeF",
        "francoiseHebert",
        "charlesF",
        "louisF1713",
        "jacquesG1694",
        "elisabethDandurand",
        "jacquesG1727",
        "marianneGagne",
        "jacquesG1752",
        "martheThibault",
        "pierreG1795"
      ]
    },
    {
      "id": "stjeanportjoli",
      "name": "Saint-Jean-Port-Joli",
      "region": "Chaudière-Appalaches, Quebec, Canada",
      "lat": 47.2158,
      "lng": -70.2711,
      "era": "1792–1841",
      "eras": [
        "1700",
        "1800"
      ],
      "text": "Where Louis Fournier (1713 and 1740), Anselme Fournier and Marie-Louise Plante lived and were buried.",
      "people": [
        "louisF1713",
        "louisF1740",
        "madeleineJean",
        "anselmeF",
        "mlouisePlante"
      ]
    },
    {
      "id": "lislet",
      "name": "L'Islet (Notre-Dame-de-Bonsecours)",
      "region": "Chaudière-Appalaches, Quebec, Canada",
      "lat": 47.1297,
      "lng": -70.3703,
      "era": "1739–1778",
      "eras": [
        "1700"
      ],
      "text": "Where Louis Fournier married Marguerite Létourneau in 1739, where Louis (1740) and Madeleine Jean were born, and where Jacques Gendreau married Marthe Thibault in 1778.",
      "people": [
        "louisF1713",
        "margueriteLetourneau",
        "louisF1740",
        "madeleineJean",
        "jacquesG1752",
        "martheThibault"
      ]
    },
    {
      "id": "capstignace",
      "name": "Cap-Saint-Ignace",
      "region": "Chaudière-Appalaches, Quebec, Canada",
      "lat": 47.0333,
      "lng": -70.46,
      "era": "1677–1699",
      "eras": [
        "1600"
      ],
      "text": "Birthplace of Élisabeth-Agnès Bouchard in 1677 and where she married Charles Fournier in 1699.",
      "people": [
        "charlesF",
        "elisabethBouchard"
      ]
    },
    {
      "id": "stfrancois",
      "name": "Saint-François-de-la-Rivière-du-Sud",
      "region": "Chaudière-Appalaches, Quebec, Canada",
      "lat": 46.8833,
      "lng": -70.5833,
      "era": "1751",
      "eras": [
        "1700"
      ],
      "text": "Where Jacques Gendreau (1727) married Marie-Anne Gagné on 19 April 1751.",
      "people": [
        "jacquesG1727",
        "marianneGagne"
      ]
    },
    {
      "id": "ileorleans",
      "name": "Île d'Orléans (Saint-Laurent & Saint-Pierre)",
      "region": "Quebec, Canada",
      "lat": 46.8833,
      "lng": -70.9833,
      "era": "1691–1739",
      "eras": [
        "1600",
        "1700"
      ],
      "text": "Where Jacques Gendreau married Marie-Anne Dalleray at Saint-Pierre in 1691, and where he was buried at Saint-Laurent in 1739; their son Jacques was born at Saint-Laurent in 1694.",
      "people": [
        "jacquesG1667",
        "marianneDalleray",
        "jacquesG1694"
      ]
    },
    {
      "id": "chateauricher",
      "name": "Château-Richer & L'Ange-Gardien",
      "region": "Côte-de-Beaupré, Quebec, Canada",
      "lat": 46.9667,
      "lng": -71.0167,
      "era": "1663–1673",
      "eras": [
        "1600"
      ],
      "text": "Where the pioneer Pierre Gendreau married Jeanne Garnier on 24 January 1663, and where their son Jacques was baptized in 1667.",
      "people": [
        "pierreGendreau1633",
        "jeanneGarnier",
        "jacquesG1667"
      ]
    },
    {
      "id": "quebec",
      "name": "Québec City (Notre-Dame de Québec)",
      "region": "Quebec, Canada",
      "lat": 46.8139,
      "lng": -71.208,
      "era": "1617–1677",
      "eras": [
        "1600"
      ],
      "text": "Where Louis Hébert settled with his family in 1617 and died in 1627; where Guillaume Hébert married Hélène Desportes in 1634, Françoise Hébert was baptized in 1638, Guillaume Fournier married her in 1651, and Charles Fournier was born in 1677.",
      "people": [
        "louisHebert",
        "marieRollet",
        "guillaumeHebert",
        "heleneDesportes",
        "francoiseHebert",
        "guillaumeF",
        "charlesF"
      ]
    },
    {
      "id": "oleron",
      "name": "Saint-Denis-d'Oléron (Île d'Oléron)",
      "region": "Charente-Maritime, France",
      "lat": 46.0347,
      "lng": -1.3786,
      "era": "c. 1610–1633",
      "eras": [
        "1600"
      ],
      "text": "On the Île d'Oléron in Saintonge, home of Georges Gendron and Jeanne Coulon and birthplace of the pioneer Pierre Gendreau and of Jeanne Garnier.",
      "people": [
        "georgesGendron",
        "jeanneCoulon",
        "pierreGendreau1633",
        "jeanneGarnier"
      ]
    },
    {
      "id": "coulmer",
      "name": "Coulmer (Coulimer) & Tourouvre",
      "region": "Orne, Perche, France",
      "lat": 48.4833,
      "lng": 0.4667,
      "era": "c. 1597–1623",
      "eras": [
        "1500",
        "1600"
      ],
      "text": "In the Perche, origin of Gilles Fournier and of the pioneer Guillaume Fournier; Noëlle Gageut was born at nearby Tourouvre.",
      "people": [
        "gillesF",
        "noelleGageut",
        "guillaumeF"
      ]
    },
    {
      "id": "paris",
      "name": "Paris (rue Saint-Honoré, Saint-Sulpice, Saint-Germain-des-Prés)",
      "region": "Île-de-France, France",
      "lat": 48.8566,
      "lng": 2.3522,
      "era": "c. 1425–1617",
      "eras": [
        "1400",
        "1500",
        "1600"
      ],
      "text": "Home of the Dupré, Jumault, Guérineau, Pajot, Hébert and Rollet families from about 1425. Louis Hébert was born near the rue Saint-Honoré and married Marie Rollet at Saint-Sulpice in 1601.",
      "people": [
        "guillaumeDupre",
        "jeanneDupre",
        "jacquesJumault",
        "margueriteJumault",
        "claudeGuerineau",
        "jeanneGuerineau",
        "simonPajot",
        "jacquelinePajot",
        "nicolasHebert",
        "louisHebert",
        "marieRollet",
        "guillaumeHebert"
      ]
    }
  ],
  "timeline": [
    {
      "year": "c. 1425",
      "sort": 1425,
      "title": "Guillaume Dupré is born in Paris",
      "text": "The earliest known ancestor on the Gendron branch, living in Paris after 1464.",
      "people": [
        "guillaumeDupre"
      ]
    },
    {
      "year": "c. 1495",
      "sort": 1495,
      "title": "Claude Guérineau marries Marguerite Jumault",
      "text": "Married in Paris; Claude was an oil merchant and tallow candle-maker on the rue Saint-Honoré.",
      "people": [
        "claudeGuerineau",
        "margueriteJumault"
      ]
    },
    {
      "year": "c. 1565",
      "sort": 1565,
      "title": "Nicolas Hébert marries Jacqueline Pajot",
      "text": "Nicolas, apothecary to Queen Mother Catherine de' Medici, married Jacqueline, daughter of Simon Pajot and Jeanne Guérineau.",
      "people": [
        "nicolasHebert",
        "jacquelinePajot"
      ]
    },
    {
      "year": "1601",
      "sort": 1601,
      "title": "Louis Hébert marries Marie Rollet in Paris",
      "text": "Married 19 February 1601 at the church of Saint-Sulpice.",
      "people": [
        "louisHebert",
        "marieRollet"
      ]
    },
    {
      "year": "1617",
      "sort": 1617,
      "title": "Louis Hébert settles at Quebec",
      "text": "Louis Hébert arrived with his family, including his son Guillaume, in June 1617, becoming the first permanent French colonist in New France.",
      "people": [
        "louisHebert",
        "marieRollet",
        "guillaumeHebert"
      ]
    },
    {
      "year": "1627",
      "sort": 1627,
      "title": "Louis Hébert dies at Quebec",
      "text": "Died 25 January 1627.",
      "people": [
        "louisHebert"
      ]
    },
    {
      "year": "1633",
      "sort": 1633,
      "title": "Pierre Gendreau is baptized on the Île d'Oléron",
      "text": "Baptized in January 1633 at Saint-Denis-d'Oléron (31 or 3 January, depending on the source).",
      "people": [
        "pierreGendreau1633",
        "georgesGendron",
        "jeanneCoulon"
      ]
    },
    {
      "year": "1634",
      "sort": 1634,
      "title": "Guillaume Hébert marries Hélène Desportes",
      "text": "Married 1 October 1634 at Notre-Dame de Québec; Hélène is regarded as the first European child born in New France.",
      "people": [
        "guillaumeHebert",
        "heleneDesportes"
      ]
    },
    {
      "year": "1651",
      "sort": 1651,
      "title": "Guillaume Fournier marries Françoise Hébert",
      "text": "Married 20 November 1651 at Notre-Dame de Québec.",
      "people": [
        "guillaumeF",
        "francoiseHebert"
      ]
    },
    {
      "year": "1663",
      "sort": 1663,
      "title": "Pierre Gendreau marries Jeanne Garnier",
      "text": "Married 24 January 1663 at Château-Richer, after a marriage contract of 12 January 1663.",
      "people": [
        "pierreGendreau1633",
        "jeanneGarnier"
      ]
    },
    {
      "year": "1667",
      "sort": 1667,
      "title": "Jacques Gendreau is born",
      "text": "Born 7 February 1667 and baptized as Jacques Gandron at Château-Richer.",
      "people": [
        "jacquesG1667"
      ]
    },
    {
      "year": "1691",
      "sort": 1691,
      "title": "Jacques Gendreau marries Marie-Anne Dalleray",
      "text": "Married 12 February 1691 at Saint-Pierre, Île d'Orléans.",
      "people": [
        "jacquesG1667",
        "marianneDalleray"
      ]
    },
    {
      "year": "1699",
      "sort": 1699,
      "title": "Charles Fournier marries; Guillaume Fournier dies",
      "text": "Charles married Élisabeth-Agnès Bouchard at Cap-Saint-Ignace on 13 July 1699; his father Guillaume died at Montmagny on 24 October 1699.",
      "people": [
        "charlesF",
        "elisabethBouchard",
        "guillaumeF"
      ]
    },
    {
      "year": "1739",
      "sort": 1739,
      "title": "Louis Fournier marries Marguerite Létourneau",
      "text": "Married 12 January 1739 at L'Islet. Jacques Gendreau (1667) was buried on the Île d'Orléans the same year.",
      "people": [
        "louisF1713",
        "margueriteLetourneau",
        "jacquesG1667"
      ]
    },
    {
      "year": "1751",
      "sort": 1751,
      "title": "Jacques Gendreau marries Marie-Anne Gagné",
      "text": "Married 19 April 1751 at Saint-François-de-la-Rivière-du-Sud.",
      "people": [
        "jacquesG1727",
        "marianneGagne"
      ]
    },
    {
      "year": "1778",
      "sort": 1778,
      "title": "Jacques Gendreau marries Marthe Thibault",
      "text": "Married 22 June 1778 at L'Islet-sur-Mer.",
      "people": [
        "jacquesG1752",
        "martheThibault"
      ]
    },
    {
      "year": "1828",
      "sort": 1828,
      "title": "Pierre Gendreau marries Rose Langlois at Percé",
      "text": "Married 16 September 1828 at St-Michel-de-Percé, where the Montmagny-born Pierre had settled.",
      "people": [
        "pierreG1795",
        "roseLanglois"
      ]
    },
    {
      "year": "1860",
      "sort": 1860,
      "title": "Lange-Joseph Gendreau marries Charlotte Dorion",
      "text": "Married in 1860 at Percé.",
      "people": [
        "langeJoseph",
        "charlotteDorion"
      ]
    },
    {
      "year": "1864",
      "sort": 1864,
      "title": "Joseph Fournier marries Marie-Josephte Bacon",
      "text": "Married 19 May 1864 at Douglastown.",
      "people": [
        "josephF1826",
        "josephteBacon"
      ]
    },
    {
      "year": "1900",
      "sort": 1900,
      "title": "Noël Gendreau marries Marie-Alphonsine Fournier",
      "text": "Married 30 January 1900 at St-Pierre-de-la-Malbaie (Barachois).",
      "people": [
        "noelGendreau",
        "alphonsineF"
      ]
    },
    {
      "year": "1901",
      "sort": 1901,
      "title": "Célestin Gendreau is baptized at Percé",
      "text": "Baptized 9 January 1901 at St-Michel-de-Percé.",
      "people": [
        "celestinG",
        "noelGendreau",
        "alphonsineF"
      ]
    },
    {
      "year": "1914",
      "sort": 1914,
      "title": "Alida Villeneuve is born at Delisle",
      "text": "Born 28 January 1914 and baptized 29 January at Saint-Coeur-de-Marie, daughter of Joseph Villeneuve and Marie Tremblay.",
      "people": [
        "alidaV",
        "josephVilleneuve",
        "marieTremblay"
      ]
    },
    {
      "year": "1936",
      "sort": 1936,
      "title": "Célestin Gendron marries Alida Villeneuve",
      "text": "Married 9 July 1936 at Saint-Nazaire, Lac-Saint-Jean.",
      "people": [
        "celestinG",
        "alidaV"
      ]
    },
    {
      "year": "1942",
      "sort": 1942,
      "title": "Joseph Raymond Gendron is born",
      "text": "Born in 1942, son of Célestin and Alida.",
      "people": [
        "raymondG",
        "celestinG",
        "alidaV"
      ]
    },
    {
      "year": "1943",
      "sort": 1943,
      "title": "Noël Gendreau dies at Percé",
      "text": "Died 18 June 1943 at St-Michel-de-Percé.",
      "people": [
        "noelGendreau"
      ]
    },
    {
      "year": "1974",
      "sort": 1974,
      "title": "Marie-Alphonsine Fournier dies at Percé",
      "text": "Died 7 January 1974, aged 94.",
      "people": [
        "alphonsineF"
      ]
    },
    {
      "year": "1989",
      "sort": 1989,
      "title": "Célestin Gendron dies at Saint-Nazaire",
      "text": "Died 17 October 1989, aged 88.",
      "people": [
        "celestinG"
      ]
    },
    {
      "year": "2002",
      "sort": 2002,
      "title": "Alida Villeneuve dies at Métabetchouan",
      "text": "Died 24 November 2002 and was buried at Saint-Nazaire.",
      "people": [
        "alidaV"
      ]
    },
    {
      "year": "2010",
      "sort": 2010,
      "title": "Joseph Raymond Gendron dies at Lacombe",
      "text": "Died 14 June 2010 at Lacombe, Alberta.",
      "people": [
        "raymondG"
      ]
    }
  ],
  "research": [
    {
      "heading": "The French-Canadian Gendrons: Gendreau, Fournier and Hébert",
      "paras": [
        {
          "text": "Célestin Gendron was baptized Célestin Gendreau on 9 January 1901 at St-Michel-de-Percé in the Gaspé, son of Noël Gendreau and Marie-Alphonsine Fournier. After he moved to the Saguenay–Lac-Saint-Jean region the name came to be written Gendron. He married Anita-Jeannette-Alida Villeneuve, born on 28 January 1914 at Saint-Coeur-de-Marie (Delisle), on 9 July 1936 at Saint-Nazaire. Their son Joseph Raymond Gendron (1942–2010) died at Lacombe, Alberta. Célestin died at Saint-Nazaire in 1989 and Alida at Métabetchouan in 2002. Alida's parents, Joseph Villeneuve and Marie Tremblay, are marked on the tree as the starting point for the Villeneuve line.",
          "refs": [
            "nosCelestin",
            "shlsjAlida",
            "alidaObit",
            "raymondObit"
          ]
        },
        {
          "text": "Célestin's father's line runs back through Noël Gendreau (1868–1943), the fisherman Lange-Joseph Gendreau (1839–1908) and Pierre Gendreau (1795–1863), who moved from Montmagny to Percé, to four generations of Jacques Gendreau at Montmagny and on the Île d'Orléans. They descend from the pioneer Pierre Gendreau dit La Poussière, baptized in January 1633 at Saint-Denis-d'Oléron in France, who married Jeanne Garnier at Château-Richer in 1663, and from his parents Georges Gendron and Jeanne Coulon. The family chart's possible ancestor Nicolas Gendron (married 1656) does not belong to this line.",
          "refs": [
            "nosNoel",
            "nosGendreauChain",
            "wikitreeJacques1667",
            "wikitreePierre1633"
          ]
        },
        {
          "text": "His mother's line runs from Marie-Alphonsine Fournier (1879–1974) through the Fourniers of Percé, Saint-Jean-Port-Joli, L'Islet and Montmagny to the pioneer Guillaume Fournier of Coulmer in the Perche and Françoise Hébert, married at Quebec in 1651. Françoise was the granddaughter of Louis Hébert, the apothecary who settled at Quebec with his family in 1617 and is counted as the first permanent French colonist in New France. The Gendreau line also descends from Guillaume Fournier and Françoise Hébert twice more, through Marie-Anne Gagné and through Marthe Thibault's grandmother.",
          "refs": [
            "wikitreeBacon",
            "nosFournierChain",
            "nosFournierChain",
            "wikitreeHebert"
          ]
        },
        {
          "text": "Paris notarial records studied by Madeleine Jurgens (1975) carry Louis Hébert's mother's family back through Nicolas Hébert, apothecary to Catherine de' Medici, and the Pajot, Guérineau and Jumault families to Guillaume Dupré, born in Paris about 1425. That is seventeen generations before Joseph Raymond Gendron.",
          "refs": [
            "wikitreeHebert"
          ]
        },
        {
          "text": "Three discrepancies are still open. First, the family chart said Noël and Marie were deceased by 1936, but Percé records give Noël's death as 1943 and Alphonsine's as 1974; the 1936 Saint-Nazaire marriage act would show what the priest wrote. Second, NosOrigines attaches a 1927 Montreal marriage to Adeline Dorion to Célestin Gendreau, which may mean an annulment or two men of the same name merged into one. Third, Pierre Gendreau's 1633 baptism is dated 31 January by WikiTree, citing the Charente-Maritime archives, and 3 January by NosOrigines.",
          "refs": [
            "nosNoel",
            "nosCelestin",
            "wikitreePierre1633"
          ]
        }
      ]
    }
  ],
  "methodology": [
    "Compiled 22 December 2026 from parish-register citations, census indexes, obituaries, NosOrigines, WikiTree, Fichier Origine, the Dictionary of Canadian Biography, and Paris notarial studies by Madeleine Jurgens (1975).",
    "Célestin was baptized Gendreau; the Gendron spelling became usual after the family moved to Lac-Saint-Jean. This line is not the Nicolas Gendron family married in 1656.",
    "Joseph Raymond Gendron (1942–2010) is shown as the deceased child of Célestin and Alida. Living siblings, spouses and grandchildren are omitted.",
    "Alida Villeneuve is shown as Célestin's wife. Her parents Joseph Villeneuve and Marie Tremblay, and their Villeneuve and Tremblay ancestry, are on the Villeneuve tree.",
    "Open discrepancies: whether Noël and Alphonsine were living at the 1936 marriage; the 1927 Montreal marriage attached to a Célestin Gendreau; and Pierre Gendreau's January 1633 baptism day."
  ]
};
