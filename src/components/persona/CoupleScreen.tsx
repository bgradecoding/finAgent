import { cn } from "@/utils/cn";

interface AssetAllocation {
  label: string;
  percentage: number;
  isHighlighted?: boolean;
}

interface CoupleScreenProps {
  allocations: AssetAllocation[];
  highlightAmount: string;
  description: string;
  highlightDescription: string;
  className?: string;
}

function CoupleScreen({
  allocations,
  highlightAmount,
  description,
  highlightDescription,
  className,
}: CoupleScreenProps) {
  // Calculate bar heights based on percentage (max height 60px)
  const maxHeight = 60;

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      {/* Asset Allocation Bar Chart */}
      <div className="flex items-end justify-between px-2">
        {allocations.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-2"
          >
            {/* Bar */}
            <div
              className={cn(
                "w-[78px] rounded-t-[10px]",
                item.isHighlighted
                  ? "bg-gradient-to-b from-violet-500 to-violet-400 shadow-lg"
                  : index === 0
                  ? "bg-gradient-to-b from-gray-400 to-gray-300"
                  : index === 1
                  ? "bg-gradient-to-b from-gray-500 to-gray-400"
                  : "bg-gradient-to-b from-gray-200 to-gray-300"
              )}
              style={{ height: `${(item.percentage / 100) * maxHeight}px` }}
            />
            {/* Label & Percentage */}
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "text-xs leading-4",
                  item.isHighlighted
                    ? "font-semibold text-violet-500"
                    : "font-normal text-gray-600"
                )}
              >
                {item.label}
              </span>
              <span
                className={cn(
                  "text-xs leading-4",
                  item.isHighlighted
                    ? "font-semibold text-violet-500"
                    : "font-normal text-gray-600"
                )}
              >
                {item.percentage}%
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Idle Money Analysis Card */}
      <div className="flex gap-3 items-start">
        {/* AI Icon */}
        <div className="shrink-0 w-11 h-11 rounded-2xl bg-gradient-to-b from-primary to-purple shadow-lg flex items-center justify-center">
          <SparklesIcon />
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col gap-2">
          {/* Title */}
          <p className="text-sm font-medium text-gray-700 leading-[26px] tracking-tight">
            놀고 있는 돈{" "}
            <span className="text-primary font-semibold text-base">
              {highlightAmount}
            </span>{" "}
            이 발견됐어요!😏
          </p>

          {/* Description */}
          <div className="text-sm text-gray-700 leading-[22px] tracking-tight">
            <p>{description}</p>
            <p>
              <span className="text-primary font-semibold">
                {highlightDescription}
              </span>
              으로 묶어두는게
            </p>
            <p>이득이에요!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SparklesIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 2L11.5 7.5L17 9L11.5 10.5L10 16L8.5 10.5L3 9L8.5 7.5L10 2Z"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="15" cy="4" r="1" fill="white" />
      <circle cx="5" cy="14" r="1" fill="white" />
    </svg>
  );
}

export { CoupleScreen };
export type { AssetAllocation, CoupleScreenProps };
