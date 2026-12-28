import type { Metadata } from "next";
import { KnowledgeHubNav } from "@/components/knowledge/KnowledgeHubNav";
import { KnowledgeHero } from "@/components/knowledge/KnowledgeHero";
import { Section } from "@/components/knowledge/Section";
import { VideoLibrary } from "@/features/videos/components/VideoLibrary";
import { videoTopics, videos } from "@/data/knowledge/videos";

export const metadata: Metadata = {
  title: "Video Library | EnergySphere",
  description: "Curated videos from official sources on drilling, pipelines, LNG, refining and process safety.",
};

export default function VideosPage() {
  return (
    <main id="main-content" tabIndex={-1} className="bg-slate-50 text-slate-900 focus:outline-none">
      <KnowledgeHero
        eyebrow="Video Library"
        title="See the industry in motion"
        description="Short, curated videos from official sources — energy companies and the U.S. Chemical Safety Board — that show how the value chain works and what happens when barriers fail."
        image="operations-centre"
        stats={[
          { value: String(videos.length), label: "Curated videos" },
          { value: String(videoTopics.length), label: "Topics" },
          { value: "100%", label: "Official channels" },
          { value: "On click", label: "Players load only when played" },
        ]}
      />
      <KnowledgeHubNav />
      <Section eyebrow="Watch & learn" title="Curated by topic" intro="Each video lists what to watch for, so viewing time turns into understanding. Videos load only when you press play.">
        <VideoLibrary videos={videos} topics={videoTopics} />
        <p className="mt-8 text-xs text-slate-500">
          Videos are embedded from YouTube and remain the property of their publishers. EnergySphere is not affiliated with these organisations.
        </p>
      </Section>
    </main>
  );
}
