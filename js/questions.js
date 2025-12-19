// 정치 성향 테스트 질문 데이터
// 각 질문은 좌파(left) 또는 우파(right) 성향으로 분류됩니다
// scoring: 점수 계산 방식
//   - left: 동의할수록 좌파 (① -2, ② -1, ③ 0, ④ +1, ⑤ +2)
//   - right: 동의할수록 우파 (① +2, ② +1, ③ 0, ④ -1, ⑤ -2)

const questions = [
  // 차원 1: 경제 정책 (Q1-Q6)
  {
    id: 1,
    category: '경제',
    text: '정부는 부유층에 대한 세금을 대폭 인상하여 복지를 확대해야 한다',
    dimension: 'economic',
    scoring: 'left', // 동의할수록 좌파
    icon: '💰'
  },
  {
    id: 2,
    category: '경제',
    text: '대기업의 경제력 집중을 막기 위해 정부의 강력한 규제가 필요하다',
    dimension: 'economic',
    scoring: 'left',
    icon: '💰'
  },
  {
    id: 3,
    category: '경제',
    text: '재정 적자가 늘어나더라도 복지 예산을 대폭 확대해야 한다',
    dimension: 'economic',
    scoring: 'left',
    icon: '💰'
  },
  {
    id: 4,
    category: '경제',
    text: '경제는 정부 개입을 최소화하고 시장에 맡겨야 효율적이다',
    dimension: 'economic',
    scoring: 'right', // 동의할수록 우파
    icon: '💰'
  },
  {
    id: 5,
    category: '경제',
    text: '노동조합의 권한을 강화하여 노동자 권익을 보호해야 한다',
    dimension: 'economic',
    scoring: 'left',
    icon: '💰'
  },
  {
    id: 6,
    category: '경제',
    text: '최저임금을 대폭 인상하면 소상공인과 자영업자에게 부담이 된다',
    dimension: 'economic',
    scoring: 'right',
    icon: '💰'
  },
  
  // 차원 2: 사회·문화 (Q7-Q12)
  {
    id: 7,
    category: '사회·문화',
    text: '동성 결혼을 법적으로 허용해야 한다',
    dimension: 'social',
    scoring: 'left',
    icon: '🌈'
  },
  {
    id: 8,
    category: '사회·문화',
    text: '여성의 자기결정권으로서 낙태를 폭넓게 허용해야 한다',
    dimension: 'social',
    scoring: 'left',
    icon: '🌈'
  },
  {
    id: 9,
    category: '사회·문화',
    text: '급격한 사회 변화보다 전통적 가족 가치를 지키는 것이 중요하다',
    dimension: 'social',
    scoring: 'right',
    icon: '🌈'
  },
  {
    id: 10,
    category: '사회·문화',
    text: '한국은 더 많은 이주민을 받아들여 다문화 사회로 나아가야 한다',
    dimension: 'social',
    scoring: 'left',
    icon: '🌈'
  },
  {
    id: 11,
    category: '사회·문화',
    text: '경제 성장을 위해서는 환경 규제를 완화할 필요가 있다',
    dimension: 'social',
    scoring: 'right',
    icon: '🌈'
  },
  {
    id: 12,
    category: '사회·문화',
    text: '종교적 가치가 정책 결정에 반영되어야 한다',
    dimension: 'social',
    scoring: 'right',
    icon: '🌈'
  },
  
  // 차원 3: 안보·외교 (Q13-Q18)
  {
    id: 13,
    category: '안보·외교',
    text: '북한과의 대화와 협력을 통해 평화를 추구해야 한다',
    dimension: 'security',
    scoring: 'left',
    icon: '🛡️'
  },
  {
    id: 14,
    category: '안보·외교',
    text: '대북 지원보다 북한 인권 문제 해결을 우선해야 한다',
    dimension: 'security',
    scoring: 'right',
    icon: '🛡️'
  },
  {
    id: 15,
    category: '안보·외교',
    text: '한미동맹은 한국 안보의 핵심이며 더욱 강화해야 한다',
    dimension: 'security',
    scoring: 'right',
    icon: '🛡️'
  },
  {
    id: 16,
    category: '안보·외교',
    text: '복지 예산을 늘리기 위해 국방비를 삭감할 수 있다',
    dimension: 'security',
    scoring: 'left',
    icon: '🛡️'
  },
  {
    id: 17,
    category: '안보·외교',
    text: '미국과의 관계보다 중국과의 경제 협력이 더 중요하다',
    dimension: 'security',
    scoring: 'left',
    icon: '🛡️'
  },
  {
    id: 18,
    category: '안보·외교',
    text: '대한민국은 다른 어떤 나라보다 우월한 국가다',
    dimension: 'security',
    scoring: 'right',
    icon: '🛡️'
  },
  
  // 차원 4: 권력·민주주의 (Q19-Q24)
  {
    id: 19,
    category: '권력·민주주의',
    text: '사회 안정을 위해서는 강력한 리더십과 법질서가 우선이다',
    dimension: 'democracy',
    scoring: 'right',
    icon: '⚖️'
  },
  {
    id: 20,
    category: '권력·민주주의',
    text: '국가 안보를 위해서는 언론의 자유를 일부 제한할 수 있다',
    dimension: 'democracy',
    scoring: 'right',
    icon: '⚖️'
  },
  {
    id: 21,
    category: '권력·민주주의',
    text: '집회와 시위는 민주주의의 필수 요소로 최대한 보장되어야 한다',
    dimension: 'democracy',
    scoring: 'left',
    icon: '⚖️'
  },
  {
    id: 22,
    category: '권력·민주주의',
    text: '정부가 법원 판결에 영향을 미치는 것은 어떤 경우에도 안 된다',
    dimension: 'democracy',
    scoring: 'left',
    icon: '⚖️'
  },
  {
    id: 23,
    category: '권력·민주주의',
    text: '대한민국의 산업화는 민주화보다 더 큰 업적이다',
    dimension: 'democracy',
    scoring: 'right',
    icon: '⚖️'
  },
  {
    id: 24,
    category: '권력·민주주의',
    text: '정치적 타협은 원칙을 배신하는 것이다',
    dimension: 'democracy',
    scoring: 'right',
    icon: '⚖️'
  }
];

