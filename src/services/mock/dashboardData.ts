export const mockDashboardData = {
  alert: {
    title: '소비 지출 초과 경고',
    description: '이번 달 식비 지출이 예산을 80% 초과했습니다.',
    percentage: '80~90%',
  },

  persona: {
    name: '직장인 재테크',
    tags: ['30대', '안정형', '월급 관리'],
    totalAsset: '7,000만원',
    targetAsset: '1억',
  },

  agentStatuses: [
    { id: '1', label: '소비 패턴 분석 완료', status: 'active' as const, color: '#366DFE' },
    { id: '2', label: '투자 포트폴리오 리밸런싱 중', status: 'pending' as const, color: '#8B5CF6' },
    { id: '3', label: '예산 초과 알림 발송', status: 'warning' as const, color: '#EC4899' },
    { id: '4', label: '세금 최적화 분석 대기', status: 'pending' as const, color: '#F97316' },
  ],

  analysis: {
    text: '지난 달 대비 저축률이 15% 증가했습니다. 현재 투자 성향에 맞는 ETF 리밸런싱을 추천드립니다.',
    highlight: '목표 달성까지 예상 기간: 2년 3개월',
  },

  monthlyExpense: {
    title: '월 소비 분석',
    subtitle: '2024년 12월',
    totalValue: '285만원',
    items: [
      { label: '식비', value: '85만원', percentage: 30, color: '#366DFE' },
      { label: '교통', value: '45만원', percentage: 16, color: '#8B5CF6' },
      { label: '쇼핑', value: '65만원', percentage: 23, color: '#EC4899' },
      { label: '기타', value: '90만원', percentage: 31, color: '#F97316' },
    ],
  },

  assetDistribution: {
    title: '자산 분포',
    items: [
      { label: '예금', value: '3,000만원', percentage: 43, color: '#366DFE' },
      { label: '주식', value: '2,500만원', percentage: 36, color: '#8B5CF6' },
      { label: '펀드', value: '1,000만원', percentage: 14, color: '#EC4899' },
      { label: '기타', value: '500만원', percentage: 7, color: '#10B981' },
    ],
  },

  aiRecommendations: [
    {
      id: '1',
      title: 'S&P 500 ETF 매수 추천',
      description: '현재 시장 상황과 투자 성향을 고려했을 때 장기 투자에 적합합니다.',
      tag: '투자',
      tagColor: '#366DFE',
    },
    {
      id: '2',
      title: '비상금 추가 적립 권장',
      description: '월 급여의 10%를 비상금으로 적립하면 6개월 치 생활비를 확보할 수 있습니다.',
      tag: '저축',
      tagColor: '#10B981',
    },
    {
      id: '3',
      title: '카드 혜택 최적화',
      description: '주 소비 패턴 분석 결과, 다른 카드로 변경 시 월 3만원 절약 가능합니다.',
      tag: '절약',
      tagColor: '#F97316',
    },
  ],

  transactions: [
    { id: '1', title: '급여 입금', category: '급여', amount: '350만원', type: 'income' as const, date: '오늘' },
    { id: '2', title: '네이버페이', category: '쇼핑', amount: '45,000원', type: 'expense' as const, date: '오늘' },
    { id: '3', title: '스타벅스', category: '식비', amount: '6,500원', type: 'expense' as const, date: '어제' },
    { id: '4', title: '이자 수익', category: '금융', amount: '12,000원', type: 'income' as const, date: '어제' },
  ],
}
