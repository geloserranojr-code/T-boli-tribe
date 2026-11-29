export interface PlateAsset {
  id: string;
  plateNumber: string;
  title: string;
  location: string;
  eraOrContext: string;
  src: string;
  aspect: '16/9' | '4/3';
  objectPosition?: string;
  caption: string;
  curatorialNote: string;
  attribution: string;
}

export interface HistoryEra {
  id: string;
  period: string;
  label: string;
  title: string;
  summary: string;
  details: string[];
  keyMilestone: string;
}

export interface SocialClass {
  id: string;
  rank: string;
  title: string;
  subtitle: string;
  description: string;
  markers: string;
}

export interface GovernancePillar {
  id: string;
  index: string;
  title: string;
  mechanism: string;
  description: string;
}

export interface EconomicPillar {
  id: string;
  index: string;
  title: string;
  sector: string;
  description: string;
  keyOutputs: string;
}

export interface CultureTab {
  id: string;
  label: string;
  title: string;
  lead: string;
  paragraphs: string[];
  elements: { name: string; detail: string }[];
  plateId: string;
}

export interface DeityEntry {
  id: string;
  name: string;
  domain: string;
  realm: string;
  role: string;
  narrative: string;
  ritualAssociation: string;
}

export interface CurrentIssue {
  id: string;
  index: string;
  category: string;
  title: string;
  severityLabel: string;
  description: string;
  communityResponse: string;
}

export interface GlossaryItem {
  term: string;
  category: string;
  meaning: string;
}

