export type DailyEntry = {
  date: string; // ISO date string YYYY-MM-DD
  morningIntent?: string;
  protocolBlocks: string[];
  middayDecision?: {
    description: string;
    processRatings: {
      clarity: number; // 1-10
      options: number; // 1-10
      facts: number; // 1-10
      emotion: number; // 1-10
      rushedPenalty: number; // 0-5 (negative)
    };
  };
  eveningReflection?: {
    spike: number; // stress spike 0-10
    baselineHours: number; // baseline hours 0-24
    protocolFollowed: boolean;
  };
};

export type Metrics = {
  ias: number; // Identity Alignment Score 0-100
  dqi: number; // Decision Quality Index 0-10
  cxr: number; // Consistency Execution Rate 0-100
  lastUpdated: string; // ISO date string
};

