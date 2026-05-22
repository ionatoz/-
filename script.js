const content = document.getElementById("content");

const questions = [
    {
        text: "새로운 사람들과 만나는 자리에서 에너지를 얻는 편이다.",
        answers: [
            { text: "그렇다", type: "E" },
            { text: "아니다", type: "I" }
        ]
    },
    {
        text: "혼자 조용히 시간을 보내야 에너지가 충전된다.",
        answers: [
            { text: "그렇다", type: "I" },
            { text: "아니다", type: "E" }
        ]
    },
    {
        text: "여럿이 함께하는 활동이 혼자 하는 활동보다 편하다.",
        answers: [
            { text: "그렇다", type: "E" },
            { text: "아니다", type: "I" }
        ]
    },
    {
        text: "설명할 때 실제 경험이나 구체적인 예시를 중요하게 생각한다.",
        answers: [
            { text: "그렇다", type: "S" },
            { text: "아니다", type: "N" }
        ]
    },
    {
        text: "새로운 아이디어나 가능성을 상상하는 것을 좋아한다.",
        answers: [
            { text: "그렇다", type: "N" },
            { text: "아니다", type: "S" }
        ]
    },
    {
        text: "현실적으로 바로 적용할 수 있는 정보가 더 중요하다고 느낀다.",
        answers: [
            { text: "그렇다", type: "S" },
            { text: "아니다", type: "N" }
        ]
    },
    {
        text: "결정을 내릴 때 감정보다 논리와 기준을 더 중요하게 생각한다.",
        answers: [
            { text: "그렇다", type: "T" },
            { text: "아니다", type: "F" }
        ]
    },
    {
        text: "상대방의 기분이나 분위기를 고려해서 결정하는 편이다.",
        answers: [
            { text: "그렇다", type: "F" },
            { text: "아니다", type: "T" }
        ]
    },
    {
        text: "문제를 해결할 때 객관적인 사실과 원인을 먼저 따진다.",
        answers: [
            { text: "그렇다", type: "T" },
            { text: "아니다", type: "F" }
        ]
    },
    {
        text: "계획을 세워두고 그대로 진행하는 것이 마음 편하다.",
        answers: [
            { text: "그렇다", type: "J" },
            { text: "아니다", type: "P" }
        ]
    },
    {
        text: "상황에 따라 유연하게 움직이는 것이 더 편하다.",
        answers: [
            { text: "그렇다", type: "P" },
            { text: "아니다", type: "J" }
        ]
    },
    {
        text: "마감 전에 미리 끝내두어야 마음이 놓인다.",
        answers: [
            { text: "그렇다", type: "J" },
            { text: "아니다", type: "P" }
        ]
    }
];

const resultDescriptions = {
    INTJ: "계획적이고 독립적인 전략가",
    INTP: "논리적이고 호기심이 많은 탐구자",
    ENTJ: "목표 지향적이고 리더십이 강한 지휘관",
    ENTP: "아이디어가 많고 토론을 즐기는 발명가",
    INFJ: "깊이 있는 통찰과 신념을 가진 조언자",
    INFP: "가치와 의미를 중요하게 생각하는 이상주의자",
    ENFJ: "사람들을 이끌고 돕는 데 능한 선도자",
    ENFP: "열정적이고 창의적인 에너지 넘치는 유형",
    ISTJ: "책임감 있고 꼼꼼한 현실주의자",
    ISFJ: "성실하고 배려심 깊은 수호자",
    ESTJ: "체계적이고 실행력이 강한 관리자",
    ESFJ: "사교적이고 주변을 잘 챙기는 친화적인 유형",
    ISTP: "문제를 분석하고 해결하는 데 능한 장인",
    ISFP: "감각적이고 온화한 예술가",
    ESTP: "활동적이고 현실 감각이 좋은 모험가",
    ESFP: "밝고 즐거운 분위기를 만드는 엔터테이너"
};

let currentQuestionIndex = 0;

let scores = {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0
};

/* 페이지 이동 */
function showPage(page) {
    if (page === "home") {
        showHomePage();
    } else if (page === "test") {
        showTestPage();
    } else if (page === "types") {
        showTypesPage();
    } else if (page === "profile") {
        showProfilePage();
    }
}