export const PLATES: PlateAsset[] = [
  {
    id: 'lake-sebu',
    plateNumber: 'PLATE I',
    title: 'Boating Across Lotus-Covered Lake Sebu',
    location: 'Lake Sebu, South Cotabato',
    eraOrContext: 'Ancestral Heartland · Tiruray Highlands',
    src: '/src/assets/images/real_lake_sebu_boating.jpg',
    aspect: '16/9',
    caption: 'Fig. 1 — Paddling a traditional wooden owong dugout canoe through water lilies on Lake Sebu, surrounded by fish pens and highland ridges.',
    curatorialNote:
      'Situated roughly 1,000 meters above sea level, Lake Sebu—together with neighboring Lakes Seloton and Lahit—forms the ecological, spiritual, and economic anchor of the T’boli ancestral domain.',
    attribution: 'Photo: I Travel Philippines · CC BY 2.0 (Wikimedia Commons)',
  },
  {
    id: 'tnalak-weaver',
    plateNumber: 'PLATE II',
    title: 'T’boli Dreamweaver at the Backstrap Loom',
    location: 'Lake Sebu / Cultural Exhibition',
    eraOrContext: 'Sacred Textile Craft · T’nalak',
    src: '/src/assets/images/real_tnalak_weaving.jpg',
    aspect: '4/3',
    objectPosition: 'object-top',
    caption: 'Fig. 2 — A T’boli weaver working dark abaca warp threads on a backstrap loom beside finished T’nalak cloths and a tribute portrait of National Living Treasure Lang Dulay.',
    curatorialNote:
      'T’nalak is woven from hand-stripped abaca fibers tied before dyeing (ikat). Motifs are said to be gifted in dreams by Fu Dalu, spirit guardian of the abaca plant.',
    attribution: 'Photo: Rico H. Borja / Philippine News Agency · Public Domain (Wikimedia Commons)',
  },
  {
    id: 'brass-craft',
    plateNumber: 'PLATE III',
    title: 'Lost-Wax Cast Brass Hilot Belt (Temwel)',
    location: 'Lake Sebu, South Cotabato',
    eraOrContext: 'Heirloom Metallurgy · Tamuk & Regalia',
    src: '/src/assets/images/real_tboli_brass_casting.jpg',
    aspect: '4/3',
    caption: 'Fig. 3 — Ornate T’boli hilot brass girdle belt with suspended bells forged using traditional beeswax lost-wax casting (temwel) in the tradition of master smith Bundos Bansil Fara.',
    curatorialNote:
      'Using beeswax molds and clay crucibles (temwel), T’boli metalsmiths produce resonant belts, anklets, and k’lagan swords that historically measured household wealth and served as bridewealth.',
    attribution: 'Photo: Judgefloro · CC BY-SA 4.0 (Wikimedia Commons)',
  },
  {
    id: 'traditional-dancers',
    plateNumber: 'PLATE IV',
    title: 'Traditional T’boli Highland Regalia & Dance Posture',
    location: 'Lake Sebu, South Cotabato',
    eraOrContext: 'Living Performance · Kegal & Hikong Alu',
    src: '/src/assets/images/real_tboli_costume.jpg',
    aspect: '4/3',
    objectPosition: 'object-top',
    caption: 'Fig. 4 — T’boli woman in embroidered kegal blouse, beaded headdress, brass hilot belt, and woven skirt performing near Hikong Alu waterfall in Lake Sebu.',
    curatorialNote:
      'Traditional T’boli dance postures mirror highland birds and planting rhythms, accompanied by the shimmering chime of brass belt bells and beaded ornaments.',
    attribution: 'Photo: Omerophoto · CC BY-SA 4.0 (Wikimedia Commons)',
  },
  {
    id: 'cowhed-crafts',
    plateNumber: 'PLATE V',
    title: 'Embroidered Kegal Blouses & COWHED Crafts',
    location: 'Lake Sebu Women’s Cooperative',
    eraOrContext: 'Artisanal Guilds · Kegal & Beadwork',
    src: '/src/assets/images/real_tboli_crafts_blouses.jpg',
    aspect: '4/3',
    caption: 'Fig. 5 — Hand-embroidered kegal T’boli blouses, brass bells, and woven textiles exhibited by the Cooperative of Women in Health and Development (COWHED) of Lake Sebu.',
    curatorialNote:
      'Women-led cooperatives in Lake Sebu sustain fair-trade livelihoods for master embroiderers and weavers while protecting authentic geometric motifs from commercial imitation.',
    attribution: 'Photo: Judgefloro · CC BY-SA 4.0 (Wikimedia Commons)',
  },
  {
    id: 'highland-farming',
    plateNumber: 'PLATE VI',
    title: 'Lake Sebu Aquaculture & Misty Highland Ridges',
    location: 'Lake Sebu South View, South Cotabato',
    eraOrContext: 'Highland Ecology · Ancestral Domain',
    src: '/src/assets/images/real_lake_sebu_highlands.jpg',
    aspect: '16/9',
    caption: 'Fig. 6 — View across Lake Sebu’s bamboo aquaculture fish pens toward mist-covered mountain slopes and lakeside communities in South Cotabato.',
    curatorialNote:
      'These upland watersheds sustain both hillside abaca groves and lake fisheries, though balancing commercial fish cages with ecological health remains an urgent community challenge.',
    attribution: 'Photo: Patrickroque01 · CC BY-SA 4.0 (Wikimedia Commons)',
  },
];

export const OVERVIEW_METRICS = [
  { label: 'Ancestral Heartland', value: 'Lake Sebu & T’boli', note: 'South Cotabato, Mindanao' },
  { label: 'Estimated Population', value: '160,000+', note: '2020 Census & NCIP Data' },
  { label: 'Linguistic Lineage', value: 'South Mindanao', note: 'T’boli (Tboli) Austronesian' },
  { label: 'National Living Treasure', value: 'Lang Dulay (1998)', note: 'GAMABA · T’nalak Master' },
];

