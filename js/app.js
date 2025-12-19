// 정치 성향 테스트 애플리케이션
class PoliticalTest {
  constructor() {
    this.currentQuestion = 0;
    this.answers = {}; // {questionId: answerValue}
    this.scores = {
      total: 0,
      economic: 0,
      social: 0,
      security: 0,
      democracy: 0
    };
    
    this.init();
  }
  
  init() {
    this.showStartScreen();
    this.setupEventListeners();
  }
  
  setupEventListeners() {
    const startBtn = document.getElementById('start-btn');
    const prevBtn = document.getElementById('prev-btn');
    const restartBtn = document.getElementById('restart-btn');
    const shareBtn = document.getElementById('share-btn');
    
    if (startBtn) startBtn.addEventListener('click', () => this.startTest());
    if (prevBtn) prevBtn.addEventListener('click', () => this.previousQuestion());
    if (restartBtn) restartBtn.addEventListener('click', () => this.restart());
    if (shareBtn) shareBtn.addEventListener('click', () => this.shareResult());
  }
  
  showStartScreen() {
    document.getElementById('start-screen').style.display = 'block';
    document.getElementById('test-screen').style.display = 'none';
    document.getElementById('result-screen').style.display = 'none';
  }
  
  startTest() {
    this.currentQuestion = 0;
    this.answers = {};
    this.scores = {
      total: 0,
      economic: 0,
      social: 0,
      security: 0,
      democracy: 0
    };
    
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('test-screen').style.display = 'block';
    document.getElementById('result-screen').style.display = 'none';
    
    this.displayQuestion();
  }
  
  displayQuestion() {
    const question = questions[this.currentQuestion];
    const progress = ((this.currentQuestion + 1) / questions.length) * 100;
    
    // 진행률 업데이트
    document.getElementById('progress-bar').style.width = `${progress}%`;
    document.getElementById('progress-text').textContent = 
      `${this.currentQuestion + 1} / ${questions.length}`;
    
    // 질문 표시
    document.getElementById('question-category').textContent = 
      `${question.icon} ${question.category}`;
    document.getElementById('question-text').textContent = question.text;
    
    // 답변 옵션 표시
    const answersContainer = document.getElementById('answers-container');
    answersContainer.innerHTML = '';
    
    answerOptions.forEach(option => {
      const button = document.createElement('button');
      button.className = 'answer-btn';
      button.innerHTML = `
        <span class="answer-emoji">${option.emoji}</span>
        <span class="answer-label">${option.label}</span>
      `;
      
      // 이전에 선택한 답변이 있으면 하이라이트
      if (this.answers[question.id] === option.value) {
        button.classList.add('selected');
      }
      
      button.addEventListener('click', () => this.selectAnswer(option.value));
      answersContainer.appendChild(button);
    });
    
    // 이전 버튼 상태
    document.getElementById('prev-btn').disabled = this.currentQuestion === 0;
  }
  
  selectAnswer(value) {
    const question = questions[this.currentQuestion];
    this.answers[question.id] = value;
    
    // 선택 시각 효과
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach(btn => btn.classList.remove('selected'));
    event.target.closest('.answer-btn').classList.add('selected');
    
    // 잠시 후 다음 질문으로
    setTimeout(() => {
      this.nextQuestion();
    }, 300);
  }
  
  nextQuestion() {
    if (this.currentQuestion < questions.length - 1) {
      this.currentQuestion++;
      this.displayQuestion();
    } else {
      this.calculateResults();
      this.showResults();
    }
  }
  
  previousQuestion() {
    if (this.currentQuestion > 0) {
      this.currentQuestion--;
      this.displayQuestion();
    }
  }
  
  calculateResults() {
    // 모든 점수 초기화
    this.scores = {
      total: 0,
      economic: 0,
      social: 0,
      security: 0,
      democracy: 0
    };
    
    // 각 답변에 대해 점수 계산
    Object.entries(this.answers).forEach(([questionId, answerValue]) => {
      const qId = parseInt(questionId);
      const score = calculateScore(qId, answerValue);
      const question = questions.find(q => q.id === qId);
      
      // 총점 누적
      this.scores.total += score;
      
      // 차원별 점수 누적
      if (question) {
        this.scores[question.dimension] += score;
      }
    });
    
    console.log('계산된 점수:', this.scores);
    console.log('답변 내역:', this.answers);
  }
  