/* 홈 */
function showHomePage() {
    content.innerHTML = `
    <section class="home-hero">

      <h2 class="hero-title">
        나의 MBTI는?
      </h2>

      <p class="hero-text">
        12개의 질문을 통해 자신의 MBTI를 알아보세요!<br>
        옴총나게 정확합니다 ㄷㄷ
      </p>

      <div class="hero-button-group">
        <button onclick="showPage('test')" class="main-button">
          테스트 시작하기
        </button>

        <button onclick="showPage('types')" class="sub-button">
          유형 소개 보기
        </button>
      </div>

    </section>

    <h3 class="section-title">- 테스트 소개 -</h3>

    <section class="home-info-grid">

    <div class="info-card">
        <h3>MBTI가 뭔데?</h3>
        <p>
          사람의 성격 경향을 16가지 유형으로 나누는 성격 검사입니다.<br>
          과연 나는 어떤 유형일까?!
        </p>
      </div>

      <div class="info-card">
        <h3>12개의 질문</h3>
        <p>
          총 12개의 다양한 질문들이 준비되어 있습니다.<br>
          자신의 상황에 대입하여 답변해보세요!
        </p>
      </div>

      <div class="info-card">
        <h3>16개의 유형</h3>
        <p>
          MBTI 각 유형의 특징을 확인 할 수 있습니다.<br>
          자신의 유형 외 다른 유형도 확인해보세요!
        </p>
      </div>

    </section>
  `;
}

/* 테스트하기 */
function showTestPage() {
    currentQuestionIndex = 0;
    resetScores();
    showQuestion();
}

function resetScores() {
    scores = {
        E: 0,
        I: 0,
        S: 0,
        N: 0,
        T: 0,
        F: 0,
        J: 0,
        P: 0
    };
}

function showQuestion() {
    const question = questions[currentQuestionIndex];

    content.innerHTML = `

    <div class="card">
      <p class="progress">
        Question ${currentQuestionIndex + 1} / ${questions.length}
      </p>

      <h3>${question.text}</h3>

      <div class="answer-area">
        <button onclick="selectAnswer('${question.answers[0].type}')">
          ${question.answers[0].text}
        </button>

        <button onclick="selectAnswer('${question.answers[1].type}')">
          ${question.answers[1].text}
        </button>
      </div>
    </div>
  `;
}

function selectAnswer(type) {
    scores[type]++;

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const result =
        (scores.E > scores.I ? "E" : "I") +
        (scores.S > scores.N ? "S" : "N") +
        (scores.T > scores.F ? "T" : "F") +
        (scores.J > scores.P ? "J" : "P");

    content.innerHTML = `
    <h2 class="page-title">테스트 결과</h2>

    <div class="card result-card">
      <p>당신의 MBTI 유형은...</p>
      <h1>${result}</h1>
      <p>${resultDescriptions[result]}</p>

      <button onclick="showPage('test')">다시 테스트하기</button>
      <button onclick="showPage('types')">유형 소개 보기</button>
    </div>
  `;
}

/* 유형소개 */
function showTypesPage() {
    const mbtiTypes = [
        "INTJ", "INTP", "ENTJ", "ENTP",
        "INFJ", "INFP", "ENFJ", "ENFP",
        "ISTJ", "ISFJ", "ESTJ", "ESFJ",
        "ISTP", "ISFP", "ESTP", "ESFP"
    ];

    let html = `
        <p class="page-desc">
            <br><br>
            각 카드를 통해 MBTI의 16개 유형을 알아봅시다!
        </p>

        <div class="type-grid">
    `;

    mbtiTypes.forEach(type => {
        html += `
            <div class="type-card">
                <h4>${type}</h4>
                <p>${resultDescriptions[type]}</p>
            </div>
        `;
    });

    html += `
        </div>
    `;

    content.innerHTML = html;
}

/* 제작자 */
function showProfilePage() {
    content.innerHTML = `
    <h2 class="page-title">Profile</h2>

    <div class="profile-card">
      <div class="profile-image-box">
        <img src="profile.png" alt="이선영 프로필 이미지" class="profile-image">
      </div>

      <div class="profile-info">
        <h3>이선영</h3>

        <p>
          안녕하세요! 강원대학교 컴퓨터공학과 2학년 재학중인 이선영입니다.<br>
          기말과제로 MBTI 테스트 홈페이지를 만들어보았습니다.<br>
          자신의 성격유형을 자유롭게 테스트 해보세용!
        </p>

        <a class="mail-button" href="mailto:sy202513938@gmail.com">
          메일 보내기
        </a>
      </div>
    </div>
  `;
}

showPage("home");