export const HISTORY_ERAS: HistoryEra[] = [
  {
    id: 'origins',
    period: 'Pre-1500s',
    label: '01 · Mythic & Highland Origins',
    title: 'The Highland Lumad & Great Deluge Narratives',
    summary:
      'Ethnohistorical accounts and oral traditions place the T’boli among the non-Islamized indigenous Lumad peoples of southern Mindanao, closely related linguistically to the Blaan and Teduray.',
    details: [
      'Oral cosmologies trace human lineage to La Bebe and Tamfeles, survivors of a great flood forewarned by the deity D’wata, who later dispersed across the fertile valleys and mountains of southern Cotabato.',
      'Unlike coastal populations that embraced Islam from the 14th century onward, the T’boli maintained upland autonomy across the Allah Valley, Maitum, Kiamba, and the Tiruray mountain highlands.',
      'Their name derives from "Tau Bilil" or "Tau Boli" (people living in the hills or on the other side of the mountain), reflecting an identity anchored in highland ecology and mobility.',
    ],
    keyMilestone: 'Pre-colonial establishment of autonomous upland hamlets (klung) around Lake Sebu and the Allah Valley.',
  },
  {
    id: 'colonial',
    period: '1565–1945',
    label: '02 · Colonial Insulation',
    title: 'Enduring Autonomy Beyond Spanish & American Reach',
    summary:
      'Protected by rugged mountain terrain and dense rainforests, the T’boli remained largely outside direct Spanish colonial administration throughout the 16th to 19th centuries.',
    details: [
      'While Spanish garrisons and Christian missions operated along coastal Zamboanga and northern Mindanao, interior highland communities preserved indigenous law (ukom), brass metallurgy, and animist ritual.',
      'During the American colonial period (1898–1946), southern Cotabato was opened to early agricultural surveys and ranching concessions, introducing outside trade while still leaving Lake Sebu relatively isolated.',
      'Reciprocal trade with neighboring Maguindanaon and Blaan peoples exchanged upland forest products, wax, and woven cloth for salt, iron blades, and heirloom Chinese ceramics and gongs.',
    ],
    keyMilestone: 'Preservation of unadulterated T’nalak dyeing, lost-wax brass casting, and customary datu arbitration.',
  },
  {
    id: 'resettlement',
    period: '1948–1982',
    label: '03 · Frontier Resettlement & Displacement',
    title: 'Post-War Migration and Retreat to the Three Lakes',
    summary:
      'Mid-20th-century state-sponsored homestead programs transformed the demographic landscape of South Cotabato, pushing many T’boli families from fertile valley floors into steeper upland interiors.',
    details: [
      'Large waves of Christian settler-migrants from the Visayas and Luzon arrived under the National Land Settlement Administration (NLSA) and EDCor programs in Koronadal and Allah Valley.',
      'Conflicting concepts of land ownership—titled individual deeds versus ancestral communal stewardship—resulted in widespread dispossession of lowland T’boli swidden farms.',
      'Seeking refuge and institutional recognition, highland leaders petitioned for dedicated local governance, leading to the creation of the Municipality of T’boli (1974) and the Municipality of Lake Sebu (1982).',
    ],
    keyMilestone: '1974 creation of T’boli Municipality & 1982 chartering of Lake Sebu as an Indigenous cultural center.',
  },
  {
    id: 'modern',
    period: '1997–Present',
    label: '04 · Ancestral Domain & Cultural Renaissance',
    title: 'IPRA Recognition, Living Treasures & Modern Resilience',
    summary:
      'The passage of the Indigenous Peoples’ Rights Act (IPRA, RA 8371) in 1997 gave T’boli communities legal frameworks to claim ancestral domains while cultural masters gained national acclaim.',
    details: [
      'In 1998, master dreamweaver Lang Dulay was conferred the Gawad sa Manlilikha ng Bayan (National Living Treasure Award), placing T’nalak weaving at the center of Philippine cultural heritage.',
      'Establishment of community-led Schools of Living Traditions (SLT), notably championed by cultural bearer Maria "Oyog" Todi, anchored language, music, and textile instruction for younger generations.',
      'Today, T’boli leaders balance Certificate of Ancestral Domain Title (CADT) stewardship and community eco-tourism against ongoing extractive and ecological pressures.',
    ],
    keyMilestone: '1997 IPRA enactment & 1998 National Living Treasure recognition of Lang Dulay.',
  },
];

