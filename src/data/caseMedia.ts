import rudnMp4 from "@/assets/cases/rudn-cover.mp4.asset.json";
import rudnWebm from "@/assets/cases/rudn-cover.webm.asset.json";
import rudnJpg from "@/assets/cases/rudn-cover.jpg.asset.json";
import vodabroMp4 from "@/assets/cases/vodabro-cover.mp4.asset.json";
import vodabroWebm from "@/assets/cases/vodabro-cover.webm.asset.json";
import vodabroJpg from "@/assets/cases/vodabro-cover.jpg.asset.json";
import alfaMp4 from "@/assets/cases/alfacapital-cover.mp4.asset.json";
import alfaWebm from "@/assets/cases/alfacapital-cover.webm.asset.json";
import alfaJpg from "@/assets/cases/alfacapital-cover.jpg.asset.json";
import urbanMp4 from "@/assets/cases/urban-cover.mp4.asset.json";
import urbanWebm from "@/assets/cases/urban-cover.webm.asset.json";
import s7Mp4 from "@/assets/cases/s7-cover.mp4.asset.json";
import s7Webm from "@/assets/cases/s7-cover.webm.asset.json";
import s7Jpg from "@/assets/cases/s7-cover.jpg.asset.json";
import urbanJpg from "@/assets/cases/urban-cover.jpg.asset.json";
import vtbMp4 from "@/assets/cases/vtb-cover.mp4.asset.json";
import vtbWebm from "@/assets/cases/vtb-cover.webm.asset.json";
import vtbJpg from "@/assets/cases/vtb-cover.jpg.asset.json";
import astraMp4 from "@/assets/cases/astra-cover.mp4.asset.json";
import astraWebm from "@/assets/cases/astra-cover.webm.asset.json";
import astraJpg from "@/assets/cases/astra-cover.jpg.asset.json";
import tishinaMp4 from "@/assets/cases/tishina-cover.mp4.asset.json";
import tishinaWebm from "@/assets/cases/tishina-cover.webm.asset.json";
import tishinaJpg from "@/assets/cases/tishina-cover.jpg.asset.json";
import fescoMp4 from "@/assets/cases/fesco-cover.mp4.asset.json";
import fescoWebm from "@/assets/cases/fesco-cover.webm.asset.json";
import fescoJpg from "@/assets/cases/fesco-cover.jpg.asset.json";
import ushakMp4 from "@/assets/cases/ushak-cover.mp4.asset.json";
import ushakWebm from "@/assets/cases/ushak-cover.webm.asset.json";
import ushakJpg from "@/assets/cases/ushak-cover.jpg.asset.json";
import neoMp4 from "@/assets/cases/neostack-cover.mp4.asset.json";
import neoWebm from "@/assets/cases/neostack-cover.webm.asset.json";
import neoJpg from "@/assets/cases/neostack-cover.jpg.asset.json";
import inproMp4 from "@/assets/cases/inpro-cover.mp4.asset.json";
import inproWebm from "@/assets/cases/inpro-cover.webm.asset.json";
import inproJpg from "@/assets/cases/inpro-cover.jpg.asset.json";
import cupisMp4 from "@/assets/cases/cupis-cover.mp4.asset.json";
import cupisWebm from "@/assets/cases/cupis-cover.webm.asset.json";
import cupisJpg from "@/assets/cases/cupis-cover.jpg.asset.json";
import voltaMp4 from "@/assets/cases/volta-cover.mp4.asset.json";
import voltaWebm from "@/assets/cases/volta-cover.webm.asset.json";
import voltaJpg from "@/assets/cases/volta-cover.jpg.asset.json";
import yandexMp4 from "@/assets/cases/yandex-cover.mp4.asset.json";
import yandexWebm from "@/assets/cases/yandex-cover.webm.asset.json";
import yandexJpg from "@/assets/cases/yandex-cover.jpg.asset.json";
import axoftMp4 from "@/assets/cases/axoft-cover.mp4.asset.json";
import axoftWebm from "@/assets/cases/axoft-cover.webm.asset.json";
import axoftJpg from "@/assets/cases/axoft-cover.jpg.asset.json";

export type CoverMedia = { mp4: string; webm: string; poster: string };

/** Реальные обложки кейсов (5:4, сжатые mp4 + webm). */
export const CASE_MEDIA: Record<string, CoverMedia> = {
  rudn: { mp4: rudnMp4.url, webm: rudnWebm.url, poster: rudnJpg.url },
  tishina: { mp4: tishinaMp4.url, webm: tishinaWebm.url, poster: tishinaJpg.url },
  vodabro: { mp4: vodabroMp4.url, webm: vodabroWebm.url, poster: vodabroJpg.url },
  alfacapital: { mp4: alfaMp4.url, webm: alfaWebm.url, poster: alfaJpg.url },
  s7: { mp4: s7Mp4.url, webm: s7Webm.url, poster: s7Jpg.url },
  astralinux: { mp4: astraMp4.url, webm: astraWebm.url, poster: astraJpg.url },
  vtb: { mp4: vtbMp4.url, webm: vtbWebm.url, poster: vtbJpg.url },
  urban: { mp4: urbanMp4.url, webm: urbanWebm.url, poster: urbanJpg.url },
  dalreftrans: { mp4: fescoMp4.url, webm: fescoWebm.url, poster: fescoJpg.url },
  realships: { mp4: ushakMp4.url, webm: ushakWebm.url, poster: ushakJpg.url },
  neostack: { mp4: neoMp4.url, webm: neoWebm.url, poster: neoJpg.url },
  volta: { mp4: voltaMp4.url, webm: voltaWebm.url, poster: voltaJpg.url },
  cupis: { mp4: cupisMp4.url, webm: cupisWebm.url, poster: cupisJpg.url },
  inpro: { mp4: inproMp4.url, webm: inproWebm.url, poster: inproJpg.url },
  yandex: { mp4: yandexMp4.url, webm: yandexWebm.url, poster: yandexJpg.url },
  axoft: { mp4: axoftMp4.url, webm: axoftWebm.url, poster: axoftJpg.url },
};
