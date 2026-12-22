/* Generated from portraits.canvas.tsx Historical Highlights. */
export type HighlightCategory = "royalty" | "office" | "wars" | "tidbits";
export type HighlightBranch = "ys" | "anderson" | "gendron" | "villeneuve";
export type HighlightStatus = "Verified" | "Collateral" | "Disputed / Tradition";

export interface HighlightSource {
  title: string;
  href?: string;
}

export interface Highlight {
  id: string;
  cat: HighlightCategory;
  branches: HighlightBranch[];
  title: string;
  era: string;
  status: HighlightStatus;
  story: string;
  lineage: string;
  people: string[];
  sources: HighlightSource[];
}

export interface Portrait {
  key: string;
  file: string;
  ratio: string;
  name: string;
  alt: string;
  caption: string;
  credit: string;
  href: string;
}

export const HIGHLIGHT_BRANCH_LABELS: Record<HighlightBranch, string> = {
  "ys": "Younggren & Solem",
  "anderson": "Anderson (Annie)",
  "gendron": "Gendron (Célestin)",
  "villeneuve": "Villeneuve (Alida)"
};

export const HIGHLIGHT_CATEGORY_LABELS: Record<HighlightCategory, string> = {
  "royalty": "Royalty & Courts",
  "office": "Bishops & Office",
  "wars": "Wars & Military",
  "tidbits": "Historical Tidbits"
};

export const PORTRAITS: Portrait[] = [
  {
    "key": "bpPeder",
    "ratio": "512/1189",
    "name": "Bishop Peder Jenssøn Schjelderup (1571–1646)",
    "alt": "Painted panel portrait of Bishop Peder Schjelderup in a black cap and robe with a white ruff, his coat of arms below, labelled Mag. Peder Schjelderup",
    "caption": "Oil on panel, c. 1761, by Sigvard Kildal",
    "credit": "Tromsø Museum · photo Arnstein Rønning, CC BY-SA 3.0",
    "href": "https://commons.wikimedia.org/wiki/File:Peder_Schjelderup.JPG",
    "file": "bishop-peder-schjelderup.jpg"
  },
  {
    "key": "bpJensSon",
    "ratio": "1200/1808",
    "name": "Bishop Jens Pedersen Skjelderup (1604–1665)",
    "alt": "1666 copper engraving of Bishop Jens Pedersen Skjelderup of Bergen wearing a skullcap and ruff",
    "caption": "Son of Bishop Peder; copper engraving, 1666, by Albert Haelwegh",
    "credit": "Statens Museum for Kunst, Copenhagen · public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Albert_Haelwegh,_Jens_Pedersen_Skjelderup,_,_KKSgb11988,_Statens_Museum_for_Kunst.jpg",
    "file": "bishop-jens-pedersen-skjelderup.jpg"
  },
  {
    "key": "henry3",
    "ratio": "1200/952",
    "name": "King Henry III of England (1207–1272)",
    "alt": "Head of the gilt-bronze tomb effigy of King Henry III, crowned and resting on a pillow, in Westminster Abbey",
    "caption": "Head of his gilt-bronze tomb effigy by William Torel, c. 1291–1293, Westminster Abbey",
    "credit": "Photo Valerie McGlinchey, CC BY-SA 2.0",
    "href": "https://commons.wikimedia.org/wiki/File:Henry_III_funeral_head.jpg",
    "file": "king-henry-iii-tomb-effigy.jpg"
  },
  {
    "key": "henry2",
    "ratio": "1200/900",
    "name": "King Henry II & Eleanor of Aquitaine",
    "alt": "Painted stone tomb effigies of Eleanor of Aquitaine and King Henry II lying side by side at Fontevraud Abbey",
    "caption": "Their painted tomb effigies (early 1200s), Fontevraud Abbey",
    "credit": "Photo by Touriste, public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Aleanor_of_Aqutaine_and_Henri_II.jpg",
    "file": "henry-ii-eleanor-fontevraud-effigies.jpg"
  },
  {
    "key": "blanche",
    "ratio": "1200/1636",
    "name": "Blanche of Castile (1188–1252)",
    "alt": "Gold-ground manuscript page showing Queen Blanche of Castile and her son King Louis IX enthroned above, with an author dictating to a scribe below",
    "caption": "With her son Louis IX; frontispiece of the Bible of St Louis (Toledo Moralized Bible), c. 1227–1234",
    "credit": "Morgan Library & Museum · public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Blanche_of_Castile_and_King_Louis_IX_of_France;_Author_Dictating_to_a_Scribe_-_Google_Art_Project.jpg",
    "file": "blanche-of-castile-bible-of-st-louis.jpg"
  },
  {
    "key": "reinhold",
    "ratio": "1200/1464",
    "name": "Reinhold Ziegler (1677–1729)",
    "alt": "Oval oil portrait of Reinhold Ziegler in a long white curled wig and buttoned coat",
    "caption": "Oil portrait, 1720s, by Peter Petersen Batta",
    "credit": "Norsk portrettarkiv, Riksantikvaren · public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Reinhold_Ziegler.jpg",
    "file": "reinhold-ziegler.jpg"
  }
];

export const CARD_PORTRAITS: Record<string, string[]> = {
  "bpPeder": [
    "bpPeder"
  ],
  "pederChaplain": [
    "bpPeder"
  ],
  "royalDescent": [
    "blanche",
    "henry3",
    "henry2"
  ],
  "portrait": [
    "reinhold"
  ]
};