export const SOCIAL_CLASSES: SocialClass[] = [
  {
    id: 'datu-kafilu',
    rank: 'Tier I · Aristocracy & Elders',
    title: 'Datu & Kafilu (Governing Lineage)',
    subtitle: 'Stewards of Wealth, Eloquence & Customary Law',
    description:
      'At the apex of traditional T’boli society sit the Datu (chieftains) and Kafilu (respected elite elders), alongside influential noblewomen (Boi). Status is not enforced by standing armies but earned through oratorical skill, generosity during feasts, and guardianship of heirloom wealth.',
    markers: 'Custodians of agong ensembles, kimo heirlooms, horses, and fine T’nalak; primary arbiters of inter-clan treaties.',
  },
  {
    id: 'tboli-tao',
    rank: 'Tier II · Free Commons',
    title: 'T’boli Tao (Freemen & Artisans)',
    subtitle: 'Cultivators, Dreamweavers, Metalsmiths & Hunters',
    description:
      'Comprising the majority of the population, T’boli Tao live in dispersed kin-based hamlets (klung) with full rights to clear ancestral swidden plots, fish communal waters, and participate in reciprocal marriage alliances. Skilled dreamweavers and temwel brass casters command exceptional social prestige within this class.',
    markers: 'Economic independence through upland farming, abaca weaving, and craftsmanship; mobility to rise in standing via merit and wealth.',
  },
  {
    id: 'ofu-dependents',
    rank: 'Tier III · Historical Bonded Class',
    title: 'Ofu (Bonded Dependents)',
    subtitle: 'Debt-Restitution & Historical Servitude (No Longer Practiced)',
    description:
      'Historically, individuals who could not settle severe blood-debt fines (tamuk), unpaid bridewealth obligations (sunggod), or capture in inter-village raids entered the Ofu class under a Datu’s household. Crucially, T’boli bondage was permeable rather than permanently hereditary.',
    markers: 'Protected as household members; freedom could be redeemed through labor, clan ransom, or marriage restitution.',
  },
];

export const GOVERNANCE_PILLARS: GovernancePillar[] = [
  {
    id: 'hamlet-autonomy',
    index: '01',
    title: 'Decentralized Kinship Hamlets (Klung)',
    mechanism: 'Kin-based territorial autonomy',
    description:
      'Historically, the T’boli possessed no single centralized sultanate or monarch. Political life operated across scattered hillside clusters of extended kin groups linked by marriage alliances and shared rivers.',
  },
  {
    id: 'moral-authority',
    index: '02',
    title: 'Authority by Persuasion & Hospitality',
    mechanism: 'Consensus over coercion',
    description:
      'A Datu’s legitimacy depended on impartiality, mastery of oral proverbs (kesambel), and readiness to host guests or contribute tamuk (brassware and gongs) to help kin settle disputes or marriage payments.',
  },
  {
    id: 'kefeduwan',
    index: '03',
    title: 'Customary Arbitration (Ukom & Tamuk)',
    mechanism: 'Restorative justice through restitution',
    description:
      'Disputes over land boundaries, adultery, or physical injury were settled in open community assemblies. Rather than imprisonment, justice centered on calibrated material restitution (tamuk) to restore harmony between clans.',
  },
  {
    id: 'modern-ipra',
    index: '04',
    title: 'Dual Governance & IPMR Representation',
    mechanism: 'RA 8371 (IPRA) & Municipal Councils',
    description:
      'Contemporary T’boli communities navigate both Philippine local government structures and Tribal Councils of Elders, electing Indigenous Peoples Mandatory Representatives (IPMR) to municipal boards in Lake Sebu and T’boli.',
  },
];

