import anastasiaPhoto from "@/assets/anastasia-penkova.jpg.asset.json";
import ceoPhoto from "@/assets/ceo-penkov.jpg.asset.json";
import team3 from "@/assets/team_3.jpg.asset.json";
import team4 from "@/assets/team_4.jpg.asset.json";
import team5 from "@/assets/team_5.jpg.asset.json";
import team6 from "@/assets/team_6.jpg.asset.json";
import team7 from "@/assets/team_7.jpg.asset.json";
import team8 from "@/assets/team_8.jpg.asset.json";
import team9 from "@/assets/team_9.jpg.asset.json";
import team10 from "@/assets/team_10.jpg.asset.json";
import team11 from "@/assets/team_11.jpg.asset.json";
import team12 from "@/assets/team_12.jpg.asset.json";

export type TeamMember = { name: string; role: string; photo: string };

/** Single source of truth for the studio team — used on About, Media, Cases. */
export const TEAM: TeamMember[] = [
  { name: "Анастасия", role: "Директор Студии", photo: anastasiaPhoto.url },
  { name: "Валерий", role: "Основатель", photo: ceoPhoto.url },
  { name: "Алина", role: "Финансовый менеджер", photo: team3.url },
  { name: "Карина", role: "Lead IT-направления", photo: team4.url },
  { name: "Дмитрий", role: "Арт-директор", photo: team5.url },
  { name: "Мария", role: "Старший дизайнер", photo: team6.url },
  { name: "Ольга", role: "Дизайнер", photo: team7.url },
  { name: "Александр", role: "Lead QA-специалистов", photo: team8.url },
  { name: "Екатерина", role: "Аккаунт-менеджер", photo: team9.url },
  { name: "Илья", role: "Lead разработчиков", photo: team10.url },
  { name: "Евгения", role: "Проджект-менеджер", photo: team11.url },
  { name: "Полина", role: "Копирайтер", photo: team12.url },
];

export const byName = (name: string): TeamMember =>
  TEAM.find((m) => m.name === name) ?? TEAM[0];

/** Simplified role label used in case video captions (no "Lead"/"Старший"). */
export const captionRole = (role: string): string => {
  const map: Record<string, string> = {
    "Старший дизайнер": "Дизайнер",
    "Lead разработчиков": "Разработчик",
    "Lead IT-направления": "Менеджер",
    "Lead QA-специалистов": "QA-специалист",
  };
  return map[role] ?? role;
};