// 답변 옵션
const answerOptions = [
  { value: 1, label: '매우 동의', emoji: '✅✅' },
  { value: 2, label: '동의', emoji: '✅' },
  { value: 3, label: '중립', emoji: '〰️' },
  { value: 4, label: '반대', emoji: '❌' },
  { value: 5, label: '매우 반대', emoji: '❌❌' }
];

// 점수 계산 함수
function calculateScore(questionId, answerValue) {
  const question = questions.find(q => q.id === questionId);
  if (!question) return 0;
  
  // 중립(3)은 항상 0점
  if (answerValue === 3) return 0;
  
  if (question.scoring === 'left') {
    // 좌파 성향 질문: 동의할수록 음수(좌파)
    // ① 매우 동의 = -2, ② 동의 = -1, ③ 중립 = 0, ④ 반대 = +1, ⑤ 매우 반대 = +2
    switch(answerValue) {
      case 1: return -2;
      case 2: return -1;
      case 4: return 1;
      case 5: return 2;
      default: return 0;
    }
  } else {
    // 우파 성향 질문: 동의할수록 양수(우파)
    // ① 매우 동의 = +2, ② 동의 = +1, ③ 중립 = 0, ④ 반대 = -1, ⑤ 매우 반대 = -2
    switch(answerValue) {
      case 1: return 2;
      case 2: return 1;
      case 4: return -1;
      case 5: return -2;
      default: return 0;
    }
  }
}

// 차원별 카테고리 정보
const dimensionInfo = {
  economic: {
    name: '경제 정책',
    icon: '💰',
    description: '복지, 세금, 규제, 노동'
  },
  social: {
    name: '사회·문화',
    icon: '🌈',
    description: '가치관, 환경, 다양성'
  },
  security: {
    name: '안보·외교',
    icon: '🛡️',
    description: '대북정책, 동맹, 국방'
  },
  democracy: {
    name: '권력·민주주의',
    icon: '⚖️',
    description: '권위, 자유, 민주주의'
  }
};
