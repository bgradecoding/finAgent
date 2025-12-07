import { cn } from "@/utils/cn";

interface AccountInfo {
  type: "출금" | "입금";
  bankName: string;
  accountNumber: string;
}

interface TransferScreenProps {
  message: string;
  recipientName: string;
  recipientLabel?: string;
  amount: string;
  accounts: AccountInfo[];
  onTransfer?: () => void;
  className?: string;
}

function TransferScreen({
  message,
  recipientName,
  recipientLabel,
  amount,
  accounts,
  onTransfer,
  className,
}: TransferScreenProps) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {/* Message */}
      <p className="text-sm text-gray-600 leading-5 tracking-tight">
        {message}
      </p>

      {/* Recipient & Amount */}
      <div className="flex flex-col gap-1">
        <div className="flex items-baseline">
          <span className="text-lg font-medium text-black tracking-tight">
            {recipientName}
            {recipientLabel && (
              <span className="text-lg font-medium text-black">
                ({recipientLabel})
              </span>
            )}
          </span>
          <span className="text-base text-gray-900 tracking-tight ml-1">
            님에게
          </span>
        </div>
        <div className="flex items-baseline">
          <span className="text-base font-semibold text-primary tracking-tight">
            {amount}
          </span>
          <span className="text-base text-gray-900 tracking-tight ml-1">
            이체할까요?
          </span>
        </div>
      </div>

      {/* Account Info Box */}
      <div className="bg-gray-50 rounded-2xl px-4 pt-4 pb-3 flex flex-col gap-1.5">
        {accounts.map((account, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="text-xs text-gray-600 font-normal">
              [{account.type}]
            </span>
            <span className="text-xs font-semibold text-violet-500">
              🏦 {account.bankName}
            </span>
            <span className="text-xs font-semibold text-gray-600">
              {account.accountNumber}
            </span>
          </div>
        ))}
      </div>

      {/* Transfer Button */}
      <button
        onClick={onTransfer}
        className="w-full h-[52px] rounded-2xl bg-gradient-to-r from-gray-900 to-gray-800 text-white text-base font-normal tracking-tight hover:from-gray-800 hover:to-gray-700 transition-all"
      >
        송금하기
      </button>
    </div>
  );
}

export { TransferScreen };
export type { TransferScreenProps, AccountInfo };