  showResults() {
    document.getElementById('test-screen').style.display = 'none';
    document.getElementById('result-screen').style.display = 'block';
    
    // 결과 유형 결정
    const resultType = this.getResultType(this.scores.total);
    
    // 결과 표시
    document.getElementById('result-type').textContent = resultType.name;
    document.getElementById('result-description').textContent = resultType.description;
    document.getElementById('total-score').textContent = this.scores.total;
    
    // 점수 색상
    const scoreElement = document.getElementById('total-score');
    if (this.scores.total < -10) {
      scoreElement.style.color = '#e74c3c';
    } else if (this.scores.total > 10) {
      scoreElement.style.color = '#3498db';
    } else {
      scoreElement.style.color = '#9b59b6';
    }
    
    // 차원별 점수 표시
    this.displayDimensionScores();
    
    // 선택한 답변 표시
    this.displayAnswerReview();
    
    // 차트 그리기
    setTimeout(() => {
      this.drawCharts();
    }, 100);
  }
  
  getResultType(totalScore) {
    if (totalScore <= -25) {
      return {
        name: '진보 좌파',
        description: '평등과 사회 정의를 매우 중시하며, 적극적인 정부 개입과 복지 확대를 지지합니다. 사회적 약자 보호와 인권 신장에 높은 가치를 두며, 대북 협력과 평화 공존을 추구합니다. 권위보다는 민주적 가치와 시민 참여를 강조합니다.',
        color: '#e74c3c'
      };
    } else if (totalScore <= -10) {
      return {
        name: '온건 진보',
        description: '평등과 복지를 중시하지만 현실적이고 점진적인 개혁을 선호합니다. 정부의 역할이 중요하다고 보지만 시장의 효율성도 인정합니다. 사회적 다양성을 존중하며, 대북 정책에서 대화를 우선시하되 안보도 중요하게 여깁니다.',
        color: '#e67e22'
      };
    } else if (totalScore <= 9) {
      return {
        name: '중도',
        description: '좌우 이념보다는 상황에 따른 실용적 접근을 선호합니다. 시장과 정부의 균형, 자유와 평등의 조화를 추구합니다. 극단적 입장보다는 타협과 대화를 중시하며, 정책별로 유연한 판단을 합니다.',
        color: '#9b59b6'
      };
    } else if (totalScore <= 24) {
      return {
        name: '온건 보수',
        description: '시장 경제와 자유를 중시하지만 사회적 안전망의 필요성도 인정합니다. 전통적 가치를 존중하되 점진적 변화는 수용합니다. 한미동맹과 안보를 중시하며, 법과 질서를 강조하지만 민주적 절차도 중요하게 여깁니다.',
        color: '#3498db'
      };
    } else {
      return {
        name: '보수 우파',
        description: '자유 시장과 개인의 자유를 최우선 가치로 여깁니다. 작은 정부와 낮은 세금을 선호하며, 전통적 가치와 질서를 매우 중시합니다. 강력한 국방과 한미동맹을 지지하며, 대북 정책에서 원칙과 압박을 강조합니다.',
        color: '#2980b9'
      };
    }
  }
  
  displayDimensionScores() {
    const dimensions = ['economic', 'social', 'security', 'democracy'];
    const container = document.getElementById('dimension-scores');
    container.innerHTML = '';
    
    dimensions.forEach(dim => {
      const info = dimensionInfo[dim];
      const score = this.scores[dim];
      const maxScore = 12; // 각 차원당 6문항 × 2점
      const percentage = ((score + maxScore) / (maxScore * 2)) * 100;
      
      const dimElement = document.createElement('div');
      dimElement.className = 'dimension-item';
      dimElement.innerHTML = `
        <div class="dimension-header">
          <span class="dimension-icon">${info.icon}</span>
          <span class="dimension-name">${info.name}</span>
          <span class="dimension-score">${score > 0 ? '+' : ''}${score}</span>
        </div>
        <div class="dimension-bar">
          <div class="dimension-bar-fill" style="width: ${percentage}%; background: ${this.getScoreColor(score)}"></div>
        </div>
        <div class="dimension-desc">${info.description}</div>
      `;
      container.appendChild(dimElement);
    });
  }
  