export const HIGHLIGHTS: Highlight[] = [
  {
    "id": "royalDescent",
    "cat": "royalty",
    "branches": [
      "villeneuve"
    ],
    "status": "Verified",
    "era": "1100s–1600s",
    "title": "A royal gateway: Anne Couvent's documented descent from kings and an emperor",
    "story": "A 2007 archival study by Roland-Yves Gagné and Laurent Kokanosky proved from Picardie notarial records that Anne Couvent is one of New France's three verified royal gateway ancestors. Through her mother Antoinette de Longueval and grandmother Louise de Joyeuse, an unbroken line of 18 generations runs back to King Louis VIII of France and Blanche of Castile, and also to King Henry III of England, Emperor Frederick I Barbarossa, Saint Fernando III of Castile and León, King Amalric I of Jerusalem and King Thibault I of Navarre. The royal blood enters only through the Longueval and Joyeuse side; neither the Amiot nor the Couvent paternal line was noble.",
    "lineage": "Alida Villeneuve → Joseph Villeneuve → Guillaume → Léon → Basile Amiot-Villeneuve → Joseph Amiot (1722) → Joseph Amiot (1696) → Pierre Amiot dit Villeneuve → Mathieu Amiot, Sieur de Villeneuve → Philippe Amiot & Anne Couvent → Guillaume Couvent & Antoinette de Longueval → Louise de Joyeuse → … → King Louis VIII of France & Blanche of Castile",
    "people": [
      "anneCouvent",
      "antoinetteLongueval",
      "guillaumeCouvent",
      "philippeAmiot",
      "mathieuAmiot"
    ],
    "sources": [
      {
        "title": "DuLong: Anne Couvent's royal lineages (with Gagné & Kokanosky, Mémoires de la SGCF, 2007)",
        "href": "https://www.habitant.org/couvent/index.htm"
      },
      {
        "title": "Anne Couvent's descent from King Louis VIII (PDF)",
        "href": "https://habitant.org/couvent/Couvent_Louis_VIII.pdf"
      },
      {
        "title": "Fichier Origine #310126: Philippe Amiot and Anne Couvent",
        "href": "https://www.fichierorigine.com/"
      }
    ]
  },
  {
    "id": "amiotNobility",
    "cat": "royalty",
    "branches": [
      "villeneuve"
    ],
    "status": "Verified",
    "era": "1667–1669",
    "title": "Letters of nobility from King Louis XIV for Mathieu Amiot",
    "story": "In 1667, at Intendant Jean Talon's request, Louis XIV granted Mathieu Amiot letters of nobility, one of only four New France settlers so honoured in that wave. When the letters reached Québec in 1668, Talon was unsure where to register them, and in 1669 the king revoked all unregistered titles. Unlike the other three, Amiot never pursued registration, so his nobility was annulled.",
    "lineage": "Alida Villeneuve → Joseph Villeneuve → Guillaume → Léon → Basile Amiot-Villeneuve → Joseph Amiot (1722) → Joseph Amiot (1696) → Pierre Amiot dit Villeneuve → Mathieu Amiot, Sieur de Villeneuve → Philippe Amiot & Anne Couvent",
    "people": [
      "mathieuAmiot",
      "marieMiville",
      "pierreAmiot"
    ],
    "sources": [
      {
        "title": "Dictionary of Canadian Biography: Mathieu Amiot de Villeneuve",
        "href": "https://www.biographi.ca/en/bio/amiot_mathieu_1E.html"
      }
    ]
  },
  {
    "id": "nicolasApothecary",
    "cat": "royalty",
    "branches": [
      "gendron"
    ],
    "status": "Verified",
    "era": "c. 1570s–1600",
    "title": "Nicolas Hébert, apothecary to Queen Mother Catherine de' Medici",
    "story": "Archival research by Madeleine Jurgens in the Paris notarial archives (1975) confirms that Nicolas Hébert ran the Mortier d'Or apothecary on rue Saint-Honoré, near the Louvre. He served as apothecary and grocer to Queen Mother Catherine de' Medici at the Valois court.",
    "lineage": "Célestin Gendron → Marie-Alphonsine Fournier → … → Guillaume Fournier & Françoise Hébert → Guillaume Hébert → Louis Hébert → Nicolas Hébert & Jacqueline Pajot",
    "people": [
      "nicolasHebert",
      "louisHebert",
      "jacquelinePajot"
    ],
    "sources": [
      {
        "title": "Dictionary of Canadian Biography: Louis Hébert",
        "href": "https://www.biographi.ca/en/bio/hebert_louis_1E.html"
      },
      {
        "title": "Société d'Histoire de la Pharmacie: the Hébert family",
        "href": "https://www.shp-asso.org/hebert/"
      },
      {
        "title": "WikiTree: the Hébert family, citing the Dictionary of Canadian Biography and Paris notarial studies",
        "href": "https://www.wikitree.com/wiki/Hebert-1312"
      }
    ]
  },
  {
    "id": "jehanGunner",
    "cat": "royalty",
    "branches": [
      "gendron"
    ],
    "status": "Verified",
    "era": "c. 1550–bef. 1602",
    "title": "Jehan Rollet, a King's Gunner in Paris",
    "story": "Marie Rollet's Dictionary of Canadian Biography entry records that her father, Jehan Rollet of Paris, was a King's Gunner (canonier du roi). Jehan is not drawn as a separate person on the tree, so his daughter Marie is the link.",
    "lineage": "Célestin Gendron → Marie-Alphonsine Fournier → … → Guillaume Fournier & Françoise Hébert → Guillaume Hébert → Louis Hébert & Marie Rollet → Jehan Rollet & Anne Cogu (not on the tree)",
    "people": [
      "marieRollet",
      "louisHebert"
    ],
    "sources": [
      {
        "title": "Dictionary of Canadian Biography: Marie Rolet (Rollet)",
        "href": "https://www.biographi.ca/en/bio/rollet_marie_1E.html"
      }
    ]
  },
  {
    "id": "pederChaplain",
    "cat": "royalty",
    "branches": [
      "ys"
    ],
    "status": "Verified",
    "era": "1607",
    "title": "King Christian IV summons Peder Schjelderup to Frederiksborg Castle",
    "story": "After hearing Peder Jenssøn Schjelderup preach in Mandal, King Christian IV of Denmark-Norway was so impressed that he summoned him to Denmark. In 1607 he made him Royal Castle Chaplain (slottsprest) at Frederiksborg Castle, before placing him at Vor Frue Kirke in Copenhagen and later appointing him Bishop of Trondheim.",
    "lineage": "Pauline Solem → Amalia Petrine Andersdatter → Petrine Maria Tønder → Karen Abigael Tønder → Peder Tønder Larssen → Christiane Charlotte Tønder (1725) → Peder Augustinussen Tønder → Christiane Charlotte Tønder (1679) → Maren Jørgensdatter Schjelderup → … Jørgen Pedersen Schjelderup → Bishop Peder Jenssøn Schjelderup",
    "people": [
      "bpPeder",
      "jorgenS",
      "marenS"
    ],
    "sources": [
      {
        "title": "Norsk biografisk leksikon: Peder Schjelderup",
        "href": "https://nbl.snl.no/Peder_Schjelderup"
      },
      {
        "title": "Store norske leksikon and Hemneslekt: Schjelderup and Busch families (on the Artifacts tab)"
      }
    ]
  },
  {
    "id": "tonderLoan",
    "cat": "royalty",
    "branches": [
      "ys"
    ],
    "status": "Verified",
    "era": "1630s–1651",
    "title": "Christopher Tønder lends silver to King Christian IV",
    "story": "Christopher Nielssen Tønder grew wealthy from timber, herring and salt-boiling. In the 1630s he lent King Christian IV 460 lodd of silver, taking crown estates and sawmills in Hemne as collateral, and in 1651 he lent 2,700 riksdaler to Jens Bjelke, Chancellor of Norway.",
    "lineage": "Pauline Solem → Amalia Petrine Andersdatter → Petrine Maria Tønder → Karen Abigael Tønder → Peder Tønder Larssen → Christiane Charlotte Tønder (1725) → Peder Augustinussen Tønder → Christiane Charlotte Tønder (1679) → Maren Jørgensdatter Schjelderup → … Dean Ole Christophersen Tønder → Christopher Nielssen Tønder",
    "people": [
      "chrisT",
      "oleT",
      "karenSchr"
    ],
    "sources": [
      {
        "title": "lokalhistoriewiki.no: Christoffer Nielssen (1587–1656)",
        "href": "https://lokalhistoriewiki.no/Christoffer_Nielssen_(1587%E2%80%931656)"
      },
      {
        "title": "Norwegian Wikipedia and Hemneslekt: the Tønder family and Dean Ole Christophersen Tønder (on the Artifacts tab)"
      }
    ]
  },
  {
    "id": "honesty",
    "cat": "royalty",
    "branches": [
      "ys",
      "gendron"
    ],
    "status": "Disputed / Tradition",
    "era": "1500s–1600s",
    "title": "Honesty checks on disputed nobility claims",
    "story": "Three claims that appear in online trees are weaker than they sound. Ursula Christophersdatter Darre belonged to the civic alderman family of Trondheim, not the medieval noble Darre family, whose male line died out in the 1400s. The Norwegian Zieglers' traditional link to the Saxon noble house of Ziegler und Klipphausen has no verified archival bridge from Heinrich Ziegler of Hanover. And although Louis Hébert's Québec land became a noble fief in 1626, holding a noble fief gave seigneurial privileges without making him personally noble. The tree's own profile of Ursula currently calls her noble; that wording is not supported.",
    "lineage": "Solem line: Ursula Darre (through Karen Olufsdatter Schriver) and Heinrich Ziegler. Gendron / Fournier line: Louis Hébert.",
    "people": [
      "ursulaD",
      "heinrichZ",
      "reinhold",
      "louisHebert"
    ],
    "sources": [
      {
        "title": "Store norske leksikon: Darre – norske slekter",
        "href": "https://snl.no/Darre_-_norske_slekter"
      },
      {
        "title": "Norwegian Wikipedia: Ziegler (adelsslekt)",
        "href": "https://no.wikipedia.org/wiki/Ziegler_(slekt)"
      },
      {
        "title": "Dictionary of Canadian Biography: Louis Hébert",
        "href": "https://www.biographi.ca/en/bio/hebert_louis_1E.html"
      }
    ]
  },
  {
    "id": "bpJens",
    "cat": "office",
    "branches": [
      "ys"
    ],
    "status": "Verified",
    "era": "1557–1582",
    "title": "Bishop Jens Pedersen Schjelderup, second Lutheran Bishop of Bergen",
    "story": "Born in Jutland, Jens studied at Copenhagen and Wittenberg, taught physics at the University of Copenhagen and became a doctor of medicine at Rostock before being appointed Bishop of Bergen in 1557. In Christmas week 1570 he removed Catholic saint statues from Bergen Cathedral's high altar, and his defence, Om affgudiske Billeder oc Stytter udi Kirkene (1572), was called Norway's only original work of Reformation theology. His son-in-law, Bishop Jørgen Erikssøn of Stavanger, was a collateral relative.",
    "lineage": "Pauline Solem → Amalia Petrine Andersdatter → Petrine Maria Tønder → Karen Abigael Tønder → Peder Tønder Larssen → Christiane Charlotte Tønder (1725) → Peder Augustinussen Tønder → Christiane Charlotte Tønder (1679) → Maren Jørgensdatter Schjelderup → … Jørgen Pedersen Schjelderup → Bishop Peder Jenssøn Schjelderup → Bishop Jens Pedersen Schjelderup",
    "people": [
      "bpJens",
      "bpPeder",
      "susanna"
    ],
    "sources": [
      {
        "title": "Store norske leksikon: Jens Pedersen Schjelderup",
        "href": "https://snl.no/Jens_Pedersen_Schjelderup"
      }
    ]
  },
  {
    "id": "bpPeder",
    "cat": "office",
    "branches": [
      "ys"
    ],
    "status": "Verified",
    "era": "1622–1642",
    "title": "Bishop Peder Jenssøn Schjelderup, Bishop of Nidaros / Trondheim",
    "story": "Appointed Bishop of Trondheim in 1622 to restore order to a diocese stretching from Sunnmøre to Vardø, Peder Schjelderup set up a permanent funding system with the lensherre Oluf Parsberg to maintain Nidaros Cathedral. He was the first Norwegian bishop known to start organised mission work among the Sámi, endowing the parish priest of Snåsa for it.",
    "lineage": "Pauline Solem → Amalia Petrine Andersdatter → Petrine Maria Tønder → Karen Abigael Tønder → Peder Tønder Larssen → Christiane Charlotte Tønder (1725) → Peder Augustinussen Tønder → Christiane Charlotte Tønder (1679) → Maren Jørgensdatter Schjelderup → … Jørgen Pedersen Schjelderup → Bishop Peder Jenssøn Schjelderup",
    "people": [
      "bpPeder",
      "jorgenS",
      "annaHolck"
    ],
    "sources": [
      {
        "title": "Norsk biografisk leksikon: Peder Schjelderup",
        "href": "https://nbl.snl.no/Peder_Schjelderup"
      }
    ]
  },
  {
    "id": "deanOle",
    "cat": "office",
    "branches": [
      "ys"
    ],
    "status": "Verified",
    "era": "1600s",
    "title": "Dean Ole Christophersen Tønder and parish priest Ole Augustinussen Wivel",
    "story": "Ole Christophersen Tønder (1633–1684), son of Christopher Nielssen Tønder, served as Dean (Stiftsprost) of Nidaros Cathedral and parish priest of Vår Frue Kirke in Trondheim. A generation earlier, Ole Augustinussen Wivel (died 1661) was parish priest of Lødingen in Nordland.",
    "lineage": "Pauline Solem → Amalia Petrine Andersdatter → Petrine Maria Tønder → Karen Abigael Tønder → Peder Tønder Larssen → Christiane Charlotte Tønder (1725) → Peder Augustinussen Tønder → Christiane Charlotte Tønder (1679) → Maren Jørgensdatter Schjelderup → … Dean Ole Christophersen Tønder; and through Augustinus Olsen Wivel → Ole Augustinussen Wivel",
    "people": [
      "oleT",
      "marenS",
      "oleW"
    ],
    "sources": [
      {
        "title": "Norwegian Wikipedia and Hemneslekt: the Tønder family and Dean Ole Christophersen Tønder (on the Artifacts tab)"
      },
      {
        "title": "Hemneslekt and Norwegian Wikipedia: Wivel and Tønder families of Nordland (on the Artifacts tab)"
      }
    ]
  },
  {
    "id": "trondheimMayors",
    "cat": "office",
    "branches": [
      "ys"
    ],
    "status": "Verified",
    "era": "late 1500s–1649",
    "title": "Mayors and aldermen of Trondheim",
    "story": "Two of Pauline's direct ancestors were Mayors (Borgermester) of Trondheim: Oluf Jensen Schriver and Hans Gjertsøn Busch, who was also an alderman. Christopher Bjørnssøn, father of Ursula Darre, was an alderman (Rådmann) of Trondheim.",
    "lineage": "Through Karen Olufsdatter Schriver (wife of Christopher Tønder) → Mayor Oluf Jensen Schriver & Ursula Darre; through Maren Jørgensdatter Schjelderup's mother Anna Hansdatter Busch → Mayor Hans Gjertsøn Busch",
    "people": [
      "olufSchr",
      "hansBusch",
      "karenSchr",
      "annaBusch",
      "ursulaD"
    ],
    "sources": [
      {
        "title": "Norwegian Wikipedia and Hemneslekt: the Tønder family and Dean Ole Christophersen Tønder (on the Artifacts tab)"
      },
      {
        "title": "Store norske leksikon and Hemneslekt: Schjelderup and Busch families (on the Artifacts tab)"
      },
      {
        "title": "Store norske leksikon: Darre – norske slekter",
        "href": "https://snl.no/Darre_-_norske_slekter"
      }
    ]
  },
  {
    "id": "nielsLaur",
    "cat": "office",
    "branches": [
      "ys"
    ],
    "status": "Verified",
    "era": "1500s",
    "title": "Chief Judge Niels Lauritssøn of Mandal",
    "story": "Niels Lauritssøn was Lagmann, the chief regional judge, of Mandal in southern Norway. He was the father of Anna Nielsdatter Holck, who married Bishop Peder Schjelderup at Mandal in 1601.",
    "lineage": "… → Anna Nielsdatter Holck (wife of Bishop Peder Schjelderup) → Niels Lauritssøn",
    "people": [
      "nielsLaur",
      "annaHolck",
      "bpPeder"
    ],
    "sources": [
      {
        "title": "Norsk biografisk leksikon: Peder Schjelderup",
        "href": "https://nbl.snl.no/Peder_Schjelderup"
      },
      {
        "title": "Store norske leksikon and Hemneslekt: Schjelderup and Busch families (on the Artifacts tab)"
      }
    ]
  },
  {
    "id": "tonderBailiff",
    "cat": "office",
    "branches": [
      "ys"
    ],
    "status": "Verified",
    "era": "1610–1656",
    "title": "Royal Bailiff Christopher Nielssen Tønder",
    "story": "Christopher Nielssen Tønder was Captain of Vardøhus Fortress (c. 1610–1612) and estate bailiff for Chancellor Jens Bjelke at Kanestrøm and Austrått and for Reins Kloster. From 1632 to 1656 he was Royal Bailiff (Fogd) and Customs Officer (Toller) of Nordmøre.",
    "lineage": "Pauline Solem → Amalia Petrine Andersdatter → Petrine Maria Tønder → Karen Abigael Tønder → Peder Tønder Larssen → Christiane Charlotte Tønder (1725) → Peder Augustinussen Tønder → Christiane Charlotte Tønder (1679) → Maren Jørgensdatter Schjelderup → … Dean Ole Christophersen Tønder → Christopher Nielssen Tønder",
    "people": [
      "chrisT",
      "oleT"
    ],
    "sources": [
      {
        "title": "lokalhistoriewiki.no: Christoffer Nielssen (1587–1656)",
        "href": "https://lokalhistoriewiki.no/Christoffer_Nielssen_(1587%E2%80%931656)"
      },
      {
        "title": "Norwegian Wikipedia and Hemneslekt: the Tønder family and Dean Ole Christophersen Tønder (on the Artifacts tab)"
      }
    ]
  },
  {
    "id": "zieglerMining",
    "cat": "office",
    "branches": [
      "ys"
    ],
    "status": "Verified",
    "era": "1683–1729",
    "title": "Kongsberg mining official Heinrich Ziegler and ironworks owner Reinhold Ziegler",
    "story": "Heinrich Ziegler came to Norway in 1680 and from 1683 served as Geschworener, a sworn royal mining official, at the Kongsberg Silver Works. His son Reinhold was deputy to the War Commissary General, collecting tithes from Norwegian ironworks, and owned Lesja Ironworks from 1709.",
    "lineage": "Pauline Solem → Just Torstensen Solem → Torsten Johansen Ziegler → … → Reinhold Heinrichsen Ziegler → Heinrich Ziegler",
    "people": [
      "heinrichZ",
      "reinhold",
      "anneFlor"
    ],
    "sources": [
      {
        "title": "Norwegian Wikipedia: Reinhold Ziegler (1677–1729)",
        "href": "https://no.wikipedia.org/wiki/Reinhold_Ziegler_(1677%E2%80%931729)"
      },
      {
        "title": "Hemneslekt, WikiTree and Norwegian Wikipedia: Ziegler family of Lesja Ironworks (on the Artifacts tab)"
      }
    ]
  },
  {
    "id": "louisHebert",
    "cat": "office",
    "branches": [
      "gendron"
    ],
    "status": "Verified",
    "era": "1620–1627",
    "title": "Louis Hébert, New France's first King's Attorney and first seigneur",
    "story": "Champlain appointed Louis Hébert King's Attorney (Procureur du Roi) at Québec in 1620, making him New France's first legal officer. He was also the colony's first seigneur, holding Sault-au-Matelot and Saint-Joseph (Lespinay) in 1623 and 1626.",
    "lineage": "Célestin Gendron → Marie-Alphonsine Fournier → … → Guillaume Fournier & Françoise Hébert → Guillaume Hébert → Louis Hébert",
    "people": [
      "louisHebert",
      "marieRollet",
      "guillaumeHebert"
    ],
    "sources": [
      {
        "title": "Dictionary of Canadian Biography: Louis Hébert",
        "href": "https://www.biographi.ca/en/bio/hebert_louis_1E.html"
      }
    ]
  },
  {
    "id": "seigneurs",
    "cat": "office",
    "branches": [
      "gendron",
      "villeneuve"
    ],
    "status": "Verified",
    "era": "1665–1699",
    "title": "Seigneurs Guillaume Fournier, Mathieu Amiot and Captain Pierre Miville",
    "story": "Intendant Jean Talon granted Guillaume Fournier the seigneury of Fournier (Saint-Joseph, Pointe-au-Foin) on 3 November 1672; he sold it in 1683. On the same day Talon granted Mathieu Amiot the seigneury of Pointe-aux-Bouleaux, and Amiot had taken part in the 1664 election of a syndic at Québec. Mathieu's father-in-law Pierre Miville, father of Marie Miville, was Captain of the Lauson Shore and held an arrière-fief.",
    "lineage": "Gendron / Fournier line: … → Guillaume Fournier. Villeneuve line: … → Mathieu Amiot & Marie Miville (daughter of Pierre Miville, not on the tree).",
    "people": [
      "guillaumeF",
      "francoiseHebert",
      "mathieuAmiot",
      "marieMiville"
    ],
    "sources": [
      {
        "title": "La Mémoire du Québec: Seigneurie Fournier",
        "href": "https://www.lamemoireduquebec.com/wiki/index.php?title=Fournier_%28seigneurie%29"
      },
      {
        "title": "Dictionary of Canadian Biography: Mathieu Amiot de Villeneuve",
        "href": "https://www.biographi.ca/en/bio/amiot_mathieu_1E.html"
      },
      {
        "title": "Dictionary of Canadian Biography: Pierre Miville, dit Le Suisse",
        "href": "https://www.biographi.ca/en/bio/miville_pierre_1E.html"
      },
      {
        "title": "NosOrigines and WikiTree: the Fournier chain",
        "href": "https://www.wikitree.com/wiki/Fournier-1017"
      }
    ]
  },
  {
    "id": "namndeman",
    "cat": "office",
    "branches": [
      "anderson",
      "ys"
    ],
    "status": "Verified",
    "era": "1600s–1829",
    "title": "Swedish district lay judges (nämndemän)",
    "story": "Ruck Mickel Ersson (1660–1727) was a nämndeman, a lay judge of the district court, at Dalbyn in Ore parish, Dalarna, on Annie's Anderson line. Anders Wåldermarsson (1755–1829) was a nämndeman at Horröd in Brönnestad parish, Skåne, on the Younggren line.",
    "lineage": "Anderson line: Annie → … → Anna Mickelsdotter → Ruck Mickel Ersson. Younggren line: Franz → Axel → Christian → Anders Wåldermarsson.",
    "people": [
      "ruckMickel",
      "annaMickelsdotter",
      "andersW",
      "christian"
    ],
    "sources": [
      {
        "title": "Antavla (lobel.se): Ruck Mickel Ersson, citing Ore household book AI:2",
        "href": "https://www.lobel.se/Antavla/0007/8675.htm"
      },
      {
        "title": "Landsarkivet i Lund letter on the Ljunggren family, Ref. 848/80 (1980) (on the Artifacts tab)"
      }
    ]
  },
  {
    "id": "collaterals",
    "cat": "office",
    "branches": [
      "ys",
      "gendron"
    ],
    "status": "Collateral",
    "era": "1645–1938",
    "title": "Relatives in office: Governor Peder Tønder, Sheriff Oscar Younggren, Councillor Jean-Baptiste Morin",
    "story": "Peder Tønder (1641–1694), brother of Dean Ole Christophersen Tønder, was County Governor (Amtmann) of Nordland and owner of Dønnesgodset, where direct ancestor Augustinus Wivel was estate manager. Oscar Younggren (1863–1938), brother of Franz Younggren, was Sheriff of Kittson and Roseau Counties in Minnesota. Jean-Baptiste Morin (1645–1694), half-brother of Françoise Hébert, sat on the Sovereign Council of New France.",
    "lineage": "Collateral relatives, not direct ancestors: brothers of Dean Ole Tønder and of Franz Younggren, and a half-brother of Françoise Hébert.",
    "people": [
      "oleT",
      "augW",
      "oscar",
      "franz",
      "francoiseHebert",
      "heleneDesportes"
    ],
    "sources": [
      {
        "title": "Hemneslekt and Norwegian Wikipedia: Wivel and Tønder families of Nordland (on the Artifacts tab)"
      },
      {
        "title": "Norwegian Wikipedia and Hemneslekt: the Tønder family and Dean Ole Christophersen Tønder (on the Artifacts tab)"
      },
      {
        "title": "Find a Grave: Axel Younggren memorial and family obituaries (on the Artifacts tab)"
      },
      {
        "title": "Dictionary of Canadian Biography: Hélène Desportes",
        "href": "https://www.biographi.ca/en/bio/desportes_helene_1E.html"
      }
    ]
  },
  {
    "id": "siegeParis",
    "cat": "wars",
    "branches": [
      "gendron"
    ],
    "status": "Verified",
    "era": "1589–1596",
    "title": "The Siege of Paris and the French Wars of Religion",
    "story": "Nicolas Hébert lived near the Louvre during the Siege of Paris (1589–1590) by Henri III and Henri of Navarre, the future Henri IV. He suffered a severe financial collapse and was imprisoned for debt for two years in 1596. His son Louis Hébert grew up in wartime Paris before sailing for Acadia in 1606.",
    "lineage": "Célestin Gendron → Marie-Alphonsine Fournier → … → Guillaume Fournier & Françoise Hébert → Guillaume Hébert → Louis Hébert → Nicolas Hébert",
    "people": [
      "nicolasHebert",
      "louisHebert"
    ],
    "sources": [
      {
        "title": "Dictionary of Canadian Biography: Louis Hébert",
        "href": "https://www.biographi.ca/en/bio/hebert_louis_1E.html"
      }
    ]
  },
  {
    "id": "kalmar",
    "cat": "wars",
    "branches": [
      "ys"
    ],
    "status": "Verified",
    "era": "1610–1613",
    "title": "The Kalmar War and Vardøhus Fortress",
    "story": "Christopher Nielssen Tønder commanded Vardøhus Fortress in Finnmark, Denmark-Norway's Arctic outpost, from about 1610 to 1612. lokalhistoriewiki.no notes that he possibly also commanded a warship in the Kalmar War (1611–1613) against Sweden; that part is not confirmed.",
    "lineage": "Pauline Solem → Amalia Petrine Andersdatter → Petrine Maria Tønder → Karen Abigael Tønder → Peder Tønder Larssen → Christiane Charlotte Tønder (1725) → Peder Augustinussen Tønder → Christiane Charlotte Tønder (1679) → Maren Jørgensdatter Schjelderup → … Dean Ole Christophersen Tønder → Christopher Nielssen Tønder",
    "people": [
      "chrisT"
    ],
    "sources": [
      {
        "title": "lokalhistoriewiki.no: Christoffer Nielssen (1587–1656)",
        "href": "https://lokalhistoriewiki.no/Christoffer_Nielssen_(1587%E2%80%931656)"
      }
    ]
  },
  {
    "id": "richelieu",
    "cat": "wars",
    "branches": [
      "villeneuve"
    ],
    "status": "Verified",
    "era": "1627–1635",
    "title": "Cardinal Richelieu's Swiss Guard and the Siege of La Rochelle",
    "story": "A parish record of 24 June 1635 at Saint-Hilaire in Hiers (Brouage) calls Pierre Miville dit Le Suisse \"a Swiss subject of Monseigneur the Cardinal [Richelieu], residing in Brouage\". This places him among Richelieu's thirty personal Swiss Guards at Brouage, where Richelieu was governor after the 1627–1628 siege of Huguenot La Rochelle. Pierre was the father of Marie Miville.",
    "lineage": "Alida Villeneuve → Joseph Villeneuve → Guillaume → Léon → Basile Amiot-Villeneuve → Joseph Amiot (1722) → Joseph Amiot (1696) → Pierre Amiot dit Villeneuve → Mathieu Amiot, Sieur de Villeneuve → Philippe Amiot & Anne Couvent … Mathieu Amiot & Marie Miville → Pierre Miville dit Le Suisse (not on the tree)",
    "people": [
      "marieMiville",
      "mathieuAmiot"
    ],
    "sources": [
      {
        "title": "Dictionary of Canadian Biography: Pierre Miville, dit Le Suisse",
        "href": "https://www.biographi.ca/en/bio/miville_pierre_1E.html"
      },
      {
        "title": "The French-Canadian Genealogist: Pierre Miville and Charlotte Mongis (1635 Brouage record)",
        "href": "https://www.tfcg.ca/pierremiville-and-charlottemongis"
      }
    ]
  },
  {
    "id": "kirke",
    "cat": "wars",
    "branches": [
      "gendron"
    ],
    "status": "Verified",
    "era": "1629–1632",
    "title": "The 1629 English capture of Québec",
    "story": "When the Kirke brothers forced Champlain to surrender Québec in July 1629, most French settlers were deported. On Champlain's advice, Marie Rollet, her 15-year-old son Guillaume Hébert, her husband Guillaume Hubou and her daughter Guillemette stayed through the three-year English occupation, tending the farm until France regained Québec in 1632.",
    "lineage": "Célestin Gendron → Marie-Alphonsine Fournier → … → Guillaume Fournier & Françoise Hébert → Guillaume Hébert → Louis Hébert & Marie Rollet",
    "people": [
      "marieRollet",
      "guillaumeHebert"
    ],
    "sources": [
      {
        "title": "Dictionary of Canadian Biography: Marie Rolet (Rollet)",
        "href": "https://www.biographi.ca/en/bio/rollet_marie_1E.html"
      }
    ]
  },
  {
    "id": "iroquois",
    "cat": "wars",
    "branches": [
      "villeneuve"
    ],
    "status": "Verified",
    "era": "1640s",
    "title": "The Beaver Wars: Jesuit interpreters Mathieu and Jean Amiot",
    "story": "Mathieu Amiot and his elder brother Jean Amiot served the Jesuits as donnés and Huron and Algonquin interpreters at Trois-Rivières and in Huronia during the Iroquois Wars. In 1647 Jean (\"Antaïok\") outran and captured an Iroquois warrior who had taken part in the killing of Father Isaac Jogues; Jean drowned off Trois-Rivières in May 1648. Jean is a collateral brother.",
    "lineage": "Alida Villeneuve → Joseph Villeneuve → Guillaume → Léon → Basile Amiot-Villeneuve → Joseph Amiot (1722) → Joseph Amiot (1696) → Pierre Amiot dit Villeneuve → Mathieu Amiot, Sieur de Villeneuve → Philippe Amiot & Anne Couvent",
    "people": [
      "mathieuAmiot",
      "philippeAmiot",
      "anneCouvent"
    ],
    "sources": [
      {
        "title": "Dictionary of Canadian Biography: Mathieu Amiot de Villeneuve",
        "href": "https://www.biographi.ca/en/bio/amiot_mathieu_1E.html"
      },
      {
        "title": "Dictionary of Canadian Biography: Jean Amiot",
        "href": "https://www.biographi.ca/en/bio/amiot_jean_1E.html"
      }
    ]
  },
  {
    "id": "greatNorthernN",
    "cat": "wars",
    "branches": [
      "ys"
    ],
    "status": "Verified",
    "era": "1680–1714",
    "title": "Great Northern War: Christiansfjeld Fortress and Norway's fortification maps",
    "story": "Major Jens Olsen Flor was commandant of Christiansfjeld Fortress at Elverum from 1695 until his death in 1710; the fortress anchored the northern flank of the Glomma defensive line against Swedish invasion. Reinhold Ziegler served as a fortification mapping officer (kartkonduktør) in the Norwegian Fortification Service from 1706 to 1714. His father Heinrich had arrived in 1680 as an artillery officer (fyrverker) at Akershus Fortress.",
    "lineage": "Pauline Solem → … → Reinhold Ziegler & Anne Marie Jensdatter Flor → Heinrich Ziegler and Major Jens Olsen Flor",
    "people": [
      "jensFlor",
      "reinhold",
      "anneFlor",
      "heinrichZ"
    ],
    "sources": [
      {
        "title": "Store norske leksikon: Christiansfjeld",
        "href": "https://snl.no/Christiansfjeld"
      },
      {
        "title": "Stange bygdebok I (1946) and Ovenstad, Militærbiografier I (1948) (on the Artifacts tab)"
      },
      {
        "title": "Norwegian Wikipedia: Reinhold Ziegler (1677–1729)",
        "href": "https://no.wikipedia.org/wiki/Reinhold_Ziegler_(1677%E2%80%931729)"
      }
    ]
  },
  {
    "id": "militiaFournier",
    "cat": "wars",
    "branches": [
      "gendron"
    ],
    "status": "Verified",
    "era": "1688–1713",
    "title": "Militia Lieutenant Charles Fournier",
    "story": "Charles Fournier (1677–1739) served as Lieutenant de milice, a militia lieutenant, at Montmagny in New France. His service fell in the era of King William's War (1688–1697) and Queen Anne's War (1702–1713).",
    "lineage": "Célestin Gendron → Marie-Alphonsine Fournier → … → Charles Fournier",
    "people": [
      "charlesF",
      "guillaumeF"
    ],
    "sources": [
      {
        "title": "NosOrigines and WikiTree: the Fournier chain",
        "href": "https://www.wikitree.com/wiki/Fournier-1017"
      }
    ]
  },
  {
    "id": "stahle",
    "cat": "wars",
    "branches": [
      "anderson"
    ],
    "status": "Verified",
    "era": "1741–1762",
    "title": "Ore soldier Erik Andersson Ståhle and Dalregementet",
    "story": "Erik Andersson Ståhle is recorded as a soldier (Soldat) at Dalbyn No. 14 in Ore. Ore supplied soldiers to the Orsa Company of the Royal Dalarna Regiment (Dalregementet), which fought in the Russo-Swedish War (1741–1743) and the Pomeranian War (1757–1762), Sweden's part of the Seven Years' War. Muster rolls in the Swedish Military Archives would be needed to confirm which campaigns he personally joined.",
    "lineage": "Annie → Grot Erik Andersson → … → Erik Ersson (1758) → Erik Andersson Ståhle",
    "people": [
      "stahle",
      "erikErsson1758",
      "britaAndersdotter1722"
    ],
    "sources": [
      {
        "title": "Antavla (lobel.se): Erik Andersson Ståhle, citing Ore C:1, AI:4, FI:1",
        "href": "https://www.lobel.se/Antavla/0005/6412.htm"
      },
      {
        "title": "Swedish Wikipedia: Dalregementet",
        "href": "https://sv.wikipedia.org/wiki/Dalregementet"
      },
      {
        "title": "Karoliner: Dalregementet",
        "href": "https://tacitus.nu/karoliner/sverige/dalregementet.htm"
      }
    ]
  },
  {
    "id": "fleet1759",
    "cat": "wars",
    "branches": [
      "villeneuve",
      "gendron"
    ],
    "status": "Verified",
    "era": "1759",
    "title": "The British invasion fleet off L'Île-aux-Coudres, 1759",
    "story": "In May–June 1759 Admiral Saunders's British fleet anchored off L'Île-aux-Coudres and Wolfe landed troops there before advancing on Québec. Living on the island then were Michel-David Tremblay (age 11) with his widowed mother Marie-Jeanne Dinelle, and Basile Amiot-Villeneuve (age 4) with his widowed mother Marie-Anne Gagné. Across the river on the Côte-du-Sud, raided by British rangers that September, lived newlyweds Louis Fournier and Madeleine Jean and Jacques Gendreau and Marie-Anne Gagné.",
    "lineage": "Tremblay line: Marie Tremblay → … → Michel-David Tremblay. Villeneuve line: … → Basile Amiot-Villeneuve. Gendron / Fournier line: … → Louis Fournier and Jacques Gendreau (1727).",
    "people": [
      "michelDavidTremblay",
      "marieJeanneDinelle",
      "basileAmiot",
      "marieAnneGagneV",
      "louisF1740",
      "madeleineJean",
      "jacquesG1727",
      "marianneGagne"
    ],
    "sources": [
      {
        "title": "NosOrigines: the Villeneuve (Amiot dit Villeneuve) chain",
        "href": "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1477873"
      },
      {
        "title": "NosOrigines: the Tremblay chain from Marie (1878) to Pierre Tremblay",
        "href": "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1477874"
      },
      {
        "title": "NosOrigines and WikiTree: the Fournier chain",
        "href": "https://www.wikitree.com/wiki/Fournier-1017"
      }
    ]
  },
  {
    "id": "gunboat",
    "cat": "wars",
    "branches": [
      "ys"
    ],
    "status": "Verified",
    "era": "1807–1814",
    "title": "Sergeant Johan Henric Ziegler in the Gunboat War era",
    "story": "Johan Henric Fredriksen Ziegler, born at Lesja in 1786, is recorded as corporal and sergeant in Lesja parish registers, including his son Torsten's 1809 baptism. His service falls in the years of the Gunboat War (1807–1814) and the Dano-Swedish wars of 1808–1809 and 1814.",
    "lineage": "Pauline Solem → Just Torstensen Solem → Torsten Johansen Ziegler → Sergeant Johan Henric Fredriksen Ziegler",
    "people": [
      "johanH",
      "torsten",
      "fredrikZ"
    ],
    "sources": [
      {
        "title": "Digitalarkivet: Lesja baptism of Torsten Johansen Ziegler, son of Sergeant Johan Henric Ziegler",
        "href": "https://www.digitalarkivet.no/en/view/255/pd00000009253963"
      }
    ]
  },
  {
    "id": "scandalFeast",
    "cat": "tidbits",
    "branches": [
      "ys"
    ],
    "status": "Verified",
    "era": "1621–1660",
    "title": "The 1621 Austrått \"scandal feast\" that linked two Norwegian ancestors",
    "story": "In 1621 Christopher Nielssen Tønder held a lavish baptismal feast at Austrått Manor, led by Trondheim's poet-bishop Anders Arrebo. Arrebo's behaviour there helped bring about his trial and deposition in 1622, and the king appointed Peder Schjelderup, another direct ancestor, to replace him. A generation later Tønder's son, Dean Ole, married Bishop Schjelderup's granddaughter Maren.",
    "lineage": "Pauline Solem → Amalia Petrine Andersdatter → Petrine Maria Tønder → Karen Abigael Tønder → Peder Tønder Larssen → Christiane Charlotte Tønder (1725) → Peder Augustinussen Tønder → Christiane Charlotte Tønder (1679) → Maren Jørgensdatter Schjelderup → … Dean Ole Christophersen Tønder & Maren Jørgensdatter Schjelderup",
    "people": [
      "chrisT",
      "bpPeder",
      "oleT",
      "marenS"
    ],
    "sources": [
      {
        "title": "lokalhistoriewiki.no: Christoffer Nielssen (1587–1656)",
        "href": "https://lokalhistoriewiki.no/Christoffer_Nielssen_(1587%E2%80%931656)"
      },
      {
        "title": "Norsk biografisk leksikon: Peder Schjelderup",
        "href": "https://nbl.snl.no/Peder_Schjelderup"
      }
    ]
  },
  {
    "id": "champlain",
    "cat": "tidbits",
    "branches": [
      "gendron"
    ],
    "status": "Verified",
    "era": "1606–1665",
    "title": "Champlain's circle, the Plains of Abraham and Canada's first priest and nun",
    "story": "Louis Hébert sailed to Acadia in 1606 with Champlain, cured Actodin, son of Mi'kmaq chief Membertou, in 1611, and sent Canadian plants to Paris botanist Jean Robin. Hélène Desportes, the first European child born alive in New France, was godchild of Champlain's wife Hélène Boullé, and her uncle by marriage was Abraham Martin, whose pasture became the Plains of Abraham. Her children by her second marriage, half-siblings of Françoise Hébert, included Germain Morin, the first Canadian-born priest, and Marie Morin, the first Canadian-born nun.",
    "lineage": "Célestin Gendron → Marie-Alphonsine Fournier → … → Guillaume Fournier & Françoise Hébert → Guillaume Hébert → Louis Hébert → Guillaume Hébert & Hélène Desportes",
    "people": [
      "louisHebert",
      "heleneDesportes",
      "guillaumeHebert",
      "francoiseHebert"
    ],
    "sources": [
      {
        "title": "Dictionary of Canadian Biography: Louis Hébert",
        "href": "https://www.biographi.ca/en/bio/hebert_louis_1E.html"
      },
      {
        "title": "Dictionary of Canadian Biography: Hélène Desportes",
        "href": "https://www.biographi.ca/en/bio/desportes_helene_1E.html"
      }
    ]
  },
  {
    "id": "baptism1636",
    "cat": "tidbits",
    "branches": [
      "gendron",
      "villeneuve"
    ],
    "status": "Verified",
    "era": "1636",
    "title": "When the Gendron and Villeneuve ancestors met in Québec, 1636",
    "story": "Nearly 300 years before Célestin Gendron married Anita Villeneuve, their pioneer ancestors crossed paths in Québec. When Philippe Amiot and Anne Couvent baptised their son Charles in 1636, Marie Rollet, widow of Louis Hébert, stood at the ceremony alongside Governor Montmagny.",
    "lineage": "Gendron / Fournier line: Marie Rollet. Villeneuve line: Philippe Amiot & Anne Couvent.",
    "people": [
      "marieRollet",
      "philippeAmiot",
      "anneCouvent"
    ],
    "sources": [
      {
        "title": "Dictionary of Canadian Biography: Marie Rolet (Rollet)",
        "href": "https://www.biographi.ca/en/bio/rollet_marie_1E.html"
      },
      {
        "title": "Fichier Origine #310126: Philippe Amiot and Anne Couvent",
        "href": "https://www.fichierorigine.com/"
      },
      {
        "title": "NosOrigines: the Villeneuve (Amiot dit Villeneuve) chain",
        "href": "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1477873"
      }
    ]
  },
  {
    "id": "swissCanton",
    "cat": "tidbits",
    "branches": [
      "villeneuve"
    ],
    "status": "Verified",
    "era": "1665",
    "title": "The first \"Swiss Canton\" in North America",
    "story": "On 16 July 1665 Lieutenant-General de Tracy granted Pierre Miville dit Le Suisse and his compatriots land at Grande-Anse (La Pocatière), officially named \"the Canton of the Fribourg Swiss\". The settlement project failed, but Pierre's descendants became the large Miville-Deschênes family. Pierre was the father of Marie Miville.",
    "lineage": "… → Mathieu Amiot & Marie Miville → Pierre Miville dit Le Suisse (not on the tree)",
    "people": [
      "marieMiville",
      "mathieuAmiot"
    ],
    "sources": [
      {
        "title": "Dictionary of Canadian Biography: Pierre Miville, dit Le Suisse",
        "href": "https://www.biographi.ca/en/bio/miville_pierre_1E.html"
      }
    ]
  },
  {
    "id": "portrait",
    "cat": "tidbits",
    "branches": [
      "ys"
    ],
    "status": "Verified",
    "era": "1700s",
    "title": "A surviving 18th-century portrait of Reinhold Ziegler",
    "story": "An 18th-century oil portrait of Reinhold Heinrichsen Ziegler, painted by Peter Petersen Batta and archived by the Norwegian Directorate for Cultural Heritage (Riksantikvaren), still survives. A 1950 memorial stone at Lesjaverk Church honours his role at Lesja Ironworks.",
    "lineage": "Pauline Solem → … → Reinhold Heinrichsen Ziegler",
    "people": [
      "reinhold",
      "johanHR"
    ],
    "sources": [
      {
        "title": "Norwegian Wikipedia: Reinhold Ziegler (1677–1729)",
        "href": "https://no.wikipedia.org/wiki/Reinhold_Ziegler_(1677%E2%80%931729)"
      }
    ]
  },
  {
    "id": "denisV",
    "cat": "tidbits",
    "branches": [
      "villeneuve"
    ],
    "status": "Collateral",
    "era": "1600s–today",
    "title": "Director Denis Villeneuve shares the Villeneuve ancestor; the F1 racers do not",
    "story": "Film director Denis Villeneuve (Dune, Arrival, Blade Runner 2049) descends in the direct male line from Mathieu Amiot dit Villeneuve, the same pioneer as this line. Gilles and Jacques Villeneuve descend from a different pioneer, Mathurin Villeneuve, baptised on Île de Ré in 1645. The Denis connection rests on a compiled secondary genealogy.",
    "lineage": "Alida Villeneuve → Joseph Villeneuve → Guillaume → Léon → Basile Amiot-Villeneuve → Joseph Amiot (1722) → Joseph Amiot (1696) → Pierre Amiot dit Villeneuve → Mathieu Amiot, Sieur de Villeneuve → Philippe Amiot & Anne Couvent",
    "people": [
      "mathieuAmiot",
      "alidaV"
    ],
    "sources": [
      {
        "title": "Perche-Québec: genealogy of Denis Villeneuve (compiled, secondary)"
      },
      {
        "title": "Fichier Origine #244089: Mathurin Villeneuve (ancestor of Gilles and Jacques Villeneuve)",
        "href": "https://www.fichierorigine.com/"
      },
      {
        "title": "Dictionary of Canadian Biography: Mathieu Amiot de Villeneuve",
        "href": "https://www.biographi.ca/en/bio/amiot_mathieu_1E.html"
      }
    ]
  },
  {
    "id": "tremblayThrice",
    "cat": "tidbits",
    "branches": [
      "villeneuve"
    ],
    "status": "Verified",
    "era": "1600s",
    "title": "Pierre Tremblay, ancestor three times over",
    "story": "Pierre Tremblay of Randonnai in the Perche is the immigrant ancestor of nearly all Tremblays in Québec, the province's most common surname. This tree descends from him at least three separate times: through Marie Tremblay, through Félicité Côté and through Marie-Anne Gagné.",
    "lineage": "Marie Tremblay → Georges → Joseph → Louis-David → Michel-David → Guillaume → Louis → Pierre Tremblay & Ozanne Achon",
    "people": [
      "pierreTremblay1626",
      "ozanneAchon",
      "marieTremblay",
      "feliciteCote",
      "marieAnneGagneV"
    ],
    "sources": [
      {
        "title": "NosOrigines: the Tremblay chain from Marie (1878) to Pierre Tremblay",
        "href": "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1477874"
      }
    ]
  }
];