export const ECONOMIC_PILLARS: EconomicPillar[] = [
  {
    id: 'swidden-farming',
    index: '01',
    title: 'Rotational Swidden & Lake Fisheries',
    sector: 'Subsistence & Agroforestry',
    description:
      'Traditional upland agriculture (tniba) rotates fields of upland rice, corn, sweet potato (ubi), taro, and banana to let mountain soil regenerate. Around Lake Sebu, communities harvest native mudfish, catfish, and farmed tilapia.',
    keyOutputs: 'Upland heirloom rice, root crops, freshwater fish, highland coffee, and cacao.',
  },
  {
    id: 'tnalak-economy',
    index: '02',
    title: 'Abaca Cultivation & T’nalak Weaving',
    sector: 'Cultural & Cooperative Enterprise',
    description:
      'Stripping wild and cultivated abaca (Musa textilis) fibers powers the sacred T’nalak textile economy. A single ceremonial cloth takes months of knotting, natural dyeing, and backstrap weaving, serving both ritual exchange and fair-trade artisanal income.',
    keyOutputs: 'Handwoven T’nalak cloth, women’s weaving cooperatives, and heritage-certified textiles.',
  },
  {
    id: 'metallurgy-beadwork',
    index: '03',
    title: 'Lost-Wax Brass Casting & Beadwork',
    sector: 'Specialized Craft Guilds',
    description:
      'Master smiths sculpt beeswax around clay cores to cast intricate brass bells (t’nonggong/t’sing), hilot girdles, anklets, and betel boxes, while women craft multi-tiered glass-bead necklaces and horsehair ornaments.',
    keyOutputs: 'Hilot belts, singkil anklets, hegelung lutes, and ceremonial k’lagan blades.',
  },
  {
    id: 'ecotourism',
    index: '04',
    title: 'Community-Led Cultural Eco-Tourism',
    sector: 'Contemporary Service Economy',
    description:
      'Lake Sebu’s seven waterfalls, lotus-covered lakes, and living cultural centers attract domestic and international visitors, generating guide fees, homestay income, and performance stipends when governed responsibly by local clans.',
    keyOutputs: 'Guided lake tours, heritage homestays, School of Living Traditions visits.',
  },
];

export const CULTURE_TABS: CultureTab[] = [
  {
    id: 'tnalak',
    label: 'T’nalak & Dreamweaving',
    title: 'Sacred Abaca Textiles Born in Dreams',
    lead: 'More than fabric, T’nalak is a spiritual covenant linking weaver, ancestral forest, and the spirit guardian Fu Dalu.',
    paragraphs: [
      'Master weavers—traditionally women known as dreamweavers—receive geometric patterns in dreams bestowed by Fu Dalu. Once awakened, the weaver translates the vision from memory by tying thousands of abaca warp fibers with strips of dried buri palm before immersion in black k’nalum (ebony leaf) and crimson loko (Morinda root) dyes.',
      'Strict taboos govern the craft: weavers observe periods of abstinence while working complex pieces, the cloth must never be stepped over, and cutting finished T’nalak without ritual respect is believed to invite illness. Historically, T’nalak wrapped newborns, sealed marriage alliances, and covered the deceased.',
    ],
    elements: [
      { name: 'K’nalum & Loko', detail: 'Botanical black and deep red-brown dyes boiled over days from forest leaves and roots.' },
      { name: 'K’bango & Bangk’ala', detail: 'Classic sacred motifs inspired by python skin, frogs, shields, and human figures.' },
      { name: 'Smooth Burnishing', detail: 'Finished cloth is rubbed with cowrie shells (smoothening) until it gleams like silk.' },
    ],
    plateId: 'tnalak-weaver',
  },
  {
    id: 'music-dance',
    label: 'Music & Ceremonial Dance',
    title: 'Rhythms of Bamboo, Brass & Mountain Birds',
    lead: 'T’boli music translates wind, river currents, and bird calls into intricate pentatonic melodies and percussive ensembles.',
    paragraphs: [
      'A quintessential solo instrument is the hegelung, a slender carved wooden two-stringed lute played with expressive rhythmic strumming while dancing or chanting. Other traditional instruments include the sludoy (bamboo tube zither), kumbing (bamboo jaw harp), and s’loli (ring-stop bamboo flute).',
      'During weddings and harvest feasts, suspended agong (large bossed gongs) and klintang sets establish pulsing polyrhythms for ceremonial dances like Madal Tahaw—imitating the fluttering grace of the tahaw bird—and Kadal Herayon, performed by women in shimmering brass regalia.',
    ],
    elements: [
      { name: 'Hegelung', detail: 'Carved two-stringed lute used in courtship, storytelling, and solo improvisation.' },
      { name: 'Tudbulul Epic', detail: 'Monumental chanted oral epic recounting the adventures of the culture hero Tudbulul.' },
      { name: 'Madal Dances', detail: 'Mimetic dances celebrating planting cycles, highland birds, and warrior agility.' },
    ],
    plateId: 'traditional-dancers',
  },
  {
    id: 'adornment',
    label: 'Attire & Adornment',
    title: 'Embroidered Kegal, Brass Belts & Facial Art',
    lead: 'Personal adornment among the T’boli transforms the body into a walking archive of lineage, acoustic beauty, and spiritual protection.',
    paragraphs: [
      'Traditional dress features the kegal T’boli, a dark long-sleeved blouse or jacket densely cross-stitched with red, white, and yellow geometric motifs, paired with a tubular fan de or T’nalak skirt. Women stack multiple strands of glass-bead necklaces (hekel), dangling ear ornaments (k’wat), and heavy brass hilot girdles lined with dozens of tiny bells whose chimes announce every step.',
      'Historically, both men and women practiced tamblang (teeth filing and blackening with charred tree sap) and subtle geometric tattooing (bakat) on forearms and calves—symbols of adulthood, courage, and identity.',
    ],
    elements: [
      { name: 'Suwat Headdress', detail: 'Bamboo or brass hair combs crowned with dyed horsehair, beads, and mirrors.' },
      { name: 'Hilot & Singkil', detail: 'Cast brass waist belts and hollow anklets filled with pebbles for rhythmic resonance.' },
      { name: 'T’boli Beadwork', detail: 'Intricate glass-seed collars (l’myot and hekel) framing the neck and shoulders.' },
    ],
    plateId: 'cowhed-crafts',
  },
  {
    id: 'architecture',
    label: 'Longhouses & Mo-ninum Rites',
    title: 'The Gunu Bong and Grand Reciprocal Weddings',
    lead: 'Social solidarity reaches its pinnacle inside the Gunu Bong longhouse during multi-year ceremonial exchanges.',
    paragraphs: [
      'The Gunu Bong ("big house") is an elevated rectangular bamboo-and-timber structure up to 15 meters long, raised on sturdy hardwood stilts. Inside, a sunken central hearth (kohu) hosts communal cooking and storytelling while raised side platforms accommodate visiting kin and heirloom displays.',
      'The grandest T’boli institution is Mo-ninum, an elaborate series of up to six alternating reciprocal wedding feasts hosted over years by the bride’s and groom’s families. Each gathering involves exchanges of horses, brassware, T’nalak, and gongs, cementing lifelong political and economic bonds between two clans.',
    ],
    elements: [
      { name: 'Gunu Bong', detail: 'Steeply pitched cogon-thatched longhouse designed for cool ventilation and clan gatherings.' },
      { name: 'Mo-ninum Cycle', detail: 'Reciprocal multi-day marriage feasts uniting entire hillside communities.' },
      { name: 'Tamuk Exchanges', detail: 'Formal presentation of bridewealth heirlooms validating kinship alliances.' },
    ],
    plateId: 'brass-craft',
  },
];

