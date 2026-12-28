/**
 * EnergySphere v1.7 — Stage 4: user stories, business impact and video types.
 */
import type { ValueChainSegment } from "@/types/equipment";

/** Delivery horizon. Relabel here if your roadmap uses different names. */
export type Release = "MVP" | "P1" | "P2";
export type Priority = "Must" | "Should" | "Could";

export interface UserStory {
  id: string;
  title: string;
  asA: string;
  iWant: string;
  soThat: string;
  /** Given / When / Then acceptance criteria. */
  acceptance: string[];
  priority: Priority;
  release: Release;
  /** The EnergySphere digital module that would deliver this story. */
  module: string;
  kpis: string[];
  equipmentSlugs?: string[];
}

export interface DayMoment {
  time: string;
  activity: string;
}

export interface Persona {
  id: string;
  /** Fictional name — personas are illustrative. */
  name: string;
  role: string;
  segment: ValueChainSegment | "cross-cutting";
  location: string;
  quote: string;
  goals: string[];
  painPoints: string[];
  day: DayMoment[];
  before: string;
  after: string;
  stories: UserStory[];
}

export type VideoTopic = "upstream" | "midstream" | "refining" | "safety";

export interface VideoItem {
  id: string; // YouTube video id
  title: string;
  publisher: string;
  duration: string;
  topic: VideoTopic;
  summary: string;
  watchFor: string[];
  equipmentSlugs: string[];
}
