export const mockPersonaData = {
  user: {
    name: "김엘지",
  },

  coupleScreen: {
    allocations: [
      { label: "투자", percentage: 23 },
      { label: "예/적금", percentage: 43 },
      { label: "해외달러", percentage: 11 },
      { label: "유휴자금", percentage: 23, isHighlighted: true },
    ],
    highlightAmount: "1000만 원",
    description: "전세 만기까지 묵혀둘 돈이라면,",
    highlightDescription: "확정 금리를 주는 예금",
  },

  aiAnalysis: {
    text: "20대 신입 직장인들은 보통 월급의 45%를 저축한다고 해요.",
    highlightValue: "45%",
    question: "월급 관리는 상위 몇 퍼센트일까요?",
    ctaText: "AI 자산 건강진단 받으러가기",
  },

  products: [
    {
      id: "1",
      type: "checking" as const,
      category: "[입출금통장]",
      productName: "직장인 급여통장",
      tag: "#사회초년생",
      title: "소중한 월급, 10원도 떼일 수 없어!",
      description: "수수료 0원 + 이자 혜택",
    },
    {
      id: "2",
      type: "savings" as const,
      category: "[적금]",
      productName: "비대면 자유적금",
      tag: "#시드머니",
      title: "한 달 30만 원으로 시작하는",
      description: "사회초년생 천만 원 시드머니 만들기",
      highlightText: "천만 원 시드머니",
    },
  ],

  news: {
    description: "첫 직장생활을 시작하는 {userName}님을 위한 뉴스",
    items: [
      {
        id: "1",
        tags: ["#경제", "#신용평가"],
        content: [
          "체크카드만 쓰면,",
          "신용점수 오른다?",
          "'신용 점수'의 오해와 진실",
        ],
      },
      {
        id: "2",
        tags: ["#경제", "#자산관리"],
        content: [
          '"스치고 지나가는 월급"...',
          "사회초년생, '통장 쪼개기' 유용성",
          "관리가 핵심",
        ],
      },
    ],
  },
};