  displayAnswerReview() {
    const container = document.getElementById('answer-review');
    container.innerHTML = '<h3>📋 나의 답변 내역</h3>';
    
    questions.forEach(question => {
      const answerValue = this.answers[question.id];
      const answerOption = answerOptions.find(opt => opt.value === answerValue);
      const score = calculateScore(question.id, answerValue);
      
      const reviewItem = document.createElement('div');
      reviewItem.className = 'review-item';
      reviewItem.innerHTML = `
        <div class="review-question">
          <span class="review-icon">${question.icon}</span>
          <span class="review-category">${question.category}</span>
          <span class="review-number">Q${question.id}</span>
        </div>
        <div class="review-text">${question.text}</div>
        <div class="review-answer">
          <span class="review-answer-label">${answerOption ? answerOption.emoji + ' ' + answerOption.label : '미응답'}</span>
          <span class="review-score" style="color: ${this.getScoreColor(score)}">${score > 0 ? '+' : ''}${score}점</span>
        </div>
      `;
      container.appendChild(reviewItem);
    });
  }
  
  getScoreColor(score) {
    if (score < -1) return '#e74c3c'; // 좌파 - 빨강
    if (score > 1) return '#3498db'; // 우파 - 파랑
    return '#95a5a6'; // 중립 - 회색
  }
  
  drawCharts() {
    this.drawCompassChart();
    this.drawRadarChart();
    this.drawBarChart();
  }
  
