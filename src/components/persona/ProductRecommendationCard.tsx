import { cn } from "@/utils/cn";

interface ProductRecommendationCardProps {
  type: "checking" | "savings";
  category: string;
  productName: string;
  tag: string;
  title: string;
  description: string;
  highlightText?: string;
  className?: string;
}

function ProductRecommendationCard({
  type,
  category,
  productName,
  tag,
  title,
  description,
  highlightText,
  className,
}: ProductRecommendationCardProps) {
  // Render description with optional highlight
  const renderDescription = () => {
    if (!highlightText) {
      return <span className="text-gray-600">{description}</span>;
    }

    const parts = description.split(highlightText);
    return (
      <>
        <span className="text-gray-600">{parts[0]}</span>
        <span className="text-primary font-medium">{highlightText}</span>
        <span className="text-gray-600">{parts[1]}</span>
      </>
    );
  };

  return (
    <div
      className={cn(
        "relative bg-white rounded-3xl shadow-lg overflow-hidden",
        className
      )}
    >
      {/* Top Gradient Section */}
      <div
        className={cn(
          "relative h-28 flex items-center justify-center",
          type === "checking"
            ? "bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-500"
            : "bg-gradient-to-br from-pink-300 via-purple-300 to-purple-400"
        )}
      >
        {/* Recommend Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500 rounded-full">
          <div className="w-1.5 h-1.5 rounded-full bg-white" />
          <span className="text-xs font-medium text-white">추천</span>
        </div>

        {/* Icon & Category */}
        <div className="flex flex-col items-center gap-1.5">
          {type === "checking" ? <ChartIcon /> : <PiggyBankIcon />}
          <span className="text-xs text-white/80 font-medium">{category}</span>
          <span className="text-sm text-white font-semibold text-center">{productName}</span>
        </div>
      </div>

      {/* Bottom Content Section */}
      <div className="p-4 flex flex-col min-h-[140px]">
        {/* Tag as hashtag */}
        <div className="flex flex-wrap gap-1.5 mb-2">
          <span className="text-xs text-purple-600 font-medium">{tag}</span>
        </div>

        {/* Title */}
        <h4 className="text-sm font-semibold text-gray-900 leading-5 tracking-tight mb-1">
          {title}
        </h4>

        {/* Description */}
        <p className="text-xs leading-relaxed flex-1">{renderDescription()}</p>

        {/* Highlight Icon for savings */}
        {type === "savings" && (
          <div className="flex justify-end">
            <span className="text-lg">🐷</span>
          </div>
        )}
      </div>
    </div>
  );
}

function ChartIcon() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 30L15 22L22 26L32 14"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26 14H32V20"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PiggyBankIcon() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="20" cy="22" rx="12" ry="10" stroke="white" strokeWidth="2" />
      <path d="M14 12C14 12 16 8 20 8C24 8 26 12 26 12" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="20" r="1.5" fill="white" />
      <path d="M8 22C6 22 4 20 4 18" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 32L12 36" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <path d="M26 32L28 36" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export { ProductRecommendationCard };
