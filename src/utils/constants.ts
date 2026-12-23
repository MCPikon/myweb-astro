export const INSTAGRAM_URL: string = "https://instagram.com/mcpikon";
export const GITHUB_URL: string = "https://github.com/MCPikon";
export const TWITTER_URL: string = "https://x.com/mcpikon";
export const LINKEDIN_URL: string =
  "https://www.linkedin.com/in/javierpiconpastor/";
export const EMAIL: string = "javierpiconpastor@gmail.com";

export const DEVICON_NAMES = [
  "java",
  "spring",
  "python",
  "hibernate",
  "apachekafka",
  "rabbitmq",
  "oracle",
  "postgresql",
  "mysql",
  "mongodb",
  "redis",
  "googlecloud",
  "amazonwebservices",
  "docker",
  "kubernetes",
  "intellij",
  "pycharm",
  "vscode",
  "git",
  "jenkins",
  "jira",
  "githubcopilot",
  "claude",
  "claudecode",
] as const;

import feelsdetector from "@/assets/projects/feelsdetector.webp";
import cinemarustback from "@/assets/projects/cinemarustback.webp";
import cinemawebfront from "@/assets/projects/cinemawebfront.webp";
import cinemawebback from "@/assets/projects/cinemawebback.webp";
import linkBio from "@/assets/projects/link_bio.webp";
import mywebAstro from "@/assets/projects/myweb-astro.webp";
import fridaypybot from "@/assets/projects/fridaypybot.webp";
import gestionTareasFront from "@/assets/projects/gestiontareasfront.webp";
import gestionTareasBack from "@/assets/projects/gestiontareasback.webp";
import weatherApiProject from "@/assets/projects/weatherapi_project.webp";
import proyectoFinalTiendaOnline from "@/assets/projects/proyectofinal-tiendaonline.webp";
import testBuzzfeed from "@/assets/projects/testbuzzfeed.webp";

export const PROJECT_IMAGES = {
  feelsdetector,
  cinemarustback,
  cinemawebfront,
  cinemawebback,
  link_bio: linkBio,
  "myweb-astro": mywebAstro,
  FridayPyBot: fridaypybot,
  gestionTareasFront,
  gestionTareasBack,
  weatherAPI_project: weatherApiProject,
  "ProyectoFinal-TiendaOnline": proyectoFinalTiendaOnline,
  TestBuzzfeed: testBuzzfeed,
} as const;

export type ProjectImageKey = keyof typeof PROJECT_IMAGES;
