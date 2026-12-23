/** Free stock photography (Unsplash licence), served from Unsplash's image CDN. */
export const IMG = {
  signing: "1450101499163-c8848c66ca85",
  handshake: "1521791136064-7986c2920216",
  teamLaptops: "1522071820081-009f0129c71c",
  dashboard: "1551288049-bebda4e38f71",
  laptopPhone: "1563986768609-322da13575f3",
  circuit: "1550751827-4bd374c3f58b",
  docsLaptop: "1454165804606-c3d57bc86b40",
  towers: "1486406146926-c627a92ad1ab",
  datacenter: "1573164713988-8665fc963095",
  engineering: "1581091226825-a6a2a5aee158",
  pipette: "1532187863486-abf9dbad1b69",
  retail: "1556742049-0cfed4f6a45d",
  analytics: "1460925895917-afdab827c52f",
  earth: "1451187580459-43490279c0fa",
  food: "1565299624946-b28f40a0ae38",
  collab: "1600880292203-757bb62b4baf",
  consultant: "1556157382-97eda2d62296",
  meeting: "1517245386807-bb43f82c33c4",
  conference: "1542744173-8e7e53415bb0",
  tabletCharts: "1526628953301-3e589a6a8b74",
  cowork: "1559136555-9303baea8ebd",
  teamScreen: "1531482615713-2afd69097998",
  brainstorm: "1552664730-d307ca884978",
  openOffice: "1504384308090-c894fdcc538d",
  code: "1488590528505-98d2b5aba04b",
  chip: "1518770660439-4636190af475",
  lab: "1579154204601-01588f351e67",
  port: "1494412574643-ff11b0a5c1c3",
  library: "1523240795612-9a054b0db644",
  cardPay: "1563013544-824ae1b704d3",
  writing: "1434030216411-0b793f4b4173",
  cafeMeeting: "1568992687947-868a62a9f521",
  designScreen: "1559028012-481c04fa702d",
  doctor: "1576091160399-112ba8d25d1d",
  clipboard: "1586282391129-76a6df230234",
  phoneLock: "1584433144859-1fc3ab64a957",
  docReview: "1562564055-71e051d33c19",
  lockKeys: "1633265486064-086b219458ec",
  contractSign: "1521791055366-0d553872125f",
  ideation: "1532619675605-1ede6c2ed2b0",
  processPlanning: "1581091877018-dac6a371d50f",
  teamMeeting: "1517048676732-d65bc937f952",
} as const;

export type ImgKey = keyof typeof IMG;

export const unsplash = (key: ImgKey, w: number) =>
  `https://images.unsplash.com/photo-${IMG[key]}?auto=format&fit=crop&w=${w}&q=78`;

export const srcset = (key: ImgKey, widths = [480, 800, 1200, 1600]) =>
  widths.map((w) => `${unsplash(key, w)} ${w}w`).join(", ");
