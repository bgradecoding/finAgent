import { cn } from "@/utils/cn";

interface PersonaHeaderProps {
  userName: string;
  className?: string;
}

function PersonaHeader({ userName, className }: PersonaHeaderProps) {
  return (
    <div className={cn("px-6 pt-8 pb-4", className)}>
      <div className="flex items-start justify-between">
        {/* Left: Welcome Message */}
        <div className="flex flex-col gap-0.5">
          <span className="text-sm text-gray-500 leading-5 tracking-tight">
            Welcome,
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-900 leading-7 tracking-tight">
              {userName}
            </span>
            <button className="px-3 py-1 text-xs text-gray-600 bg-white/80 border border-gray-200 rounded-full hover:bg-white transition-colors">
              내 프로필
            </button>
          </div>
        </div>

        {/* Right: Action Icons */}
        <div className="flex items-center gap-2">
          <IconButton>
            <CalendarIcon />
          </IconButton>
          <IconButton>
            <BellIcon />
          </IconButton>
        </div>
      </div>

      {/* Agent Status */}
      <div className="flex justify-end mt-3">
        <AgentStatusBadge />
      </div>
    </div>
  );
}

function AgentStatusBadge() {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full shadow-sm border border-gray-100">
      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
      <span className="text-xs font-medium text-emerald-600">Agent working</span>
    </div>
  );
}

function IconButton({ children }: { children: React.ReactNode }) {
  return (
    <button className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center">
      {children}
    </button>
  );
}

function CalendarIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="3"
        y="4"
        width="14"
        height="13"
        rx="2"
        stroke="#6B7280"
        strokeWidth="1.5"
      />
      <path d="M3 8H17" stroke="#6B7280" strokeWidth="1.5" />
      <path
        d="M7 2V5"
        stroke="#6B7280"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M13 2V5"
        stroke="#6B7280"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15 6.667a5 5 0 00-10 0c0 5.833-2.5 7.5-2.5 7.5h15s-2.5-1.667-2.5-7.5z"
        stroke="#6B7280"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.442 17.5a1.667 1.667 0 01-2.884 0"
        stroke="#6B7280"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export { PersonaHeader };