export const DEITIES: DeityEntry[] = [
  {
    id: 'kadaw-bulon',
    name: 'Kadaw La Sambad & Bulon La Mogoaw',
    domain: 'Supreme Creator Couple · Sun & Moon',
    realm: 'Seventh Heaven (Highest Celestial Layer)',
    role: 'Sovereign Creators & Moral Architects',
    narrative:
      'Presiding over the highest celestial realm, Kadaw La Sambad (associated with the sun) and his consort Bulon La Mogoaw (associated with the moon) form the supreme divine pair in T’boli cosmology. Together they govern cosmic equilibrium, rainfall, harvests, and the moral order of humanity.',
    ritualAssociation: 'Invoked during major community blessings, crisis mediations, and sacred Mo-ninum marriage ceremonies.',
  },
  {
    id: 'dwata',
    name: 'D’wata',
    domain: 'Human Creation & Benevolent Intervention',
    realm: 'Celestial Mediator to Earth',
    role: 'Sculptor of Humanity & Flood Protector',
    narrative:
      'In T’boli creation accounts, D’wata shaped the first human ancestors—La Bebe and Tamfeles—from clay and breathed life into them. When S’fedat and Bong Libun later unleashed waters or trials upon the earth, D’wata warned faithful ancestors to build a great bamboo raft, ensuring the survival of the T’boli lineage.',
    ritualAssociation: 'Honored in prayers of gratitude for life, childbirth, and sanctuary during natural calamities.',
  },
  {
    id: 'bong-libun-sfedat',
    name: 'Bong Libun & S’fedat',
    domain: 'Earth Formation, Fertility & Sacrifice',
    realm: 'Primordial Earth & Mountains',
    role: 'Progenitors of the Physical Landscape',
    narrative:
      'Central figures in the T’boli cosmogonic myth, the divine siblings Bong Libun and S’fedat walked a barren world before soil existed. Through S’fedat’s selfless sacrifice—whose body transformed into fertile earth, trees, and highland ridges—life and agriculture became possible for mortals.',
    ritualAssociation: 'Remembered in swidden clearing prayers (desu) asking permission from the earth before planting.',
  },
  {
    id: 'fu-dalu',
    name: 'Fu Dalu',
    domain: 'Sacred Abaca & Dreamweaving',
    realm: 'Abaca Groves & Weaving Looms',
    role: 'Spirit Guardian of T’nalak',
    narrative:
      'Fu Dalu is the revered spirit owner of the abaca plant and patron of T’nalak weaving. She communicates intricate tie-dye patterns directly through the dreams of devout weavers, demanding purity of intent, patience, and deep reverence for the finished cloth.',
    ritualAssociation: 'Appeased with offerings of betel nut, white chicken, or rice before harvesting abaca or mounting a new loom.',
  },
  {
    id: 'muhen',
    name: 'Muhen',
    domain: 'Sacred Omen Bird (Limokon)',
    realm: 'Forest Canopies & Pathways',
    role: 'Messenger of Fate & Warnings',
    narrative:
      'Though an earthly forest dove, Muhen is considered one of the most consequential spiritual presences in daily T’boli life. Its distinctive call—depending on pitch, direction, and timing—signals whether a journey, hunt, house-building, or marriage negotiation holds blessing or danger.',
    ritualAssociation: 'Travelers pause immediately upon hearing an unfavorable Muhen call, postponing undertakings to respect cosmic warning.',
  },
  {
    id: 'cumucul-boikafil',
    name: 'Cumucul & Boi’Kafil',
    domain: 'Celestial Order & Domestic Arts',
    realm: 'Upper Heavens',
    role: 'Firstborn Divine Children & Cultural Teachers',
    narrative:
      'Offspring of Kadaw La Sambad and Bulon La Mogoaw, Cumucul (guardian of fire, iron, and masculine crafts) and Boi’Kafil (patron of domestic harmony and feminine artistry) bridge the supreme creators and everyday human skill.',
    ritualAssociation: 'Invoked when forging blades, casting brass in clay molds, or consecrating a new Gunu Bong hearth.',
  },
  {
    id: 'fu-guardians',
    name: 'Fu El, Fu S’bu & Fu Tun',
    domain: 'Territorial Spirits of Water & Mountain',
    realm: 'Rivers, Lakes & Old-Growth Ridges',
    role: 'Custodians of Natural Resources',
    narrative:
      'Every lake, waterfall, giant balete tree, and mountain ridge possesses a resident Fu ("lord/owner"). Unlike malicious Busao spirits, territorial Fu reward respectful stewardship and punish reckless desecration of waterways and forests.',
    ritualAssociation: 'Local elders offer food and betel chew along Lake Sebu shorelines before fishing seasons or bridge construction.',
  },
  {
    id: 'sedek-litik',
    name: 'Sedek We & Litik',
    domain: 'Thunder, Lightning & Sacred Taboos',
    realm: 'Storm Clouds & Atmospheric Skies',
    role: 'Enforcers of Cosmic Law (Mulung)',
    narrative:
      'Deities of storm, thunder, and lightning who enforce sacred prohibitions (mulung)—such as incest taboos, mockery of animals, or disrespecting elders and sacred cloth. Sudden fierce tempests signal cosmic displeasure requiring immediate ritual atonement.',
    ritualAssociation: 'Elders recite appeasement chants and offer white poultry or brass tokens during severe highland storms.',
  },
];

