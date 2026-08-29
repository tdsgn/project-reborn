import { createFileRoute } from "@tanstack/react-router";
import { Loader } from "@/components/Loader";
import { Header } from "@/components/Header";
import { Hero, Showreel } from "@/components/Hero";
import { ClientsMarquee } from "@/components/ClientsMarquee";
import { FounderStory } from "@/components/FounderStory";
import { Numbers } from "@/components/Numbers";
import { Cases } from "@/components/Cases";
import { ParallaxTiles } from "@/components/ParallaxTiles";
import { Media } from "@/components/Media";
import { Services } from "@/components/Services";
import { Footer } from "@/components/Footer";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ТМ — digital-студия: сайты, сервисы, приложения и креатив" },
      {
        name: "description",
        content:
          "ТМ — digital-студия полного цикла. Разрабатываем сайты, сервисы, мобильные приложения, ведём соцсети и делаем креатив с использованием AI.",
      },
      { property: "og:title", content: "ТМ — digital-студия: сайты, сервисы, приложения и креатив" },
      {
        property: "og:description",
        content:
          "ТМ — digital-студия полного цикла. Разрабатываем сайты, сервисы, мобильные приложения, ведём соцсети и делаем креатив с использованием AI.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Loader />
      <Header />
      <main className="min-h-screen w-full bg-background text-foreground">
        <Hero />
        <ClientsMarquee />
        <Showreel />
        <Numbers />
        <Cases />
        <ParallaxTiles />
        <Media />
        <Services />



      </main>
      <FounderStory />
      <Footer />
    </>
  );
}
