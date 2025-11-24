"use client";

type TodayHeaderProps = {
  dayLabel: string; // e.g. "Day 3 of 30"
  focusLabel?: string; // e.g. "Career or Academic Success"
  ias?: number; // Identity Alignment Score
  dqi?: number; // Decision Quality Index
  streak?: number;
};

export function TodayHeader({
  dayLabel,
  focusLabel,
  ias,
  dqi,
  streak,
}: TodayHeaderProps) {
  return (
    <div className="mb-3 flex items-end justify-between gap-4">
      <div className="flex flex-col">
        <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
          Today
        </span>
        <span className="text-sm font-semibold text-foreground">
          {dayLabel}
        </span>
        {focusLabel && (
          <span className="text-xs text-muted-foreground">
            Focus: {focusLabel}
          </span>
        )}
      </div>
      <div className="flex items-center gap-6 text-[11px] text-muted-foreground">
        {typeof ias === "number" && (
          <div className="text-right">
            <div className="text-sm font-semibold text-foreground">{Math.round(ias)}</div>
            <div>Alignment</div>
          </div>
        )}
        {typeof dqi === "number" && (
          <div className="text-right">
            <div className="text-sm font-semibold text-foreground">{dqi.toFixed(1)}</div>
            <div>Decisions</div>
          </div>
        )}
        {typeof streak === "number" && (
          <div className="text-right">
            <div className="text-sm font-semibold text-foreground">{streak}</div>
            <div>Day streak</div>
          </div>
        )}
      </div>
    </div>
  );
}