  drawCompassChart() {
    const canvas = document.getElementById('compass-chart');
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    
    // 배경 지우기
    ctx.clearRect(0, 0, width, height);
    
    // 사분면 배경
    ctx.fillStyle = 'rgba(231, 76, 60, 0.1)'; // 좌상 - 진보권위
    ctx.fillRect(0, 0, centerX, centerY);
    
    ctx.fillStyle = 'rgba(231, 76, 60, 0.15)'; // 좌하 - 진보자유
    ctx.fillRect(0, centerY, centerX, centerY);
    
    ctx.fillStyle = 'rgba(52, 152, 219, 0.1)'; // 우상 - 보수권위
    ctx.fillRect(centerX, 0, centerX, centerY);
    
    ctx.fillStyle = 'rgba(52, 152, 219, 0.15)'; // 우하 - 보수자유
    ctx.fillRect(centerX, centerY, centerX, centerY);
    
    // 축 그리기
    ctx.strokeStyle = '#34495e';
    ctx.lineWidth = 2;
    
    // X축 (경제)
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.stroke();
    
    // Y축 (사회/권력)
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.stroke();
    
    // 레이블
    ctx.fillStyle = '#2c3e50';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    
    ctx.fillText('좌파', 30, centerY - 10);
    ctx.fillText('우파', width - 30, centerY - 10);
    ctx.fillText('권위', centerX, 20);
    ctx.fillText('자유', centerX, height - 10);
    
    // 점수를 좌표로 변환
    const economicScore = this.scores.economic + this.scores.social;
    const authScore = this.scores.security + this.scores.democracy;
    
    // 정규화 (-24 ~ 24 범위를 캔버스 크기로)
    const maxScore = 24;
    const x = centerX + (economicScore / maxScore) * (centerX - 40);
    const y = centerY + (authScore / maxScore) * (centerY - 40);
    
    // 십자선
    ctx.strokeStyle = 'rgba(149, 165, 166, 0.5)';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
    
    ctx.setLineDash([]);
    
    // 사용자 위치 표시
    ctx.fillStyle = this.getResultType(this.scores.total).color;
    ctx.beginPath();
    ctx.arc(x, y, 12, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // 좌표 표시
    ctx.fillStyle = '#2c3e50';
    ctx.font = '12px Arial';
    ctx.fillText(`(${economicScore.toFixed(0)}, ${authScore.toFixed(0)})`, x, y + 30);
  }
  
  drawRadarChart() {
    const canvas = document.getElementById('radar-chart');
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 40;
    
    ctx.clearRect(0, 0, width, height);
    
    const dimensions = ['economic', 'social', 'security', 'democracy'];
    const labels = ['경제', '사회', '안보', '민주'];
    const angleStep = (Math.PI * 2) / dimensions.length;
    
    // 배경 원 그리기
    ctx.strokeStyle = '#ecf0f1';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 5; i++) {
      ctx.beginPath();
      ctx.arc(centerX, centerY, (radius / 5) * i, 0, Math.PI * 2);
      ctx.stroke();
    }
    
    // 축 그리기
    ctx.strokeStyle = '#bdc3c7';
    ctx.lineWidth = 1;
    
    dimensions.forEach((_, index) => {
      const angle = angleStep * index - Math.PI / 2;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(x, y);
      ctx.stroke();
      
      // 레이블
      const labelX = centerX + Math.cos(angle) * (radius + 20);
      const labelY = centerY + Math.sin(angle) * (radius + 20);
      
      ctx.fillStyle = '#2c3e50';
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(labels[index], labelX, labelY);
    });
    
    // 데이터 폴리곤 그리기
    ctx.beginPath();
    dimensions.forEach((dim, index) => {
      const score = this.scores[dim];
      const maxScore = 12;
      const normalizedScore = (score + maxScore) / (maxScore * 2); // 0-1 범위로 정규화
      const angle = angleStep * index - Math.PI / 2;
      const distance = normalizedScore * radius;
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance;
      
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.closePath();
    
    ctx.fillStyle = this.getResultType(this.scores.total).color + '40';
    ctx.fill();
    
    ctx.strokeStyle = this.getResultType(this.scores.total).color;
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // 점 그리기
    dimensions.forEach((dim, index) => {
      const score = this.scores[dim];
      const maxScore = 12;
      const normalizedScore = (score + maxScore) / (maxScore * 2);
      const angle = angleStep * index - Math.PI / 2;
      const distance = normalizedScore * radius;
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance;
      
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = this.getResultType(this.scores.total).color;
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  }
  
  drawBarChart() {
    const canvas = document.getElementById('bar-chart');
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    ctx.clearRect(0, 0, width, height);
    
    const dimensions = ['economic', 'social', 'security', 'democracy'];
    const labels = ['경제', '사회·문화', '안보·외교', '권력·민주'];
    const barHeight = 40;
    const barSpacing = 60;
    const maxScore = 12;
    const startY = 30;
    
    dimensions.forEach((dim, index) => {
      const score = this.scores[dim];
      const y = startY + index * barSpacing;
      
      // 배경 바
      ctx.fillStyle = '#ecf0f1';
      ctx.fillRect(120, y, width - 140, barHeight);
      
      // 중앙선
      const centerX = 120 + (width - 140) / 2;
      ctx.strokeStyle = '#95a5a6';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX, y);
      ctx.lineTo(centerX, y + barHeight);
      ctx.stroke();
      
      // 점수 바
      const barWidth = Math.abs(score) / maxScore * ((width - 140) / 2);
      let barX = centerX;
      let barColor = this.getScoreColor(score);
      
      if (score < 0) {
        barX = centerX - barWidth;
      }
      
      ctx.fillStyle = barColor;
      ctx.fillRect(barX, y, barWidth, barHeight);
      
      // 레이블
      ctx.fillStyle = '#2c3e50';
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(labels[index], 110, y + barHeight / 2);
      
      // 점수 표시
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 16px Arial';
      const scoreX = score < 0 ? barX + barWidth / 2 : centerX + barWidth / 2;
      ctx.fillText(`${score > 0 ? '+' : ''}${score}`, scoreX, y + barHeight / 2);
    });
    
    // 범례
    ctx.fillStyle = '#7f8c8d';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('← 좌파', 150, height - 10);
    ctx.fillText('우파 →', width - 50, height - 10);
  }
  
  restart() {
    this.showStartScreen();
  }
  
  shareResult() {
    const resultType = this.getResultType(this.scores.total);
    const text = `나의 정치 성향 테스트 결과: ${resultType.name} (${this.scores.total}점)\n\n` +
                 `💰 경제: ${this.scores.economic > 0 ? '+' : ''}${this.scores.economic}\n` +
                 `🌈 사회: ${this.scores.social > 0 ? '+' : ''}${this.scores.social}\n` +
                 `🛡️ 안보: ${this.scores.security > 0 ? '+' : ''}${this.scores.security}\n` +
                 `⚖️ 민주: ${this.scores.democracy > 0 ? '+' : ''}${this.scores.democracy}`;
    
    if (navigator.share) {
      navigator.share({
        title: '정치 성향 테스트 결과',
        text: text
      }).catch(err => console.log('공유 실패:', err));
    } else {
      // 클립보드에 복사
      navigator.clipboard.writeText(text).then(() => {
        alert('결과가 클립보드에 복사되었습니다!');
      }).catch(err => {
        console.log('복사 실패:', err);
      });
    }
  }
}

// 페이지 로드 시 앱 시작
document.addEventListener('DOMContentLoaded', () => {
  new PoliticalTest();
});
