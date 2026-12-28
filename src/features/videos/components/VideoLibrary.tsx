"use client";

import { useState } from "react";
import type { VideoItem, VideoTopic } from "@/types/impact";
import { VideoCard } from "./VideoCard";

interface Props {
  videos: VideoItem[];
  topics: { id: VideoTopic; label: string }[];
}

export function VideoLibrary({ videos, topics }: Props) {
  const [topic, setTopic] = useState<VideoTopic | "all">("all");
  const shown = topic === "all" ? videos : videos.filter((v) => v.topic === topic);
  const chip = (active: boolean) =>
    `rounded-full px-4 py-1.5 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
      active ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
    }`;
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter videos by topic">
        <button type="button" aria-pressed={topic === "all"} className={chip(topic === "all")} onClick={() => setTopic("all")}>
          All ({videos.length})
        </button>
        {topics.map((t) => {
          const count = videos.filter((v) => v.topic === t.id).length;
          return (
            <button key={t.id} type="button" aria-pressed={topic === t.id} className={chip(topic === t.id)} onClick={() => setTopic(t.id)}>
              {t.label} ({count})
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} videos shown</p>
      <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((v) => (
          <li key={v.id}>
            <VideoCard video={v} />
          </li>
        ))}
      </ul>
    </div>
  );
}