export const CURRENT_ISSUES: CurrentIssue[] = [
  {
    id: 'extractive-mining',
    index: '01',
    category: 'Ancestral Domain & Environment',
    title: 'Coal & Copper Mining Pressures in the Daguma Range',
    severityLabel: 'High Sovereignty Risk',
    description:
      'Large-scale coal exploration and mining concessions overlapping T’boli and neighboring Manobo-Dulangan ancestral domains—notably in Barangay Ned and surrounding upland watersheds—threaten old-growth forests, headwaters feeding Lake Sebu, and sacred burial sites.',
    communityResponse:
      'Tribal councils, youth alliances, and civil society partners actively assert Free, Prior, and Informed Consent (FPIC) under IPRA while challenging contested land endorsements.',
  },
  {
    id: 'lake-ecology',
    index: '02',
    category: 'Ecological Crisis',
    title: 'Lake Sebu Fish Kills (Kamahong) & Overcrowding',
    severityLabel: 'Critical Livelihood Impact',
    description:
      'Excessive commercial tilapia fish cages beyond Lake Sebu’s carrying capacity, combined with excess feed sedimentation and cold-season thermal water turnover (kamahong), have triggered recurring mass fish kills that deplete oxygen and devastate small-scale fisherfolk.',
    communityResponse:
      'Municipal ordinances and Lake Sebu fisherfolk associations advocate cage decongestion, buffer zones, and restoration of native aquatic flora.',
  },
  {
    id: 'cultural-appropriation',
    index: '03',
    category: 'Intellectual Property & Heritage',
    title: 'Commercial Piracy of T’nalak & Artisan Fair-Trade Gaps',
    severityLabel: 'Ongoing Economic Pressure',
    description:
      'Mass-produced factory prints imitating sacred T’nalak geometric patterns undercut genuine weavers who spend months hand-stripping and tying abaca. Simultaneously, middlemen historically captured disproportionate retail margins outside South Cotabato.',
    communityResponse:
      'Women-led cooperatives (such as COWHED and the Lang Dulay Weaving Center) champion geographical indication awareness, fair pricing, and ethical provenance tags.',
  },
  {
    id: 'language-youth',
    index: '04',
    category: 'Generational Continuity',
    title: 'Youth Out-Migration & Erosion of Oral Epics',
    severityLabel: 'Long-Term Cultural Vulnerability',
    description:
      'Economic scarcity pushes younger T’boli toward lowland cities or overseas labor, reducing time spent apprenticing in complex skills like Tudbulul epic chanting, temwel brass casting, and multi-month ikat tying.',
    communityResponse:
      'Schools of Living Traditions (SLT) in Lake Sebu integrate T’boli language, hegelung music, and weaving directly into community-based youth education.',
  },
];

