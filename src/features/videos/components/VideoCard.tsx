import type { VideoItem } from "@/types/impact";
import { LiteYouTube } from "./LiteYouTube";

export function VideoCard({ video, compact = false }: { video: VideoItem; compact?: boolean }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <LiteYouTube id={video.id} title={video.title} />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
          {video.publisher} · {video.duration}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-snug text-slate-900">{video.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{video.summary}</p>
        {!compact ? (
          <div className="mt-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Watch for</h4>
            <ul className="mt-2 space-y-1">
              {video.watchFor.map((w) => (
                <li key={w} className="flex gap-2 text-sm text-slate-700">
                  <span className="text-amber-700" aria-hidden>▸</span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <a
          href={`https://www.youtube.com/watch?v=${video.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto pt-4 text-xs text-slate-500 underline hover:text-slate-800"
        >
          Open on YouTube
        </a>
      </div>
    </article>
  );
}
