
export interface RoadmapStep {
  title: string;
  description: string;
}

export interface RoadmapData {
  skill: string;
  overview: string;
  prerequisites: string;
  learningPath: RoadmapStep[];
  tools: string[];
  projects: string[];
  estimatedTime: string;
  motivation: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string | RoadmapData;
  timestamp: Date;
}
