import c01 from "@/assets/clients/client-01.svg.asset.json";
import c02 from "@/assets/clients/client-02.svg.asset.json";
import c03 from "@/assets/clients/client-03.svg.asset.json";
import c04 from "@/assets/clients/client-04.svg.asset.json";
import c05 from "@/assets/clients/client-05.svg.asset.json";
import c06 from "@/assets/clients/client-06.svg.asset.json";
import c07 from "@/assets/clients/client-07.svg.asset.json";
import c08 from "@/assets/clients/client-08.svg.asset.json";
import c09 from "@/assets/clients/client-09.svg.asset.json";
import c10 from "@/assets/clients/client-10.svg.asset.json";
import c11 from "@/assets/clients/client-11.svg.asset.json";
import c12 from "@/assets/clients/client-12.svg.asset.json";
import c13 from "@/assets/clients/client-13.svg.asset.json";
import c14 from "@/assets/clients/client-14.svg.asset.json";
import c15 from "@/assets/clients/client-15.svg.asset.json";

/** offsetY — оптическая подгонка по вертикали (px), логотипы внутри себя не выровнены. */
export type ClientLogo = { name: string; url: string; offsetY?: number };

const RAW: Array<{ name: string; asset: { url: string }; offsetY?: number }> = [
  { name: "Альфа Банк", asset: c01 },
  { name: "RUDN University", asset: c02 },
  { name: "Kaspersky", asset: c03, offsetY: 3 },
  { name: "1С", asset: c04 },
  { name: "Первый ЦУПИС", asset: c05 },
  { name: "Уральский Банк реконструкции и развития", asset: c06 },
  { name: "Кредит Урал Банк", asset: c07 },
  { name: "Pandora", asset: c08 },
  { name: "Axoft", asset: c09 },
  { name: "ВТБ Капитал", asset: c10 },
  { name: "Сбер Капитал", asset: c11, offsetY: 1 },
  { name: "Auchan", asset: c12, offsetY: 4 },
  { name: "S7 Airlines", asset: c13 },
  { name: "Kärcher", asset: c14, offsetY: 4 },
  { name: "Яндекс", asset: c15 },
];

export const CLIENT_LOGOS: ClientLogo[] = RAW.map((l) => ({
  name: l.name,
  url: l.asset.url,
  offsetY: l.offsetY,
}));

const byName = (name: string) => CLIENT_LOGOS.find((l) => l.name === name)!;

// Компактный набор для блоков «снимали для».
export const CLIENT_LOGOS_SHORT: ClientLogo[] = [
  byName("Сбер Капитал"),
  byName("Kaspersky"),
  byName("1С"),
];
