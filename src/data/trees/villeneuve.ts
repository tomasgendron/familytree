/* Generated from portraits.canvas.tsx Villeneuve records. Do not drop sourced people, places, or records. */
import type { FamilyTreeDataset } from "../types";

export const villeneuve: FamilyTreeDataset = {
  "meta": {
    "id": "villeneuve",
    "title": "Villeneuve Family Tree",
    "shortTitle": "Villeneuve",
    "subtitle": "French-Canadian grandparent branch",
    "status": "complete",
    "origin": "Lac-Saint-Jean · Charlevoix · Québec · Aisne · Perche",
    "summary": "An interactive record of Joseph Villeneuve (1876–1960) and Marie Tremblay (1878–1958), parents of Alida Villeneuve: the Amiot dit Villeneuve line back to Philippe Amiot, Anne Couvent, Guillaume Couvent and Antoinette de Longueval, and the Tremblay line back to Pierre Tremblay, Philibert Tremblay and Jeanne Coignet. Includes the research note that Jacques Villeneuve is not on this male line, while Denis Villeneuve is.",
    "dataFile": "src/data/trees/villeneuve.ts",
    "branches": [
      {
        "id": "villeneuve",
        "label": "Villeneuve / Amiot",
        "color": "#4F5D4A"
      },
      {
        "id": "tremblay",
        "label": "Tremblay",
        "color": "#A8763E"
      }
    ],
    "anchorIds": [
      "josephVilleneuve",
      "marieTremblay"
    ],
    "childIds": [
      "alidaV"
    ],
    "defaultPersonId": "alidaV",
    "defaultSourceId": "shlsjJosephMarieMarriage",
    "defaultPlaceId": "jonquiere"
  },
  "people": [
    {
      "id": "alidaV",
      "name": "Anita-Jeannette-Alida Villeneuve (baptized Marie Anita Jeannida Villeneuve)",
      "short": "Alida Villeneuve",
      "branch": "villeneuve",
      "gen": -1,
      "tree": true,
      "lifespan": "1914–2002",
      "born": "28 January 1914, baptized 29 January 1914, Saint-Coeur-de-Marie (Delisle), Lac-Saint-Jean, Quebec",
      "died": "24 November 2002, Métabetchouan-Lac-à-la-Croix, Quebec",
      "parents": [
        "josephVilleneuve",
        "marieTremblay"
      ],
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
      "id": "josephVilleneuve",
      "name": "Joseph Villeneuve",
      "short": "J. Villeneuve",
      "branch": "villeneuve",
      "gen": 0,
      "tree": true,
      "lifespan": "1876–1960",
      "born": "30 September 1876, St-Jérôme, Métabetchouan, Lac-Saint-Jean, Quebec (register B-60)",
      "died": "14 May 1960, Canton Taché (Saint-Nazaire), Lac-Saint-Jean, Quebec",
      "parents": [
        "guillaumeVilleneuve",
        "aimeeBergeron"
      ],
      "spouse": "marieTremblay",
      "children": [
        "alidaV"
      ],
      "story": "Born on 30 September 1876 at St-Jérôme, Métabetchouan, son of Guillaume Villeneuve and Aimée Bergeron. He married Marie Tremblay on 8 January 1901 at Saint-Dominique, Jonquière. The couple lived first at Jonquière, then at Delisle (Saint-Coeur-de-Marie), where Alida was born in 1914, and later at Saint-Nazaire, where their younger children were baptized between 1916 and 1923. He died on 14 May 1960 in Canton Taché, the township of Saint-Nazaire. He descends from the pioneer Mathieu Amiot, Sieur de Villeneuve.",
      "notes": [
        "Primary: Société d'histoire du Lac-Saint-Jean / Drouin registers. Secondary: NosOrigines #1477873.",
        "Identity: the SHLSJ marriage index has only three Joseph Villeneuve and Marie Tremblay marriages; the other two (1923 and 1933) are too late for Alida's 1914 birth. Alida's godmother Sophie Villeneuve was Joseph's first cousin, and his son William, born at Jonquière in 1906, was buried at Delisle in 1912 with Joseph present."
      ],
      "sources": [
        "shlsjAlida",
        "shlsjJosephMarieMarriage",
        "shlsjVilleneuveFamily",
        "nosVilleneuveChain"
      ],
      "places": [
        "metabetchouan",
        "jonquiere",
        "delisle",
        "stnazaire"
      ]
    },
    {
      "id": "marieTremblay",
      "name": "Marie Tremblay",
      "short": "Marie Tremblay",
      "branch": "tremblay",
      "gen": 0,
      "tree": true,
      "lifespan": "1878–1958",
      "born": "7 August 1878, baptized 9 August 1878, Saint-Dominique, Jonquière, Quebec (register B-53)",
      "died": "17 November 1958, Canton Taché (Saint-Nazaire), Lac-Saint-Jean, Quebec",
      "parents": [
        "georgesTremblay",
        "elisabethJean"
      ],
      "spouse": "josephVilleneuve",
      "children": [
        "alidaV"
      ],
      "story": "Born on 7 August 1878 and baptized on 9 August at Saint-Dominique, Jonquière, daughter of Georges Tremblay and Élisabeth Jean. She married Joseph Villeneuve on 8 January 1901 at Jonquière and was the mother of Alida Villeneuve, born at Delisle in 1914. She died on 17 November 1958 in Canton Taché, the township of Saint-Nazaire. She descends from Pierre Tremblay, the founding ancestor of Quebec's Tremblays.",
      "notes": [
        "Primary: Société d'histoire du Lac-Saint-Jean / Drouin registers. Secondary: NosOrigines #1477874.",
        "The godfather of her son Laurent (born 1910 at Delisle) was her older brother Joseph Tremblay (1872–1941)."
      ],
      "sources": [
        "shlsjAlida",
        "shlsjJosephMarieMarriage",
        "shlsjVilleneuveFamily",
        "nosTremblayChain"
      ],
      "places": [
        "jonquiere",
        "delisle",
        "stnazaire"
      ]
    },
    {
      "id": "guillaumeVilleneuve",
      "name": "Guillaume Villeneuve",
      "short": "Guillaume V.",
      "branch": "villeneuve",
      "gen": 1,
      "tree": true,
      "lifespan": "b. 1850",
      "born": "27 March 1850, baptized 28 March 1850, Sainte-Agnès, Charlevoix, Quebec",
      "parents": [
        "leonVilleneuve",
        "saraBilodeau"
      ],
      "spouse": "aimeeBergeron",
      "children": [
        "josephVilleneuve"
      ],
      "story": "Born on 27 March 1850 and baptized the next day at Sainte-Agnès in Charlevoix, son of Léon Villeneuve (Amyot) and Sara Bilodeau. He married Aimée Bergeron on 16 February 1874 at Jonquière, and the family settled in the Lac-Saint-Jean area, where their son Joseph was born at Métabetchouan in 1876. His brother Claude (born 1835) was the father of Sophie Villeneuve, godmother at Joseph's daughter Alida's baptism in 1914.",
      "notes": [
        "Secondary: NosOrigines #1745502.",
        "His death date is not given in the research."
      ],
      "sources": [
        "nosVilleneuveChain"
      ],
      "places": [
        "steagnes",
        "jonquiere"
      ]
    },
    {
      "id": "aimeeBergeron",
      "name": "Aimée Bergeron",
      "short": "Aimée B.",
      "branch": "villeneuve",
      "gen": 1,
      "tree": true,
      "lifespan": "b. c. 1854",
      "born": "About 1854",
      "spouse": "guillaumeVilleneuve",
      "children": [
        "josephVilleneuve"
      ],
      "story": "Born about 1854, daughter of Guillaume Bergeron and Émélie Desbiens. She married Guillaume Villeneuve on 16 February 1874 at Jonquière and was the mother of Joseph Villeneuve (born 1876).",
      "notes": [
        "Secondary: NosOrigines #1745501."
      ],
      "sources": [
        "nosVilleneuveChain"
      ],
      "places": [
        "jonquiere"
      ]
    },
    {
      "id": "leonVilleneuve",
      "name": "Léon Villeneuve (Amyot)",
      "short": "Léon V.",
      "branch": "villeneuve",
      "gen": 2,
      "tree": true,
      "lifespan": "1810–1887",
      "born": "17 March 1810, La Malbaie, Charlevoix, Quebec",
      "died": "13 July 1887, Métabetchouan, Lac-Saint-Jean, Quebec",
      "parents": [
        "basileAmiot",
        "feliciteCote"
      ],
      "spouse": "saraBilodeau",
      "children": [
        "guillaumeVilleneuve"
      ],
      "story": "Born on 17 March 1810 at La Malbaie, son of Basile Amiot (Amyot dit Villeneuve) and Félicité Côté. He married Sara Bilodeau on 23 November 1830 at La Malbaie. He was of the generation in which the family dropped Amiot in everyday use and kept the dit name Villeneuve, the pattern common across Charlevoix and Saguenay–Lac-Saint-Jean. After Sara died in 1877 he remarried Élisabeth Dubé on 17 June 1878 at Métabetchouan, and he died at Métabetchouan on 13 July 1887.",
      "notes": [
        "Primary cited: parish registers of La Malbaie and St-Jérôme de Métabetchouan. Secondary: NosOrigines #77510."
      ],
      "sources": [
        "nosVilleneuveChain"
      ],
      "places": [
        "lamalbaie",
        "metabetchouan"
      ]
    },
    {
      "id": "saraBilodeau",
      "name": "Sara Bilodeau",
      "short": "Sara Bilodeau",
      "branch": "villeneuve",
      "gen": 2,
      "tree": true,
      "lifespan": "1812–1877",
      "born": "30 May 1812",
      "died": "27 August 1877",
      "spouse": "leonVilleneuve",
      "children": [
        "guillaumeVilleneuve"
      ],
      "story": "Born on 30 May 1812. She married Léon Villeneuve (Amyot) on 23 November 1830 at La Malbaie and was the mother of Guillaume Villeneuve and of Claude Villeneuve. She died on 27 August 1877.",
      "notes": [
        "Secondary: NosOrigines #77511."
      ],
      "sources": [
        "nosVilleneuveChain"
      ],
      "places": [
        "lamalbaie"
      ]
    },
    {
      "id": "basileAmiot",
      "name": "Basile Amiot (Amyot dit Villeneuve)",
      "short": "Basile Amiot",
      "branch": "villeneuve",
      "gen": 3,
      "tree": true,
      "lifespan": "1755–1825",
      "born": "Baptized 27 September 1755, Petite-Rivière-Saint-François, Charlevoix, Quebec",
      "died": "21 October 1825, La Malbaie, Charlevoix, Quebec",
      "parents": [
        "josephAmiot1722",
        "marieAnneGagneV"
      ],
      "spouse": "feliciteCote",
      "children": [
        "leonVilleneuve"
      ],
      "story": "Baptized on 27 September 1755 at Petite-Rivière-Saint-François, son of Joseph Amiot dit Villeneuve and Marie-Anne Gagné. His father drowned off L'Île-aux-Coudres only days before his baptism. He married Félicité Côté on 23 July 1793 at Baie-Saint-Paul, and died at La Malbaie on 21 October 1825. His son Léon carried on the name Villeneuve without Amiot.",
      "notes": [
        "Primary cited: Baie-Saint-Paul marriage register and the Le Lafrance index. Secondary: NosOrigines #5930."
      ],
      "sources": [
        "nosVilleneuveChain"
      ],
      "places": [
        "petiteriviere",
        "baiestpaul",
        "lamalbaie"
      ]
    },
    {
      "id": "feliciteCote",
      "name": "Félicité Côté",
      "short": "Félicité Côté",
      "branch": "villeneuve",
      "gen": 3,
      "tree": true,
      "lifespan": "1776–1858",
      "born": "Baptized 16 September 1776, Baie-Saint-Paul, Charlevoix, Quebec",
      "died": "22 August 1858",
      "spouse": "basileAmiot",
      "children": [
        "leonVilleneuve"
      ],
      "story": "Baptized on 16 September 1776 at Baie-Saint-Paul, daughter of Joseph Côté and Dorothée Tremblay. She married Basile Amiot dit Villeneuve on 23 July 1793 at Baie-Saint-Paul and died on 22 August 1858. Through her mother she descends from the pioneer Pierre Tremblay, so the Villeneuve line meets the Tremblay line here as well as through Marie Tremblay.",
      "notes": [
        "Secondary: NosOrigines #5931.",
        "Her descent from Pierre Tremblay runs Dorothée Tremblay, Louis Tremblay, Louis Tremblay, Pierre Tremblay."
      ],
      "sources": [
        "nosVilleneuveChain"
      ],
      "places": [
        "baiestpaul"
      ]
    },
    {
      "id": "josephAmiot1722",
      "name": "Joseph Amiot (dit Villeneuve)",
      "short": "Joseph A. 1722",
      "branch": "villeneuve",
      "gen": 4,
      "tree": true,
      "lifespan": "1722–1755",
      "born": "2 July 1722, Saint-Augustin-de-Desmaures, Quebec",
      "died": "Drowned about 20 September 1755 within sight of L'Île-aux-Coudres, Charlevoix, Quebec",
      "parents": [
        "josephAmiot1696",
        "louiseBouchard"
      ],
      "spouse": "marieAnneGagneV",
      "children": [
        "basileAmiot"
      ],
      "story": "Born on 2 July 1722 at Saint-Augustin-de-Desmaures, son of Joseph Amiot and Louise Bouchard; his father died the same summer. He married Marie-Anne Gagné on 7 November 1746 at Petite-Rivière-Saint-François and settled on L'Île-aux-Coudres. About 20 September 1755 he drowned within sight of the island; the burial register calls him \"Joseph villeneuve habitans de la ditte Isle\" (drowned in sight of Île-aux-Coudres, Joseph Villeneuve, inhabitant of the said island). His son Basile was baptized a week later.",
      "notes": [
        "Primary cited: L'Île-aux-Coudres burial register / PRDH and the Petite-Rivière-Saint-François marriage register. Secondary: NosOrigines #5932."
      ],
      "sources": [
        "nosVilleneuveChain"
      ],
      "places": [
        "staugustin",
        "petiteriviere",
        "ileauxcoudres"
      ]
    },
    {
      "id": "marieAnneGagneV",
      "name": "Marie-Anne Gagné",
      "short": "M.-Anne Gagné",
      "branch": "villeneuve",
      "gen": 4,
      "tree": true,
      "lifespan": "1724–1766",
      "born": "28 August 1724",
      "died": "4 February 1766",
      "spouse": "josephAmiot1722",
      "children": [
        "basileAmiot"
      ],
      "story": "Born on 28 August 1724, daughter of François-Xavier Gagné and Geneviève Filion. She married Joseph Amiot dit Villeneuve on 7 November 1746 at Petite-Rivière-Saint-François, was widowed when he drowned in 1755, and died on 4 February 1766. Through her mother she also descends from the pioneer Pierre Tremblay.",
      "notes": [
        "Secondary: NosOrigines #5933.",
        "Not the same person as Marie-Anne Gagné, wife of Jacques Gendreau (1727), on the Gendron branch."
      ],
      "sources": [
        "nosVilleneuveChain"
      ],
      "places": [
        "petiteriviere",
        "ileauxcoudres"
      ]
    },
    {
      "id": "josephAmiot1696",
      "name": "Joseph Amiot",
      "short": "Joseph A. 1696",
      "branch": "villeneuve",
      "gen": 5,
      "tree": true,
      "lifespan": "1696–1722",
      "born": "26 February 1696, Saint-Augustin-de-Desmaures, Quebec",
      "died": "Buried 8 August 1722, Saint-Augustin-de-Desmaures, Quebec, aged 26",
      "parents": [
        "pierreAmiot",
        "louiseJeanneTaudiere"
      ],
      "spouse": "louiseBouchard",
      "children": [
        "josephAmiot1722"
      ],
      "story": "Born on 26 February 1696 at Saint-Augustin-de-Desmaures, son of Pierre Amiot dit Villeneuve and Louise-Jeanne Taudière. He married Louise Bouchard on 13 July 1717 at Baie-Saint-Paul. He was buried at Saint-Augustin-de-Desmaures on 8 August 1722, aged 26, about five weeks after the birth of his son Joseph.",
      "notes": [
        "Secondary: NosOrigines #68454."
      ],
      "sources": [
        "nosVilleneuveChain"
      ],
      "places": [
        "staugustin",
        "baiestpaul"
      ]
    },
    {
      "id": "louiseBouchard",
      "name": "Louise Bouchard",
      "short": "Louise Bouchard",
      "branch": "villeneuve",
      "gen": 5,
      "tree": true,
      "lifespan": "1701–1735",
      "born": "18 November 1701, Baie-Saint-Paul, Charlevoix, Quebec",
      "died": "21 August 1735, Les Éboulements, Charlevoix, Quebec",
      "spouse": "josephAmiot1696",
      "children": [
        "josephAmiot1722"
      ],
      "story": "Born on 18 November 1701 at Baie-Saint-Paul, daughter of François Bouchard and Marguerite Simard. She married Joseph Amiot on 13 July 1717 at Baie-Saint-Paul and died at Les Éboulements on 21 August 1735.",
      "notes": [
        "Secondary: NosOrigines #768084."
      ],
      "sources": [
        "nosVilleneuveChain"
      ],
      "places": [
        "baiestpaul"
      ]
    },
    {
      "id": "pierreAmiot",
      "name": "Pierre Amiot (dit Villeneuve)",
      "short": "Pierre Amiot",
      "branch": "villeneuve",
      "gen": 6,
      "tree": true,
      "lifespan": "1653–aft. 1708",
      "born": "27 January 1653, baptized 2 February 1653, Québec",
      "died": "After 12 June 1708",
      "parents": [
        "mathieuAmiot",
        "marieMiville"
      ],
      "spouse": "louiseJeanneTaudiere",
      "children": [
        "josephAmiot1696"
      ],
      "story": "Born on 27 January 1653 and baptized on 2 February 1653 at Québec, son of Mathieu Amiot, Sieur de Villeneuve, and Marie Miville. A sailor (marinier), he married Louise-Jeanne Taudière, widow of Pierre Augeart, on 22 January 1681 at Notre-Dame de La Rochelle in France. He was still living after 12 June 1708. The family settled at Saint-Augustin-de-Desmaures, near his father's Pointe-Villeneuve estate.",
      "notes": [
        "Primary cited: La Rochelle Notre-Dame marriage register p. 7/76 and the Québec baptism register. Secondary: NosOrigines #5936."
      ],
      "sources": [
        "nosVilleneuveChain"
      ],
      "places": [
        "quebec",
        "larochelle",
        "staugustin"
      ]
    },
    {
      "id": "louiseJeanneTaudiere",
      "name": "Louise-Jeanne Taudière (Renard)",
      "short": "L.-J. Taudière",
      "branch": "villeneuve",
      "gen": 6,
      "tree": true,
      "lifespan": "c. 1646–1724",
      "born": "About 1646, France",
      "died": "Buried 4 July 1724, Saint-Augustin-de-Desmaures, Quebec",
      "spouse": "pierreAmiot",
      "children": [
        "josephAmiot1696"
      ],
      "story": "Born about 1646 in France, daughter of Barthélemy Taudière and Élisabeth Chaineau, and widow of Pierre Augeart. She married Pierre Amiot dit Villeneuve on 22 January 1681 at Notre-Dame de La Rochelle, and was buried at Saint-Augustin-de-Desmaures on 4 July 1724.",
      "notes": [
        "Secondary: NosOrigines #5937."
      ],
      "sources": [
        "nosVilleneuveChain"
      ],
      "places": [
        "larochelle",
        "staugustin"
      ]
    },
    {
      "id": "mathieuAmiot",
      "name": "Mathieu Amiot (Amyot), Sieur de Villeneuve",
      "short": "Mathieu Amiot",
      "branch": "villeneuve",
      "gen": 7,
      "tree": true,
      "lifespan": "c. 1626–1688",
      "born": "About 1626–1629, Soissonnais or near Chartres, France",
      "died": "18 November 1688 or buried 19 December 1688, Notre-Dame de Québec",
      "parents": [
        "philippeAmiot",
        "anneCouvent"
      ],
      "spouse": "marieMiville",
      "children": [
        "pierreAmiot"
      ],
      "story": "Born about 1626–1629 in France, son of Philippe Amiot and Anne Couvent, with whom he came to Québec in the summer of 1635. He served the Jesuits as a donné (lay helper) and interpreter at Trois-Rivières and possibly in Huronia, and married Marie Miville in October or November 1650 at Québec. In 1665 he received Pointe-Villeneuve near Saint-Augustin, the estate that gave the family its Villeneuve name, and in 1672 the seigneury of Pointe-aux-Bouleaux (Vincelotte). He died at Québec in 1688. His Charlevoix descendants later dropped Amiot and kept Villeneuve.",
      "notes": [
        "Primary: Dictionary of Canadian Biography; Notre-Dame de Québec burial register. Secondary: NosOrigines #5938.",
        "Discrepancy: the Dictionary of Canadian Biography gives the marriage as 22 October 1650 and the death as 18 November 1688, while NosOrigines cites a November 1650 marriage contract before the notary Audouart and a burial on 19 December 1688 (age given as 70, probably overstated). The original Notre-Dame de Québec register image would settle the month.",
        "Film director Denis Villeneuve (Dune, Arrival, Blade Runner 2049) descends in the direct male line from Mathieu Amiot dit Villeneuve (secondary: Perche-Québec).",
        "Formula 1 drivers Gilles and Jacques Villeneuve descend from a different pioneer, Mathurin Villeneuve of Île de Ré, so they are not related on the Villeneuve male line."
      ],
      "sources": [
        "dcbMathieuAmiot",
        "nosVilleneuveChain",
        "percheDenisVilleneuve",
        "foMathurinVilleneuve"
      ],
      "places": [
        "quebec",
        "staugustin"
      ]
    },
    {
      "id": "marieMiville",
      "name": "Marie Miville",
      "short": "Marie Miville",
      "branch": "villeneuve",
      "gen": 7,
      "tree": true,
      "lifespan": "1632–1702",
      "born": "13 December 1632",
      "died": "5 September 1702",
      "spouse": "mathieuAmiot",
      "children": [
        "pierreAmiot"
      ],
      "story": "Born on 13 December 1632, daughter of the pioneer Pierre Miville, dit le Suisse, and Charlotte Maugis. She married Mathieu Amiot in 1650 at Québec and died on 5 September 1702.",
      "notes": [
        "Secondary: NosOrigines #5939."
      ],
      "sources": [
        "dcbMathieuAmiot",
        "nosVilleneuveChain"
      ],
      "places": [
        "quebec"
      ]
    },
    {
      "id": "philippeAmiot",
      "name": "Philippe Amiot (Amyot)",
      "short": "Philippe Amiot",
      "branch": "villeneuve",
      "gen": 8,
      "tree": true,
      "lifespan": "c. 1601–bef. 1639",
      "born": "About 1600–1601, Soissons, Picardie, France",
      "died": "Between 26 August 1636 and 26 September 1639, Québec",
      "parents": [],
      "spouse": "anneCouvent",
      "children": [
        "mathieuAmiot"
      ],
      "story": "Born about 1600–1601 at Soissons in Picardie. He married Anne Couvent about 1626–1627 at Brécy (Saint-Michel) or Épieds in the Aisne, and on 20 January 1626 bought a 14-room house and 32 arpents at Estrées from Anne's mother, Antoinette de Longueval. He came to Québec with his family in the summer of 1635 and died there between August 1636 and September 1639.",
      "notes": [
        "Primary: Fichier Origine #310126; 20 January 1626 notarial act of Me Antoine Courand. Secondary: WikiTree Amiot-6, NosOrigines #5940.",
        "When Philippe and Anne baptized their son Charles at Québec in 1636, Marie Rollet, widow of Louis Hébert and an ancestor on the Fournier side of the Gendron branch, was present."
      ],
      "sources": [
        "foAmiotCouvent",
        "nosVilleneuveChain"
      ],
      "places": [
        "brecy",
        "quebec"
      ]
    },
    {
      "id": "anneCouvent",
      "name": "Anne Couvent (Convent)",
      "short": "Anne Couvent",
      "branch": "villeneuve",
      "gen": 8,
      "tree": true,
      "lifespan": "c. 1604–1675",
      "born": "About 1604, Brécy, Aisne, France",
      "died": "25 December 1675, buried 26 December 1675, Notre-Dame de Québec",
      "parents": [
        "guillaumeCouvent",
        "antoinetteLongueval"
      ],
      "spouse": "philippeAmiot",
      "children": [
        "mathieuAmiot"
      ],
      "story": "Born about 1604 at Brécy in the Aisne, daughter of Guillaume Couvent and Antoinette de Longueval. She married Philippe Amiot about 1626–1627 and came to Québec with him in 1635. After his death she remarried Jacques Maheu in 1639 and Étienne Blanchon in 1666. She died on 25 December 1675 and was buried the next day at Notre-Dame de Québec.",
      "notes": [
        "Primary: Fichier Origine #310126; Québec burial register. Secondary: NosOrigines #5941."
      ],
      "sources": [
        "foAmiotCouvent",
        "nosVilleneuveChain"
      ],
      "places": [
        "brecy",
        "quebec"
      ]
    },
    {
      "id": "guillaumeCouvent",
      "name": "Guillaume Couvent",
      "short": "G. Couvent",
      "branch": "villeneuve",
      "gen": 9,
      "tree": true,
      "lifespan": "late 1500s",
      "spouse": "antoinetteLongueval",
      "children": [
        "anneCouvent"
      ],
      "story": "Of Estrées and Brécy in the Aisne, Picardie, husband of Antoinette de Longueval and father of Anne Couvent. He is named with his wife in the notarial act of 20 January 1626 in which Philippe Amiot bought Antoinette's house and land at Estrées. He is the earliest known ancestor on the Villeneuve line, twelve generations before Joseph Raymond Gendron.",
      "notes": [
        "Primary cited: 20 January 1626 act of notary Antoine Courand; Fichier Origine #310126."
      ],
      "sources": [
        "foAmiotCouvent"
      ],
      "places": [
        "brecy"
      ]
    },
    {
      "id": "antoinetteLongueval",
      "name": "Antoinette de Longueval",
      "short": "A. de Longueval",
      "branch": "villeneuve",
      "gen": 9,
      "tree": true,
      "lifespan": "c. 1581–c. 1640",
      "born": "About 1581",
      "died": "About 1640, Estrées, Aisne, France",
      "spouse": "guillaumeCouvent",
      "children": [
        "anneCouvent"
      ],
      "story": "Born about 1581, wife of Guillaume Couvent and mother of Anne Couvent, of Estrées in the Aisne. On 20 January 1626 she sold her 14-room house and 32 arpents at Estrées to her son-in-law Philippe Amiot. She died about 1640.",
      "notes": [
        "Primary cited: 20 January 1626 act of notary Antoine Courand; Fichier Origine #310126.",
        "Open question: some online trees link her to the noble French de Longueval house, while Racines & Histoire cautions she may belong to an unrelated family of the same name in Aisne or Picardie. The tree stops here."
      ],
      "sources": [
        "foAmiotCouvent"
      ],
      "places": [
        "brecy"
      ]
    },
    {
      "id": "georgesTremblay",
      "name": "Georges Tremblay",
      "short": "Georges T.",
      "branch": "tremblay",
      "gen": 1,
      "tree": true,
      "lifespan": "1841–1930",
      "born": "10 January 1841, baptized 12 January 1841, Saint-Étienne, La Malbaie, Charlevoix, Quebec",
      "died": "17 May 1930, buried 19 May 1930, Jonquière, Quebec",
      "parents": [
        "josephTremblay1808",
        "margueriteDufour"
      ],
      "spouse": "elisabethJean",
      "children": [
        "marieTremblay"
      ],
      "story": "Born on 10 January 1841 and baptized on 12 January at Saint-Étienne, La Malbaie, son of Joseph Tremblay and Marguerite Dufour. He married Élisabeth Jean on 11 February 1868 at Saint-Dominique, Jonquière. He and Élisabeth were godparents at the baptism of their granddaughter Marie Rose Anna Villeneuve at Jonquière in 1901. He died at Jonquière on 17 May 1930, aged 89.",
      "notes": [
        "Primary cited: La Malbaie and Jonquière parish registers. Secondary: NosOrigines #1863738."
      ],
      "sources": [
        "nosTremblayChain",
        "shlsjVilleneuveFamily"
      ],
      "places": [
        "lamalbaie",
        "jonquiere"
      ]
    },
    {
      "id": "elisabethJean",
      "name": "Élisabeth Jean",
      "short": "Élisabeth Jean",
      "branch": "tremblay",
      "gen": 1,
      "tree": true,
      "lifespan": "1846–1921",
      "born": "12 October 1846, La Malbaie, Charlevoix, Quebec",
      "died": "28 July 1921, Jonquière, Quebec",
      "spouse": "georgesTremblay",
      "children": [
        "marieTremblay"
      ],
      "story": "Born on 12 October 1846 at La Malbaie. She married Georges Tremblay on 11 February 1868 at Saint-Dominique, Jonquière, and was the mother of Marie Tremblay (born 1878). She died at Jonquière on 28 July 1921.",
      "notes": [
        "Secondary: NosOrigines #1863739."
      ],
      "sources": [
        "nosTremblayChain"
      ],
      "places": [
        "lamalbaie",
        "jonquiere"
      ]
    },
    {
      "id": "josephTremblay1808",
      "name": "Joseph Tremblay",
      "short": "Joseph T.",
      "branch": "tremblay",
      "gen": 2,
      "tree": true,
      "lifespan": "1808–1851",
      "born": "24 August 1808, baptized 25 August 1808, Saint-Louis, L'Île-aux-Coudres, Charlevoix, Quebec",
      "died": "30 December 1851, Saint-François-Xavier, Chicoutimi, Quebec",
      "parents": [
        "louisDavidTremblay",
        "dorotheeBrisson"
      ],
      "spouse": "margueriteDufour",
      "children": [
        "georgesTremblay"
      ],
      "story": "Born on 24 August 1808 and baptized the next day at Saint-Louis on L'Île-aux-Coudres, son of Louis-David Tremblay and Dorothée Brisson. He married Marguerite Dufour on 20 February 1832 at La Malbaie, and the family later moved to the Saguenay, where he died at Saint-François-Xavier, Chicoutimi, on 30 December 1851.",
      "notes": [
        "Primary cited: L'Île-aux-Coudres, La Malbaie and Chicoutimi parish registers. Secondary: NosOrigines #502368."
      ],
      "sources": [
        "nosTremblayChain"
      ],
      "places": [
        "ileauxcoudres",
        "lamalbaie",
        "chicoutimi"
      ]
    },
    {
      "id": "margueriteDufour",
      "name": "Marguerite Dufour",
      "short": "M. Dufour",
      "branch": "tremblay",
      "gen": 2,
      "tree": true,
      "lifespan": "c. 1810–1851",
      "born": "About 1810",
      "died": "1851",
      "spouse": "josephTremblay1808",
      "children": [
        "georgesTremblay"
      ],
      "story": "Born about 1810, daughter of Charles Dufour and Monique Barrette. She married Joseph Tremblay on 20 February 1832 at La Malbaie and died in 1851.",
      "notes": [
        "Secondary: NosOrigines #502369."
      ],
      "sources": [
        "nosTremblayChain"
      ],
      "places": [
        "lamalbaie"
      ]
    },
    {
      "id": "louisDavidTremblay",
      "name": "Louis-David Tremblay",
      "short": "L.-David T.",
      "branch": "tremblay",
      "gen": 3,
      "tree": true,
      "lifespan": "1776–1857",
      "born": "10 September 1776",
      "died": "15 October 1857, L'Île-aux-Coudres, Charlevoix, Quebec",
      "parents": [
        "michelDavidTremblay",
        "marieDesmeules"
      ],
      "spouse": "dorotheeBrisson",
      "children": [
        "josephTremblay1808"
      ],
      "story": "Born on 10 September 1776, son of Michel-David Tremblay and Marie Desmeules. He married Dorothée Brisson on 29 September 1801 on L'Île-aux-Coudres, and died there on 15 October 1857.",
      "notes": [
        "Secondary: NosOrigines #69332."
      ],
      "sources": [
        "nosTremblayChain"
      ],
      "places": [
        "ileauxcoudres"
      ]
    },
    {
      "id": "dorotheeBrisson",
      "name": "Dorothée Brisson",
      "short": "D. Brisson",
      "branch": "tremblay",
      "gen": 3,
      "tree": true,
      "lifespan": "1775–1864",
      "born": "4 December 1775, baptized 5 December 1775",
      "died": "29 June 1864, L'Île-aux-Coudres, Charlevoix, Quebec",
      "spouse": "louisDavidTremblay",
      "children": [
        "josephTremblay1808"
      ],
      "story": "Born on 4 December 1775 and baptized the next day, daughter of Ignace Brisson and Marie-Rosalie Martel. She married Louis-David Tremblay on 29 September 1801 on L'Île-aux-Coudres, and died there on 29 June 1864.",
      "notes": [
        "Secondary: NosOrigines #69333."
      ],
      "sources": [
        "nosTremblayChain"
      ],
      "places": [
        "ileauxcoudres"
      ]
    },
    {
      "id": "michelDavidTremblay",
      "name": "Michel-David Tremblay",
      "short": "M.-David T.",
      "branch": "tremblay",
      "gen": 4,
      "tree": true,
      "lifespan": "1748–1842",
      "born": "9 February 1748",
      "died": "19 July 1842, Saint-Louis, L'Île-aux-Coudres, Charlevoix, Quebec, aged 94",
      "parents": [
        "guillaumeTremblay1707",
        "marieJeanneDinelle"
      ],
      "spouse": "marieDesmeules",
      "children": [
        "louisDavidTremblay"
      ],
      "story": "Born on 9 February 1748, son of Guillaume Tremblay and Marie-Jeanne Dinelle. He married Marie Desmeules on 2 September 1771 on L'Île-aux-Coudres, and died there on 19 July 1842, aged 94.",
      "notes": [
        "Secondary: NosOrigines #5836."
      ],
      "sources": [
        "nosTremblayChain"
      ],
      "places": [
        "ileauxcoudres"
      ]
    },
    {
      "id": "marieDesmeules",
      "name": "Marie Desmeules",
      "short": "M. Desmeules",
      "branch": "tremblay",
      "gen": 4,
      "tree": true,
      "lifespan": "1749–1821",
      "born": "About 18 November 1749",
      "died": "9 January 1821, L'Île-aux-Coudres, Charlevoix, Quebec",
      "spouse": "michelDavidTremblay",
      "children": [
        "louisDavidTremblay"
      ],
      "story": "Born about 18 November 1749, daughter of Charles Desmeules and Scholastique Savard. She married Michel-David Tremblay on 2 September 1771 on L'Île-aux-Coudres, and died there on 9 January 1821.",
      "notes": [
        "Secondary: NosOrigines #5835."
      ],
      "sources": [
        "nosTremblayChain"
      ],
      "places": [
        "ileauxcoudres"
      ]
    },
    {
      "id": "guillaumeTremblay1707",
      "name": "Guillaume Tremblay",
      "short": "Guillaume T.",
      "branch": "tremblay",
      "gen": 5,
      "tree": true,
      "lifespan": "1707–1755",
      "born": "20 June 1707, baptized 22 June 1707, Petite-Rivière-Saint-François (register of Baie-Saint-Paul), Charlevoix, Quebec",
      "died": "Buried November 1755, L'Île-aux-Coudres, Charlevoix, Quebec",
      "parents": [
        "louisTremblay1667",
        "francoiseMorel"
      ],
      "spouse": "marieJeanneDinelle",
      "children": [
        "michelDavidTremblay"
      ],
      "story": "Born on 20 June 1707 and baptized on 22 June at Petite-Rivière-Saint-François, son of Louis Tremblay and his second wife Françoise Morel. He married Marie-Jeanne Dinelle on 23 November 1729 at Baie-Saint-Paul, and was buried on L'Île-aux-Coudres in November 1755.",
      "notes": [
        "Primary cited: Baie-Saint-Paul and L'Île-aux-Coudres registers. Secondary: NosOrigines #1391."
      ],
      "sources": [
        "nosTremblayChain"
      ],
      "places": [
        "petiteriviere",
        "baiestpaul",
        "ileauxcoudres"
      ]
    },
    {
      "id": "marieJeanneDinelle",
      "name": "Marie-Jeanne Dinelle (Glinel)",
      "short": "M.-J. Dinelle",
      "branch": "tremblay",
      "gen": 5,
      "tree": true,
      "lifespan": "1706–1788",
      "born": "Baptized 31 August 1706, Charlesbourg, Quebec",
      "died": "15 November 1788",
      "spouse": "guillaumeTremblay1707",
      "children": [
        "michelDavidTremblay"
      ],
      "story": "Baptized on 31 August 1706 at Charlesbourg, daughter of Pierre Glinel and Geneviève Gingras. She married Guillaume Tremblay on 23 November 1729 at Baie-Saint-Paul and died on 15 November 1788.",
      "notes": [
        "Secondary: NosOrigines #1392."
      ],
      "sources": [
        "nosTremblayChain"
      ],
      "places": [
        "charlesbourg",
        "baiestpaul"
      ]
    },
    {
      "id": "louisTremblay1667",
      "name": "Louis Tremblay",
      "short": "Louis T. 1667",
      "branch": "tremblay",
      "gen": 6,
      "tree": true,
      "lifespan": "b. 1667",
      "born": "29 September 1667, baptized 30 September 1667, La Visitation-de-Notre-Dame, Château-Richer, Côte-de-Beaupré, Quebec",
      "parents": [
        "pierreTremblay1626",
        "ozanneAchon"
      ],
      "spouse": "francoiseMorel",
      "children": [
        "guillaumeTremblay1707"
      ],
      "story": "Born on 29 September 1667 and baptized the next day at Château-Richer on the Côte-de-Beaupré, son of the pioneer Pierre Tremblay and Ozanne Achon. After his first wife, Marie Perron, died in 1706, he married Françoise Morel on 19 July 1706 at Sainte-Anne-de-Beaupré (contract 17 July before the notary Jacob). His son Guillaume was born to Françoise.",
      "notes": [
        "Primary cited: Château-Richer and Sainte-Anne-de-Beaupré registers / PRDH. Secondary: NosOrigines #1342.",
        "Guillaume Tremblay was born to Louis's second wife, Françoise Morel, not to his first wife Marie Perron."
      ],
      "sources": [
        "nosTremblayChain"
      ],
      "places": [
        "chateauricher",
        "steannebeaupre"
      ]
    },
    {
      "id": "francoiseMorel",
      "name": "Françoise Morel",
      "short": "F. Morel",
      "branch": "tremblay",
      "gen": 6,
      "tree": true,
      "lifespan": "1680–1715",
      "born": "16 October 1680",
      "died": "3 May 1715",
      "spouse": "louisTremblay1667",
      "children": [
        "guillaumeTremblay1707"
      ],
      "story": "Born on 16 October 1680, daughter of Guillaume Morel and Catherine Pelletier. She married Louis Tremblay, as his second wife, on 19 July 1706 at Sainte-Anne-de-Beaupré, and died on 3 May 1715.",
      "notes": [
        "Secondary: NosOrigines #1347."
      ],
      "sources": [
        "nosTremblayChain"
      ],
      "places": [
        "steannebeaupre"
      ]
    },
    {
      "id": "pierreTremblay1626",
      "name": "Pierre Tremblay",
      "short": "Pierre Tremblay",
      "branch": "tremblay",
      "gen": 7,
      "tree": true,
      "lifespan": "c. 1626–bef. 1689",
      "born": "About 1626, Saint-Malo de Randonnai, Orne, Perche, France",
      "died": "Between January 1688 and 5 November 1689, Quebec",
      "parents": [
        "philibertTremblay",
        "jeanneCoignet"
      ],
      "spouse": "ozanneAchon",
      "children": [
        "louisTremblay1667"
      ],
      "story": "Born about 1626 at Randonnai in the Perche, son of Philibert Tremblay and Jeanne Coignet. He came to New France in 1647 as an engagé (indentured worker) of Noël Juchereau, under a contract signed at Tourouvre on 9 April 1647, and married Ozanne Achon on 2 October 1657 at Notre-Dame de Québec. He died between January 1688 and November 1689. He is the founding ancestor of virtually all Tremblays in Quebec, where Tremblay is the most common surname.",
      "notes": [
        "Primary: Fichier Origine #243980; Notre-Dame de Québec registers. Secondary: WikiTree Tremblay-156.",
        "The Villeneuve line also descends from Pierre Tremblay at least twice more in Charlevoix: through Félicité Côté (mother Dorothée Tremblay) and through Marie-Anne Gagné."
      ],
      "sources": [
        "foPierreTremblay",
        "nosTremblayChain"
      ],
      "places": [
        "randonnai",
        "quebec"
      ]
    },
    {
      "id": "ozanneAchon",
      "name": "Ozanne (Anne) Achon",
      "short": "Ozanne Achon",
      "branch": "tremblay",
      "gen": 7,
      "tree": true,
      "lifespan": "1633–1707",
      "born": "Baptized 18 July 1633, Notre-Dame, Chambon, Charente-Maritime (Aunis), France",
      "died": "24 December 1707",
      "spouse": "pierreTremblay1626",
      "children": [
        "louisTremblay1667"
      ],
      "story": "Baptized on 18 July 1633 at Notre-Dame de Chambon in the Aunis, daughter of Jean Achon, a day labourer, and Hélène Regnault. She married Pierre Tremblay on 2 October 1657 at Notre-Dame de Québec and died on 24 December 1707.",
      "notes": [
        "Primary: Fichier Origine #240004. Secondary: WikiTree Achon-12."
      ],
      "sources": [
        "foOzanneAchon",
        "nosTremblayChain"
      ],
      "places": [
        "chambon",
        "quebec"
      ]
    },
    {
      "id": "philibertTremblay",
      "name": "Philibert Tremblay",
      "short": "Philibert T.",
      "branch": "tremblay",
      "gen": 8,
      "tree": true,
      "lifespan": "c. 1590–1642",
      "born": "About 1590, Perche, France",
      "died": "Buried 17 November 1642 inside the church of Saint-Malo, Randonnai, Orne, France",
      "parents": [
        "louisTremblaySr",
        "nicoleTremblay"
      ],
      "spouse": "jeanneCoignet",
      "children": [
        "pierreTremblay1626"
      ],
      "story": "Born about 1590 in the Perche, a labourer (laboureur) styled \"honnête personne\". He married Jeanne Coignet on 3 October 1623 at Saint-Firmin, Normandel, and was the father of the pioneer Pierre Tremblay. He was buried on 17 November 1642 inside the church of Saint-Malo at Randonnai.",
      "notes": [
        "Primary: Fichier Origine #243980; Randonnai and Normandel parish registers.",
        "Fichier Origine does not name Philibert's parents; Louis Tremblay and Nicole come from secondary Perche compilations."
      ],
      "sources": [
        "foPierreTremblay",
        "wikitreeTremblayParents"
      ],
      "places": [
        "randonnai",
        "normandel"
      ]
    },
    {
      "id": "jeanneCoignet",
      "name": "Jeanne Coignet (Cognet, dite Lebreuil)",
      "short": "J. Coignet",
      "branch": "tremblay",
      "gen": 8,
      "tree": true,
      "lifespan": "1600s",
      "parents": [
        "jeanCoignet",
        "barbeCoignet"
      ],
      "spouse": "philibertTremblay",
      "children": [
        "pierreTremblay1626"
      ],
      "story": "Daughter of Jean Coignet and Barbe. She married Philibert Tremblay on 3 October 1623 at Saint-Firmin, Normandel, in the Perche, and was the mother of the pioneer Pierre Tremblay.",
      "notes": [
        "Primary: Fichier Origine #243980."
      ],
      "sources": [
        "foPierreTremblay"
      ],
      "places": [
        "normandel"
      ]
    },
    {
      "id": "louisTremblaySr",
      "name": "Louis Tremblay (father of Philibert)",
      "short": "Louis T. (sr)",
      "branch": "tremblay",
      "gen": 9,
      "tree": true,
      "lifespan": "late 1500s · secondary",
      "spouse": "nicoleTremblay",
      "children": [
        "philibertTremblay"
      ],
      "story": "Of Randonnai in the Perche in the late 1500s, named as the father of Philibert Tremblay by secondary Perche compilations. This link is secondary, not confirmed by Fichier Origine.",
      "notes": [
        "Secondary: WikiTree Tremblay-14.",
        "Secondary status: Fichier Origine #243980 stops at Philibert Tremblay and Jeanne Coignet and does not name Philibert's parents."
      ],
      "sources": [
        "wikitreeTremblayParents"
      ],
      "places": [
        "randonnai"
      ]
    },
    {
      "id": "nicoleTremblay",
      "name": "Nicole (wife of Louis Tremblay)",
      "short": "Nicole",
      "branch": "tremblay",
      "gen": 9,
      "tree": true,
      "lifespan": "late 1500s · secondary",
      "spouse": "louisTremblaySr",
      "children": [
        "philibertTremblay"
      ],
      "story": "Of Randonnai in the Perche in the late 1500s, named as the wife of Louis Tremblay and mother of Philibert Tremblay by secondary Perche compilations. This link is secondary.",
      "notes": [
        "Secondary: WikiTree Tremblay-14."
      ],
      "sources": [
        "wikitreeTremblayParents"
      ],
      "places": [
        "randonnai"
      ]
    },
    {
      "id": "jeanCoignet",
      "name": "Jean Coignet",
      "short": "Jean Coignet",
      "branch": "tremblay",
      "gen": 9,
      "tree": true,
      "lifespan": "late 1500s",
      "spouse": "barbeCoignet",
      "children": [
        "jeanneCoignet"
      ],
      "story": "Father of Jeanne Coignet and husband of Barbe, of the Perche in the late 1500s. Fichier Origine names him among the parents of Jeanne Coignet.",
      "notes": [
        "Primary: Fichier Origine #243980."
      ],
      "sources": [
        "foPierreTremblay"
      ],
      "places": [
        "normandel"
      ]
    },
    {
      "id": "barbeCoignet",
      "name": "Barbe (wife of Jean Coignet)",
      "short": "Barbe",
      "branch": "tremblay",
      "gen": 9,
      "tree": true,
      "lifespan": "late 1500s",
      "spouse": "jeanCoignet",
      "children": [
        "jeanneCoignet"
      ],
      "story": "Wife of Jean Coignet and mother of Jeanne Coignet, of the Perche in the late 1500s.",
      "notes": [
        "Primary: Fichier Origine #243980."
      ],
      "sources": [
        "foPierreTremblay"
      ],
      "places": [
        "normandel"
      ]
    }
  ],
  "sources": [
    {
      "id": "shlsjVilleneuveFamily",
      "title": "Société d'histoire du Lac-Saint-Jean: the children of Joseph Villeneuve and Marie Tremblay",
      "kind": "Primary · Parish register extractions",
      "repo": "Société d'histoire du Lac-Saint-Jean (SHLSJ / Drouin), fiches #95220, #21718–#21722, #21733, #46176, #46316, #46533",
      "date": "1901–1923",
      "href": "https://www.shlsj.org/",
      "place": "delisle",
      "people": [
        "josephVilleneuve",
        "marieTremblay",
        "alidaV",
        "georgesTremblay",
        "elisabethJean"
      ],
      "facts": [
        "Eleven children of Joseph Villeneuve and Marie Tremblay, baptized at Jonquière (1901, 1906), Delisle (1903–1914) and Saint-Nazaire (1916–1923)",
        "Alida, baptized Marie Anita Jeannida, born 28 January 1914, baptized 29 January 1914 at Delisle; godparents David Dallaire and Sophie Villeneuve",
        "Joseph William Villeneuve, born 23 January 1906 at Saint-Dominique, Jonquière, died 2 April 1912 at Delisle aged 6; his father Joseph was present at the burial",
        "Joseph Laurent Villeneuve, born 11 September 1910 at Delisle; godparents Joseph Tremblay (Marie's brother) and Anna Maltais"
      ]
    },
    {
      "id": "shlsjJosephMarieMarriage",
      "title": "Marriage of Joseph Villeneuve and Marie Tremblay, Jonquière",
      "kind": "Primary · Parish register",
      "repo": "Saint-Dominique, Jonquière, register M-5, via Société d'histoire du Lac-Saint-Jean; NosOrigines #1477873 and #1477874",
      "date": "8 January 1901",
      "href": "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1477873",
      "place": "jonquiere",
      "people": [
        "josephVilleneuve",
        "marieTremblay",
        "guillaumeVilleneuve",
        "aimeeBergeron",
        "georgesTremblay",
        "elisabethJean"
      ],
      "facts": [
        "Married 8 January 1901 at Saint-Dominique, Jonquière",
        "Joseph, son of Guillaume Villeneuve and Aimée Bergeron; Marie, daughter of Georges Tremblay and Élisabeth Jean",
        "The only Joseph Villeneuve and Marie Tremblay marriage in the SHLSJ index early enough for Alida's 1914 birth (the others are 1923 and 1933)"
      ]
    },
    {
      "id": "nosVilleneuveChain",
      "title": "NosOrigines: the Villeneuve (Amiot dit Villeneuve) chain from Joseph (1876) to Philippe Amiot",
      "kind": "Secondary · Compiled genealogy citing parish registers",
      "repo": "NosOrigines.qc.ca #1477873, #1745502, #1745501, #77510, #77511, #5930, #5931, #5932, #5933, #68454, #768084, #5936, #5937, #5938, #5939, #5940, #5941",
      "date": "1626–1960",
      "href": "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1477873",
      "place": "metabetchouan",
      "people": [
        "josephVilleneuve",
        "marieTremblay",
        "guillaumeVilleneuve",
        "aimeeBergeron",
        "leonVilleneuve",
        "saraBilodeau",
        "basileAmiot",
        "feliciteCote",
        "josephAmiot1722",
        "marieAnneGagneV",
        "josephAmiot1696",
        "louiseBouchard",
        "pierreAmiot",
        "louiseJeanneTaudiere",
        "mathieuAmiot",
        "marieMiville",
        "philippeAmiot",
        "anneCouvent"
      ],
      "facts": [
        "Joseph Villeneuve born 30 September 1876 at St-Jérôme, Métabetchouan; died 14 May 1960 in Canton Taché (Saint-Nazaire)",
        "Marie Tremblay born 7 August 1878 at Jonquière; died 17 November 1958 in Canton Taché",
        "Line: Guillaume (b. 1850) and Aimée Bergeron; Léon (1810–1887) and Sara Bilodeau; Basile Amiot dit Villeneuve (1755–1825) and Félicité Côté; Joseph Amiot (1722–1755) and Marie-Anne Gagné; Joseph Amiot (1696–1722) and Louise Bouchard; Pierre Amiot dit Villeneuve (1653–after 1708) and Louise-Jeanne Taudière; Mathieu Amiot and Marie Miville; Philippe Amiot and Anne Couvent"
      ]
    },
    {
      "id": "dcbMathieuAmiot",
      "title": "Dictionary of Canadian Biography: Mathieu Amiot (Amyot) de Villeneuve",
      "kind": "Primary · Scholarly biography",
      "repo": "Dictionary of Canadian Biography, vol. I",
      "date": "c. 1626–1688",
      "href": "https://www.biographi.ca/en/bio/amiot_mathieu_1E.html",
      "place": "quebec",
      "people": [
        "mathieuAmiot",
        "marieMiville",
        "philippeAmiot",
        "anneCouvent",
        "pierreAmiot"
      ],
      "facts": [
        "Came to Québec with his parents in 1635",
        "Jesuit donné and interpreter at Trois-Rivières and possibly in Huronia",
        "Married Marie Miville, 22 October 1650 (DCB); died 18 November 1688 (DCB)",
        "Received Pointe-Villeneuve near Saint-Augustin in 1665 and the seigneury of Vincelotte in 1672"
      ]
    },
    {
      "id": "foAmiotCouvent",
      "title": "Fichier Origine #310126: Philippe Amiot and Anne Couvent",
      "kind": "Primary · Origin record",
      "repo": "Fédération québécoise des sociétés de généalogie, Fichier Origine #310126; 20 January 1626 act of notary Antoine Courand",
      "date": "1626–1675",
      "href": "https://www.fichierorigine.com/",
      "place": "brecy",
      "people": [
        "philippeAmiot",
        "anneCouvent",
        "guillaumeCouvent",
        "antoinetteLongueval",
        "mathieuAmiot"
      ],
      "facts": [
        "Philippe Amiot born about 1600–1601 at Soissons; married Anne Couvent about 1626–1627 at Brécy or Épieds, Aisne",
        "20 January 1626: Philippe bought Antoinette de Longueval's 14-room house and 32 arpents at Estrées",
        "Arrived Québec summer 1635; Anne Couvent buried 26 December 1675 at Notre-Dame de Québec"
      ]
    },
    {
      "id": "nosTremblayChain",
      "title": "NosOrigines: the Tremblay chain from Marie (1878) to Pierre Tremblay",
      "kind": "Secondary · Compiled genealogy citing parish registers",
      "repo": "NosOrigines.qc.ca #1477874, #1863738, #1863739, #502368, #502369, #69332, #69333, #5836, #5835, #1391, #1392, #1342, #1347",
      "date": "1657–1958",
      "href": "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1477874",
      "place": "jonquiere",
      "people": [
        "marieTremblay",
        "georgesTremblay",
        "elisabethJean",
        "josephTremblay1808",
        "margueriteDufour",
        "louisDavidTremblay",
        "dorotheeBrisson",
        "michelDavidTremblay",
        "marieDesmeules",
        "guillaumeTremblay1707",
        "marieJeanneDinelle",
        "louisTremblay1667",
        "francoiseMorel",
        "pierreTremblay1626",
        "ozanneAchon"
      ],
      "facts": [
        "Line: Georges (1841–1930) and Élisabeth Jean; Joseph (1808–1851) and Marguerite Dufour; Louis-David (1776–1857) and Dorothée Brisson; Michel-David (1748–1842) and Marie Desmeules; Guillaume (1707–1755) and Marie-Jeanne Dinelle; Louis (b. 1667) and Françoise Morel; Pierre Tremblay and Ozanne Achon"
      ]
    },
    {
      "id": "foPierreTremblay",
      "title": "Fichier Origine #243980: Pierre Tremblay",
      "kind": "Primary · Origin record",
      "repo": "Fédération québécoise des sociétés de généalogie, Fichier Origine #243980",
      "date": "1623–1689",
      "href": "https://www.fichierorigine.com/",
      "place": "randonnai",
      "people": [
        "pierreTremblay1626",
        "philibertTremblay",
        "jeanneCoignet",
        "jeanCoignet",
        "barbeCoignet",
        "ozanneAchon"
      ],
      "facts": [
        "Pierre Tremblay born about 1626 at Randonnai, son of Philibert Tremblay and Jeanne Coignet",
        "Contract as engagé of Noël Juchereau, Tourouvre, 9 April 1647",
        "Philibert and Jeanne married 3 October 1623 at Normandel; Jeanne daughter of Jean Coignet and Barbe",
        "Philibert buried 17 November 1642 in the church of Saint-Malo, Randonnai"
      ]
    },
    {
      "id": "foOzanneAchon",
      "title": "Fichier Origine #240004: Ozanne Achon",
      "kind": "Primary · Origin record",
      "repo": "Fédération québécoise des sociétés de généalogie, Fichier Origine #240004",
      "date": "1633–1707",
      "href": "https://www.fichierorigine.com/",
      "place": "chambon",
      "people": [
        "ozanneAchon",
        "pierreTremblay1626"
      ],
      "facts": [
        "Baptized 18 July 1633 at Notre-Dame, Chambon",
        "Daughter of Jean Achon, day labourer, and Hélène Regnault",
        "Married Pierre Tremblay 2 October 1657 at Notre-Dame de Québec"
      ]
    },
    {
      "id": "wikitreeTremblayParents",
      "title": "WikiTree Tremblay-14: parents of Philibert Tremblay",
      "kind": "Secondary · Compiled genealogy",
      "repo": "WikiTree, Perche compilations",
      "date": "late 1500s",
      "href": "https://www.wikitree.com/wiki/Tremblay-14",
      "place": "randonnai",
      "people": [
        "philibertTremblay",
        "louisTremblaySr",
        "nicoleTremblay"
      ],
      "facts": [
        "Names Louis Tremblay and Nicole as Philibert's parents",
        "Not confirmed by Fichier Origine #243980, so treated as secondary"
      ]
    },
    {
      "id": "foMathurinVilleneuve",
      "title": "Fichier Origine #244089: Mathurin Villeneuve (ancestor of Gilles and Jacques Villeneuve)",
      "kind": "Primary · Origin record",
      "repo": "Fédération québécoise des sociétés de généalogie, Fichier Origine #244089; NosOrigines #24869–#24897",
      "date": "1645–1669",
      "href": "https://www.fichierorigine.com/",
      "place": "ilere",
      "people": [
        "mathieuAmiot"
      ],
      "facts": [
        "Mathurin Villeneuve baptized 17 December 1645 at Sainte-Marie-de-Ré, Île de Ré",
        "Arrived 1665 as a cooper; married Marguerite Lemarché dite Laroche 26 November 1669 at Québec",
        "Founding ancestor of the Villeneuve family of Gilles and Jacques Villeneuve, unrelated to the Amiot dit Villeneuve family"
      ]
    },
    {
      "id": "percheDenisVilleneuve",
      "title": "Perche-Québec: genealogy of Denis Villeneuve",
      "kind": "Secondary · Compiled genealogy",
      "repo": "Perche-Québec",
      "date": "1967",
      "place": "quebec",
      "people": [
        "mathieuAmiot"
      ],
      "facts": [
        "Film director Denis Villeneuve descends in the direct male line from Mathieu Amiot dit Villeneuve"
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
    }
  ],
  "places": [
    {
      "id": "jonquiere",
      "name": "Jonquière (Saint-Dominique)",
      "region": "Saguenay–Lac-Saint-Jean, Quebec, Canada",
      "lat": 48.4135,
      "lng": -71.2539,
      "era": "1868–1930",
      "eras": [
        "1800",
        "1900"
      ],
      "text": "Where Guillaume Villeneuve married Aimée Bergeron in 1874, Georges Tremblay married Élisabeth Jean in 1868, and Joseph Villeneuve married Marie Tremblay on 8 January 1901. Marie was born here in 1878.",
      "people": [
        "guillaumeVilleneuve",
        "aimeeBergeron",
        "georgesTremblay",
        "elisabethJean",
        "josephVilleneuve",
        "marieTremblay"
      ]
    },
    {
      "id": "chicoutimi",
      "name": "Chicoutimi (Saint-François-Xavier)",
      "region": "Saguenay–Lac-Saint-Jean, Quebec, Canada",
      "lat": 48.4286,
      "lng": -71.0637,
      "era": "1851",
      "eras": [
        "1800"
      ],
      "text": "Where Joseph Tremblay (1808–1851) died on 30 December 1851.",
      "people": [
        "josephTremblay1808"
      ]
    },
    {
      "id": "steagnes",
      "name": "Sainte-Agnès",
      "region": "Charlevoix, Quebec, Canada",
      "lat": 47.663,
      "lng": -70.2675,
      "era": "1850",
      "eras": [
        "1800"
      ],
      "text": "Where Guillaume Villeneuve was born on 27 March 1850.",
      "people": [
        "guillaumeVilleneuve"
      ]
    },
    {
      "id": "lamalbaie",
      "name": "La Malbaie (Saint-Étienne)",
      "region": "Charlevoix, Quebec, Canada",
      "lat": 47.6575,
      "lng": -70.1539,
      "era": "1810–1858",
      "eras": [
        "1800"
      ],
      "text": "Where Léon Villeneuve was born in 1810 and married Sara Bilodeau in 1830, where Basile Amiot dit Villeneuve died in 1825, and where Georges Tremblay and Élisabeth Jean were born in the 1840s.",
      "people": [
        "leonVilleneuve",
        "saraBilodeau",
        "basileAmiot",
        "georgesTremblay",
        "elisabethJean",
        "josephTremblay1808",
        "margueriteDufour"
      ]
    },
    {
      "id": "baiestpaul",
      "name": "Baie-Saint-Paul",
      "region": "Charlevoix, Quebec, Canada",
      "lat": 47.4443,
      "lng": -70.5054,
      "era": "1717–1793",
      "eras": [
        "1700"
      ],
      "text": "Where Joseph Amiot married Louise Bouchard in 1717, Guillaume Tremblay married Marie-Jeanne Dinelle in 1729, and Basile Amiot dit Villeneuve married Félicité Côté in 1793.",
      "people": [
        "josephAmiot1696",
        "louiseBouchard",
        "guillaumeTremblay1707",
        "marieJeanneDinelle",
        "basileAmiot",
        "feliciteCote"
      ]
    },
    {
      "id": "petiteriviere",
      "name": "Petite-Rivière-Saint-François",
      "region": "Charlevoix, Quebec, Canada",
      "lat": 47.3036,
      "lng": -70.568,
      "era": "1707–1755",
      "eras": [
        "1700"
      ],
      "text": "Where Guillaume Tremblay was born in 1707, Joseph Amiot dit Villeneuve married Marie-Anne Gagné in 1746, and Basile Amiot was baptized in 1755.",
      "people": [
        "guillaumeTremblay1707",
        "josephAmiot1722",
        "marieAnneGagneV",
        "basileAmiot"
      ]
    },
    {
      "id": "ileauxcoudres",
      "name": "L'Île-aux-Coudres (Saint-Louis)",
      "region": "Charlevoix, Quebec, Canada",
      "lat": 47.4208,
      "lng": -70.3813,
      "era": "1755–1864",
      "eras": [
        "1700",
        "1800"
      ],
      "text": "Island home of four generations of Tremblays, from Guillaume (buried 1755) to Joseph (born 1808). Joseph Amiot dit Villeneuve, an inhabitant of the island, drowned within sight of it in September 1755.",
      "people": [
        "josephAmiot1722",
        "marieAnneGagneV",
        "guillaumeTremblay1707",
        "michelDavidTremblay",
        "marieDesmeules",
        "louisDavidTremblay",
        "dorotheeBrisson",
        "josephTremblay1808"
      ]
    },
    {
      "id": "staugustin",
      "name": "Saint-Augustin-de-Desmaures",
      "region": "Capitale-Nationale, Quebec, Canada",
      "lat": 46.7434,
      "lng": -71.457,
      "era": "1665–1724",
      "eras": [
        "1600",
        "1700"
      ],
      "text": "Near Mathieu Amiot's 1665 estate of Pointe-Villeneuve, which gave the family its Villeneuve name. Birthplace of Joseph Amiot (1696) and his son Joseph (1722).",
      "people": [
        "mathieuAmiot",
        "pierreAmiot",
        "louiseJeanneTaudiere",
        "josephAmiot1696",
        "josephAmiot1722"
      ]
    },
    {
      "id": "charlesbourg",
      "name": "Charlesbourg",
      "region": "Capitale-Nationale, Quebec, Canada",
      "lat": 46.8956,
      "lng": -71.2908,
      "era": "1706",
      "eras": [
        "1700"
      ],
      "text": "Where Marie-Jeanne Dinelle (Glinel) was baptized in 1706.",
      "people": [
        "marieJeanneDinelle"
      ]
    },
    {
      "id": "steannebeaupre",
      "name": "Sainte-Anne-de-Beaupré",
      "region": "Côte-de-Beaupré, Quebec, Canada",
      "lat": 47.0261,
      "lng": -70.9253,
      "era": "1706",
      "eras": [
        "1700"
      ],
      "text": "Where Louis Tremblay married his second wife, Françoise Morel, on 19 July 1706.",
      "people": [
        "louisTremblay1667",
        "francoiseMorel"
      ]
    },
    {
      "id": "larochelle",
      "name": "La Rochelle (Notre-Dame)",
      "region": "Charente-Maritime, France",
      "lat": 46.1597,
      "lng": -1.1516,
      "era": "1681",
      "eras": [
        "1600"
      ],
      "text": "Where Pierre Amiot dit Villeneuve, a sailor, married Louise-Jeanne Taudière on 22 January 1681.",
      "people": [
        "pierreAmiot",
        "louiseJeanneTaudiere"
      ]
    },
    {
      "id": "ilere",
      "name": "Île de Ré (Sainte-Marie-de-Ré)",
      "region": "Charente-Maritime, France",
      "lat": 46.2005,
      "lng": -1.4003,
      "era": "1645–1665",
      "eras": [
        "1600"
      ],
      "text": "Birthplace of Mathurin Villeneuve (baptized 1645), the unrelated pioneer whose descendants include the Formula 1 drivers Gilles and Jacques Villeneuve.",
      "people": [
        "mathieuAmiot"
      ]
    },
    {
      "id": "chambon",
      "name": "Chambon (Notre-Dame)",
      "region": "Charente-Maritime (Aunis), France",
      "lat": 46.1257,
      "lng": -0.8498,
      "era": "1633",
      "eras": [
        "1600"
      ],
      "text": "Where Ozanne Achon was baptized on 18 July 1633.",
      "people": [
        "ozanneAchon"
      ]
    },
    {
      "id": "brecy",
      "name": "Brécy, Épieds & Estrées",
      "region": "Aisne, Picardie, France",
      "lat": 49.1486,
      "lng": 3.4303,
      "era": "c. 1581–1635",
      "eras": [
        "1500",
        "1600"
      ],
      "text": "Home of Guillaume Couvent and Antoinette de Longueval and birthplace of their daughter Anne Couvent, who married Philippe Amiot about 1626–1627. In January 1626 Philippe bought Antoinette's house at Estrées.",
      "people": [
        "philippeAmiot",
        "anneCouvent",
        "guillaumeCouvent",
        "antoinetteLongueval"
      ]
    },
    {
      "id": "randonnai",
      "name": "Randonnai (Saint-Malo)",
      "region": "Orne, Perche, France",
      "lat": 48.6425,
      "lng": 0.6632,
      "era": "late 1500s–1647",
      "eras": [
        "1500",
        "1600"
      ],
      "text": "Birthplace of Pierre Tremblay, founding ancestor of Quebec's Tremblays, and burial place of his father Philibert (1642).",
      "people": [
        "pierreTremblay1626",
        "philibertTremblay",
        "louisTremblaySr",
        "nicoleTremblay"
      ]
    },
    {
      "id": "normandel",
      "name": "Normandel (Saint-Firmin)",
      "region": "Orne, Perche, France",
      "lat": 48.6507,
      "lng": 0.7209,
      "era": "1623",
      "eras": [
        "1600"
      ],
      "text": "Where Philibert Tremblay married Jeanne Coignet on 3 October 1623.",
      "people": [
        "philibertTremblay",
        "jeanneCoignet",
        "jeanCoignet",
        "barbeCoignet"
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
    }
  ],
  "timeline": [
    {
      "year": "late 1500s",
      "sort": 1580,
      "title": "Louis Tremblay and Nicole live in the Perche",
      "text": "Secondary Perche compilations name them as the parents of Philibert Tremblay; Fichier Origine does not.",
      "people": [
        "louisTremblaySr",
        "nicoleTremblay",
        "philibertTremblay"
      ]
    },
    {
      "year": "c. 1581",
      "sort": 1581,
      "title": "Antoinette de Longueval is born",
      "text": "Mother of Anne Couvent, of Estrées in the Aisne, and the earliest dated ancestor on the Villeneuve line.",
      "people": [
        "antoinetteLongueval",
        "guillaumeCouvent"
      ]
    },
    {
      "year": "1623",
      "sort": 1623,
      "title": "Philibert Tremblay marries Jeanne Coignet at Normandel",
      "text": "Married 3 October 1623 at Saint-Firmin, Normandel, in the Perche.",
      "people": [
        "philibertTremblay",
        "jeanneCoignet"
      ]
    },
    {
      "year": "1626",
      "sort": 1626,
      "title": "Philippe Amiot buys a house at Estrées",
      "text": "On 20 January 1626 Philippe Amiot bought Antoinette de Longueval's 14-room house and 32 arpents at Estrées; he married her daughter Anne Couvent about 1626–1627.",
      "people": [
        "philippeAmiot",
        "antoinetteLongueval",
        "anneCouvent"
      ]
    },
    {
      "year": "c. 1626",
      "sort": 1626.5,
      "title": "Pierre Tremblay is born at Randonnai",
      "text": "Born about 1626 at Randonnai in the Perche, son of Philibert Tremblay and Jeanne Coignet.",
      "people": [
        "pierreTremblay1626"
      ]
    },
    {
      "year": "1635",
      "sort": 1635,
      "title": "Philippe Amiot and Anne Couvent arrive at Québec",
      "text": "They arrived in the summer of 1635 with their son Mathieu.",
      "people": [
        "philippeAmiot",
        "anneCouvent",
        "mathieuAmiot"
      ]
    },
    {
      "year": "1636",
      "sort": 1636,
      "title": "Marie Rollet attends the baptism of Charles Amiot",
      "text": "When Philippe Amiot and Anne Couvent baptized their son Charles at Québec, Marie Rollet, widow of Louis Hébert and an ancestor on the Fournier side, was present.",
      "people": [
        "philippeAmiot",
        "anneCouvent",
        "marieRollet"
      ]
    },
    {
      "year": "1642",
      "sort": 1642,
      "title": "Philibert Tremblay is buried at Randonnai",
      "text": "Buried 17 November 1642 inside the church of Saint-Malo, Randonnai.",
      "people": [
        "philibertTremblay"
      ]
    },
    {
      "year": "1647",
      "sort": 1647,
      "title": "Pierre Tremblay sails for New France",
      "text": "Engaged as a worker for Noël Juchereau by a contract signed at Tourouvre on 9 April 1647.",
      "people": [
        "pierreTremblay1626"
      ]
    },
    {
      "year": "1650",
      "sort": 1650,
      "title": "Mathieu Amiot marries Marie Miville",
      "text": "Married at Québec in October or November 1650 (the Dictionary of Canadian Biography gives 22 October).",
      "people": [
        "mathieuAmiot",
        "marieMiville"
      ]
    },
    {
      "year": "1657",
      "sort": 1657,
      "title": "Pierre Tremblay marries Ozanne Achon",
      "text": "Married 2 October 1657 at Notre-Dame de Québec.",
      "people": [
        "pierreTremblay1626",
        "ozanneAchon"
      ]
    },
    {
      "year": "1665",
      "sort": 1665,
      "title": "Mathieu Amiot receives Pointe-Villeneuve",
      "text": "The estate near Saint-Augustin gave the family the name Villeneuve.",
      "people": [
        "mathieuAmiot"
      ]
    },
    {
      "year": "1667",
      "sort": 1667.5,
      "title": "Louis Tremblay is baptized at Château-Richer",
      "text": "Born 29 September 1667, son of Pierre Tremblay and Ozanne Achon.",
      "people": [
        "louisTremblay1667"
      ]
    },
    {
      "year": "1681",
      "sort": 1681,
      "title": "Pierre Amiot dit Villeneuve marries at La Rochelle",
      "text": "Married Louise-Jeanne Taudière on 22 January 1681 at Notre-Dame de La Rochelle.",
      "people": [
        "pierreAmiot",
        "louiseJeanneTaudiere"
      ]
    },
    {
      "year": "1688",
      "sort": 1688,
      "title": "Mathieu Amiot, Sieur de Villeneuve, dies at Québec",
      "text": "Died 18 November 1688 according to the Dictionary of Canadian Biography; NosOrigines gives a burial on 19 December 1688.",
      "people": [
        "mathieuAmiot"
      ]
    },
    {
      "year": "1706",
      "sort": 1706,
      "title": "Louis Tremblay marries Françoise Morel",
      "text": "Married on 19 July 1706 at Sainte-Anne-de-Beaupré, as his second wife.",
      "people": [
        "louisTremblay1667",
        "francoiseMorel"
      ]
    },
    {
      "year": "1717",
      "sort": 1717,
      "title": "Joseph Amiot marries Louise Bouchard",
      "text": "Married 13 July 1717 at Baie-Saint-Paul.",
      "people": [
        "josephAmiot1696",
        "louiseBouchard"
      ]
    },
    {
      "year": "1729",
      "sort": 1729,
      "title": "Guillaume Tremblay marries Marie-Jeanne Dinelle",
      "text": "Married 23 November 1729 at Baie-Saint-Paul.",
      "people": [
        "guillaumeTremblay1707",
        "marieJeanneDinelle"
      ]
    },
    {
      "year": "1746",
      "sort": 1746,
      "title": "Joseph Amiot dit Villeneuve marries Marie-Anne Gagné",
      "text": "Married 7 November 1746 at Petite-Rivière-Saint-François.",
      "people": [
        "josephAmiot1722",
        "marieAnneGagneV"
      ]
    },
    {
      "year": "1755",
      "sort": 1755,
      "title": "Joseph Amiot dit Villeneuve drowns off L'Île-aux-Coudres",
      "text": "Drowned about 20 September 1755 within sight of the island; his son Basile was baptized a week later.",
      "people": [
        "josephAmiot1722",
        "basileAmiot"
      ]
    },
    {
      "year": "1771",
      "sort": 1771,
      "title": "Michel-David Tremblay marries Marie Desmeules",
      "text": "Married 2 September 1771 on L'Île-aux-Coudres.",
      "people": [
        "michelDavidTremblay",
        "marieDesmeules"
      ]
    },
    {
      "year": "1793",
      "sort": 1793,
      "title": "Basile Amiot dit Villeneuve marries Félicité Côté",
      "text": "Married 23 July 1793 at Baie-Saint-Paul.",
      "people": [
        "basileAmiot",
        "feliciteCote"
      ]
    },
    {
      "year": "1801",
      "sort": 1801.5,
      "title": "Louis-David Tremblay marries Dorothée Brisson",
      "text": "Married 29 September 1801 on L'Île-aux-Coudres.",
      "people": [
        "louisDavidTremblay",
        "dorotheeBrisson"
      ]
    },
    {
      "year": "1830",
      "sort": 1830,
      "title": "Léon Villeneuve marries Sara Bilodeau",
      "text": "Married 23 November 1830 at La Malbaie. In this generation the family dropped Amiot and kept Villeneuve.",
      "people": [
        "leonVilleneuve",
        "saraBilodeau"
      ]
    },
    {
      "year": "1832",
      "sort": 1832,
      "title": "Joseph Tremblay marries Marguerite Dufour",
      "text": "Married 20 February 1832 at La Malbaie.",
      "people": [
        "josephTremblay1808",
        "margueriteDufour"
      ]
    },
    {
      "year": "1868",
      "sort": 1868.5,
      "title": "Georges Tremblay marries Élisabeth Jean",
      "text": "Married 11 February 1868 at Saint-Dominique, Jonquière.",
      "people": [
        "georgesTremblay",
        "elisabethJean"
      ]
    },
    {
      "year": "1874",
      "sort": 1874,
      "title": "Guillaume Villeneuve marries Aimée Bergeron",
      "text": "Married 16 February 1874 at Jonquière.",
      "people": [
        "guillaumeVilleneuve",
        "aimeeBergeron"
      ]
    },
    {
      "year": "1876",
      "sort": 1876,
      "title": "Joseph Villeneuve is born at Métabetchouan",
      "text": "Born 30 September 1876 at St-Jérôme, Métabetchouan.",
      "people": [
        "josephVilleneuve"
      ]
    },
    {
      "year": "1901",
      "sort": 1901.1,
      "title": "Joseph Villeneuve marries Marie Tremblay at Jonquière",
      "text": "Married 8 January 1901 at Saint-Dominique, Jonquière.",
      "people": [
        "josephVilleneuve",
        "marieTremblay"
      ]
    },
    {
      "year": "1912",
      "sort": 1912,
      "title": "William Villeneuve dies at Delisle",
      "text": "Joseph and Marie's son William, born at Jonquière in 1906, died at Delisle on 2 April 1912, aged 6, showing the family had moved from Jonquière to Delisle.",
      "people": [
        "josephVilleneuve",
        "marieTremblay"
      ]
    },
    {
      "year": "1958",
      "sort": 1958,
      "title": "Marie Tremblay dies",
      "text": "Died 17 November 1958 in Canton Taché (Saint-Nazaire).",
      "people": [
        "marieTremblay"
      ]
    },
    {
      "year": "1960",
      "sort": 1960,
      "title": "Joseph Villeneuve dies",
      "text": "Died 14 May 1960 in Canton Taché (Saint-Nazaire).",
      "people": [
        "josephVilleneuve"
      ]
    }
  ],
  "research": [
    {
      "heading": "The Villeneuve and Tremblay family of Alida Villeneuve",
      "paras": [
        {
          "text": "Alida Villeneuve (baptized Marie Anita Jeannida, 1914–2002), wife of Célestin Gendron, was the daughter of Joseph Villeneuve (1876–1960) and Marie Tremblay (1878–1958), who married on 8 January 1901 at Saint-Dominique, Jonquière. Because both names are very common in the region, the couple was confirmed by four records: Alida's 1914 baptism, whose godmother Sophie Villeneuve was Joseph's first cousin; the birth of their son William at Jonquière in 1906 and his burial at Delisle in 1912; the 1910 baptism of their son Laurent, whose godfather was Marie's brother Joseph Tremblay; and the couple's deaths in Canton Taché (Saint-Nazaire) in 1958 and 1960.",
          "refs": [
            "shlsjAlida",
            "shlsjVilleneuveFamily",
            "shlsjJosephMarieMarriage"
          ]
        },
        {
          "text": "Joseph's line is Amiot (Amyot) dit Villeneuve. It runs from Guillaume Villeneuve (born 1850 at Sainte-Agnès) and Léon Villeneuve (1810–1887) back to Basile Amiot dit Villeneuve, whose son dropped Amiot and kept Villeneuve, and on through two Joseph Amiots, one of whom drowned off L'Île-aux-Coudres in 1755, to Pierre Amiot dit Villeneuve, who married at La Rochelle in 1681. Pierre was the son of Mathieu Amiot, Sieur de Villeneuve (c. 1626–1688), a Jesuit donné and interpreter who came to Québec in 1635 and whose 1665 estate of Pointe-Villeneuve gave the family its name. Mathieu's parents, Philippe Amiot and Anne Couvent, came from the Aisne in Picardie, and Anne's parents Guillaume Couvent and Antoinette de Longueval are the earliest known on this line.",
          "refs": [
            "nosVilleneuveChain",
            "dcbMathieuAmiot",
            "foAmiotCouvent"
          ]
        },
        {
          "text": "Marie's line runs through Georges Tremblay (1841–1930) of Jonquière, Joseph Tremblay (1808–1851), and three generations on L'Île-aux-Coudres, to Louis Tremblay (born 1667 at Château-Richer) and his father Pierre Tremblay (c. 1626–before 1689), who came from Randonnai in the Perche in 1647 and is the founding ancestor of Quebec's Tremblays. Pierre's parents were Philibert Tremblay and Jeanne Coignet. Jeanne's parents, Jean Coignet and Barbe, are confirmed by Fichier Origine; Philibert's parents, Louis Tremblay and Nicole, rest only on secondary compilations.",
          "refs": [
            "nosTremblayChain",
            "foPierreTremblay",
            "foOzanneAchon",
            "wikitreeTremblayParents"
          ]
        },
        {
          "text": "The Villeneuve surname is not a link to the Formula 1 drivers Gilles and Jacques Villeneuve. They descend from Mathurin Villeneuve, baptized on Île de Ré in 1645, a different pioneer from Mathieu Amiot dit Villeneuve. Film director Denis Villeneuve, however, descends in the direct male line from Mathieu Amiot dit Villeneuve. The two branches also touch: when Philippe Amiot and Anne Couvent baptized their son Charles at Québec in 1636, Marie Rollet, widow of Louis Hébert and an ancestor on the Fournier side, was present.",
          "refs": [
            "foMathurinVilleneuve",
            "percheDenisVilleneuve",
            "foAmiotCouvent"
          ]
        },
        {
          "text": "Three points remain open. The Dictionary of Canadian Biography and NosOrigines differ on Mathieu Amiot's marriage (22 October or November 1650) and death or burial (18 November or 19 December 1688). Philibert Tremblay's parents are secondary only. And some online trees link Antoinette de Longueval to the noble de Longueval house, while others caution she may belong to an unrelated family of the same name.",
          "refs": [
            "dcbMathieuAmiot",
            "wikitreeTremblayParents",
            "foAmiotCouvent"
          ]
        }
      ]
    }
  ],
  "methodology": [
    "Compiled 22 December 2026 from Société d'histoire du Lac-Saint-Jean extractions, NosOrigines, Fichier Origine, the Dictionary of Canadian Biography, and Perche compilations.",
    "Joseph Villeneuve and Marie Tremblay were identified by Alida's 1914 baptism, the 1906–1912 records of their son William, Laurent's 1910 baptism, and the couple's 1958 and 1960 deaths in Canton Taché.",
    "The Villeneuve surname on this tree is Amiot dit Villeneuve. Formula 1 drivers Gilles and Jacques Villeneuve descend from Mathurin Villeneuve of Île de Ré, a different pioneer. Film director Denis Villeneuve descends in the male line from Mathieu Amiot dit Villeneuve; that connection rests on a compiled secondary genealogy.",
    "Philibert Tremblay's parents Louis and Nicole are secondary only. Fichier Origine stops at Philibert and Jeanne Coignet.",
    "Some online trees link Antoinette de Longueval to the noble de Longueval house; others caution she may belong to an unrelated family of the same name. The tree stops at Guillaume Couvent and Antoinette de Longueval.",
    "Living descendants of Alida are omitted. Her husband Célestin and son Raymond are on the Gendron tree."
  ]
};
