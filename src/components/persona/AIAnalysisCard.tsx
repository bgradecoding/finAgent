import { cn } from "@/utils/cn";

interface AIAnalysisCardProps {
  userName: string;
  analysisText: string;
  highlightValue: string;
  question: string;
  ctaText: string;
  onCtaClick?: () => void;
  className?: string;
}

function AIAnalysisCard({
  userName,
  analysisText,
  highlightValue,
  question,
  ctaText,
  onCtaClick,
  className,
}: AIAnalysisCardProps) {
  // Split analysis text at the highlight value
  const parts = analysisText.split(highlightValue);

  return (
    <div
      className={cn(
        "relative rounded-3xl overflow-hidden",
        "bg-white shadow-lg",
        className
      )}
    >
      <div className="p-5">
        {/* Header: AI Insight label + Agent working badge */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-gray-500">AI Insight</span>
        </div>

        {/* Content Area */}
        <div className="flex gap-4">
          {/* Left: Text Content */}
          <div className="flex-1 space-y-3">
            {/* Main Analysis Text */}
            <h2 className="text-lg font-bold text-gray-900 leading-7 tracking-tight">
              {parts[0]}
              <span className="text-emerald-500">{highlightValue}</span>
              {parts[1]}
            </h2>

            {/* Question */}
            <p className="text-sm text-gray-600 leading-5">
              {userName}님의 {question}
            </p>
          </div>

          {/* Right: Chart Icon */}
          <div className="shrink-0">
            <ChartGraphic />
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={onCtaClick}
          className="mt-5 w-full py-3.5 rounded-full border-2 border-gray-200 bg-white text-gray-900 text-sm font-medium tracking-tight hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
        >
          {ctaText}
          <ArrowRightIcon />
        </button>
      </div>
    </div>
  );
}

function ChartGraphic() {
  return (
    <svg
      width="80"
      height="80"
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background circle */}
      <circle cx="40" cy="40" r="35" fill="#F0FDF4" />

      {/* Rising chart line */}
      <path
        d="M20 55 L32 45 L44 50 L56 30 L68 20"
        stroke="#10B981"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Arrow at the end */}
      <path
        d="M62 18 L68 20 L66 26"
        stroke="#10B981"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Dots on the line */}
      <circle cx="32" cy="45" r="3" fill="#10B981" />
      <circle cx="44" cy="50" r="3" fill="#10B981" />
      <circle cx="56" cy="30" r="3" fill="#10B981" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3 8H13M13 8L9 4M13 8L9 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export { AIAnalysisCard };
