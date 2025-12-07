import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui";
import {
  PersonaHeader,
  AIAnalysisCard,
  ProductRecommendationCard,
  NewsSection,
} from "@/components/persona";
import {
  AlertBanner,
  MainDashboardCard,
  AssetCard,
  AIRecommendationCard,
  TransactionCard,
  QuickActionCard,
  SendIcon,
} from "@/components/cards";
import { mockPersonaData } from "@/services/mock/personaData";

// Mock data for card components
const mockAlertData = {
  title: "이상 거래 감지",
  description: "평소와 다른 소비 패턴이 발견되었습니다",
  percentage: "+45%",
};

const mockDashboardData = {
  title: "DASHBOARD",
  description: "나의 자산 현황을 확인하세요",
  personaName: "투자형 사용자",
  personaTags: ["30대", "공격투자", "주식선호"],
  totalAsset: "1.2억",
  targetAsset: "2억",
  agentStatuses: [
    { id: "1", label: "자산 분석 에이전트", status: "active" as const, color: "#10B981" },
    { id: "2", label: "투자 추천 에이전트", status: "active" as const, color: "#10B981" },
    { id: "3", label: "리스크 관리 에이전트", status: "pending" as const, color: "#F59E0B" },
    { id: "4", label: "뉴스 분석 에이전트", status: "active" as const, color: "#10B981" },
  ],
  analysisText: "현재 포트폴리오 분석 결과, 주식 비중이 높아 시장 변동성에 취약합니다.",
  highlightText: "채권 비중을 10% 늘리는 것을 권장드립니다.",
};

const mockAssetData = {
  title: "자산 현황",
  subtitle: "2024년 12월 기준",
  totalValue: "1.2억원",
  items: [
    { label: "주식", value: "7,200만원", percentage: 60, color: "#366DFE" },
    { label: "채권", value: "2,400만원", percentage: 20, color: "#8B5CF6" },
    { label: "예금", value: "1,800만원", percentage: 15, color: "#EC4899" },
    { label: "기타", value: "600만원", percentage: 5, color: "#10B981" },
  ],
};

const mockAIRecommendations = {
  title: "AI",
  description: "맞춤 투자 추천을 확인하세요",
  recommendations: [
    {
      id: "1",
      title: "삼성전자 매수 추천",
      description: "현재 저평가 구간으로 판단됩니다. 목표가 85,000원",
      tag: "매수",
      tagColor: "#10B981",
      imageType: "chart" as const,
    },
    {
      id: "2",
      title: "미국 국채 ETF",
      description: "안정적인 수익을 위한 채권 포트폴리오 확대 추천",
      tag: "신규",
      tagColor: "#366DFE",
      imageType: "coin" as const,
    },
  ],
};

const mockTransactions = {
  title: "최근 거래 내역",
  transactions: [
    { id: "1", title: "삼성전자", category: "주식", amount: "150만원", type: "expense" as const, date: "12월 5일" },
    { id: "2", title: "월급", category: "급여", amount: "450만원", type: "income" as const, date: "12월 1일" },
    { id: "3", title: "카카오", category: "주식", amount: "50만원", type: "expense" as const, date: "11월 28일" },
  ],
};

const mockQuickActions = {
  actions: [
    { id: "1", label: "송금", icon: <SendIcon />, color: "#366DFE" },
    { id: "2", label: "투자", icon: <SendIcon />, color: "#8B5CF6" },
    { id: "3", label: "분석", icon: <SendIcon />, color: "#EC4899" },
  ],
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

function App() {
  const data = mockPersonaData;

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen flex justify-center">
          {/* Mobile Container */}
          <div className="w-full max-w-[433px]">
            {/* Header */}
            <PersonaHeader userName={data.user.name} />

            {/* Main Content */}
            <main className="flex flex-col gap-6 pb-8">
              {/* AlertBanner */}
              <div className="px-6">
                <AlertBanner
                  title={mockAlertData.title}
                  description={mockAlertData.description}
                  percentage={mockAlertData.percentage}
                />
              </div>

              {/* MainDashboardCard */}
              <div className="px-6">
                <MainDashboardCard
                  title={mockDashboardData.title}
                  description={mockDashboardData.description}
                  personaName={mockDashboardData.personaName}
                  personaTags={mockDashboardData.personaTags}
                  totalAsset={mockDashboardData.totalAsset}
                  targetAsset={mockDashboardData.targetAsset}
                  agentStatuses={mockDashboardData.agentStatuses}
                  analysisText={mockDashboardData.analysisText}
                  highlightText={mockDashboardData.highlightText}
                />
              </div>

              {/* AssetCard - Default Variant */}
              <div className="px-6">
                <AssetCard
                  title={mockAssetData.title}
                  subtitle={mockAssetData.subtitle}
                  totalValue={mockAssetData.totalValue}
                  items={mockAssetData.items}
                />
              </div>

              {/* AssetCard - Chart Variant */}
              <div className="px-6">
                <AssetCard
                  title={mockAssetData.title}
                  subtitle={mockAssetData.subtitle}
                  totalValue={mockAssetData.totalValue}
                  items={mockAssetData.items}
                  variant="chart"
                />
              </div>

              {/* AIRecommendationCard */}
              <div className="px-6">
                <AIRecommendationCard
                  title={mockAIRecommendations.title}
                  description={mockAIRecommendations.description}
                  recommendations={mockAIRecommendations.recommendations}
                />
              </div>

              {/* TransactionCard */}
              <div className="px-6">
                <TransactionCard
                  title={mockTransactions.title}
                  transactions={mockTransactions.transactions}
                />
              </div>

              {/* QuickActionCard */}
              <div className="px-6">
                <QuickActionCard actions={mockQuickActions.actions} />
              </div>

              {/* AIAnalysisCard */}
              <div className="px-6">
                <AIAnalysisCard
                  userName={data.user.name}
                  analysisText={data.aiAnalysis.text}
                  highlightValue={data.aiAnalysis.highlightValue}
                  question={data.aiAnalysis.question}
                  ctaText={data.aiAnalysis.ctaText}
                />
              </div>

              {/* ProductRecommendationCard */}
              <div className="px-6">
                <div className="grid grid-cols-2 gap-3">
                  {data.products.map((product) => (
                    <ProductRecommendationCard
                      key={product.id}
                      type={product.type}
                      category={product.category}
                      productName={product.productName}
                      tag={product.tag}
                      title={product.title}
                      description={product.description}
                      highlightText={
                        "highlightText" in product
                          ? product.highlightText
                          : undefined
                      }
                      className="w-full"
                    />
                  ))}
                </div>
              </div>

              {/* NewsSection */}
              <NewsSection
                userName={data.user.name}
                description={data.news.description}
                newsItems={data.news.items}
              />
            </main>
          </div>
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