export const GLOSSARY_TERMS: GlossaryItem[] = [
  { term: 'T’nalak', category: 'Textile', meaning: 'Sacred handwoven abaca cloth created through ikat resist-dyeing from patterns revealed in dreams.' },
  { term: 'Fu Dalu', category: 'Cosmology', meaning: 'Revered spirit guardian of the abaca plant and patron of T’boli dreamweavers.' },
  { term: 'Datu / Boi', category: 'Governance', meaning: 'Traditional male chieftain (Datu) and respected noblewoman/elder leader (Boi).' },
  { term: 'Tamuk', category: 'Law & Wealth', meaning: 'Heirloom goods (brassware, gongs, horses, cloth) used in bridewealth and dispute restitution.' },
  { term: 'Gunu Bong', category: 'Architecture', meaning: 'Traditional elevated bamboo-and-timber longhouse hosting extended kin and Mo-ninum feasts.' },
  { term: 'Mo-ninum', category: 'Ritual', meaning: 'Grand multi-year reciprocal marriage festival binding two kinship clans.' },
  { term: 'Hegelung', category: 'Music', meaning: 'Two-stringed carved wooden boat-lute central to T’boli storytelling and dance.' },
  { term: 'Muhen', category: 'Cosmology', meaning: 'Sacred forest omen dove whose calls warn or bless journeys, hunts, and undertakings.' },
  { term: 'Temwel', category: 'Metallurgy', meaning: 'Traditional lost-wax brass casting technique used to make hilot belts, bells, and betel boxes.' },
  { term: 'Busao', category: 'Cosmology', meaning: 'Malevolent or capricious spirits capable of causing illness unless appeased through ritual offerings (desu).' },
];
