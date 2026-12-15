/* =========================================================
   겨울방학 사전 생활교육 데이터
   - 다음 학년도·여름방학에는 이 파일만 고치면 됩니다.
   - grade 값: "low"(저학년) | "mid"(중학년) | "high"(고학년) | "midhigh"(중·고학년) | "all"(전 학년) | "none"(대상 미지정)
   - titleVerified: true  = 유튜브 실제 영상 제목을 확인해 넣은 것
                    false = 제목을 확인하지 못해 교육 주제에 맞춘 안내용 제목
   - note: 카드에 따로 보여 줄 안내(예: "5분까지 시청")
   ========================================================= */
window.EDU_DATA = {
  meta: {
    title: "안전하고 행복한 겨울방학",
    subtitle: "2026학년도 거학초등학교 겨울방학 사전 생활교육",
    guide: "하루 10분, 안전한 겨울방학을 함께 준비해요!",
    storageKey: "geohak-winter-2026-v1",
    summaryCount: 4 // 핵심 지도 내용을 처음에 몇 줄까지 보여 줄지
  },

  /* 상담·신고 전화 (2026년 12월 공식 안내 확인)
     - 자살예방 상담전화는 2024년 1월부터 1393 등에서 109로 통합 */
  hotlines: {
    emergency: { num: "112 · 119", label: "위급할 때 경찰·소방" },
    school:    { num: "117",       label: "학교폭력 신고·상담 (문자 #0117)" },
    youth:     { num: "1388",      label: "청소년상담 (24시간)" },
    life:      { num: "109",       label: "자살예방 상담전화 (24시간)" }
  },

  /* 확인퀴즈: 메인 화면의 '확인퀴즈' 탭에서 새 탭으로 열림 */
  quiz: {
    title: "겨울방학 안전교육 확인퀴즈",
    url: "https://quiz.zep.us/play/L4lxed",
    studentUrl: "https://quiz.zep.us/play/L4lxed", // 학생 입장용 QR 코드에 담을 주소 (비우면 url 사용)
    desc: "5일 동안 배운 겨울방학 생활교육 내용을 퀴즈로 확인해요.",
    service: "ZEP QUIZ"
  },

  days: [
    {
      id: "d1",
      date: "2026-12-21",
      label: "12월 21일",
      weekday: "월",
      icon: "manners",
      short: "예절 생활 · 유괴·실종 예방",
      title: "예절 생활, 유괴·실종 예방교육",
      points: [
        "고운 말씨 사용하기",
        "웃어른께 인사하기",
        "외출할 때 보호자에게 알리기",
        "낯선 사람이 따라오라고 할 때 거절하기",
        "친구와 약속 지키기",
        "공공장소에서 질서와 예절 지키기",
        "보호자의 연락처 기억하기",
        "혼자 있을 때 함부로 문을 열어 주지 않기",
        "길을 잃었을 때 안전한 장소에서 도움 요청하기",
        "스스로 할 수 있는 일은 스스로 하기"
      ],
      groups: [
        {
          name: "예절 생활",
          videos: [
            { id: "RhCszbWux_g", titleVerified: true,
              title: "[모두모두쇼] 모두모두 퀴즈쇼 5화 | 공공장소예절",
              grade: "all", desc: "공공장소에서 지켜야 할 예절을 퀴즈로 함께 풀어 봐요." }
          ]
        },
        {
          name: "유괴·실종 예방",
          videos: [
            { id: "0pLFwMC6nBw", titleVerified: true,
              title: "[초록우산 어린이재단] 영유아 실종예방교육을 위한 애니메이션(유괴편: 따라가면 안돼요!)",
              grade: "all", desc: "낯선 사람이 데려가려 할 때 따라가지 않는 방법을 애니메이션으로 배워요." },
            { id: "2X-RyJYG_jo", titleVerified: true,
              title: "[방학 중 생활안전] 02. 납치유괴예방교육(동동이와 송송이의 슬기로운 방학생활)",
              grade: "all", desc: "방학 중 납치·유괴를 예방하는 방법을 알아봐요." }
          ]
        }
      ],
      questions: [
        "낯선 사람이 함께 가자고 하면 어떻게 해야 할까요?",
        "사람이 많은 곳에서 보호자를 잃어버리면 어떻게 해야 할까요?"
      ],
      hotlines: ["emergency"]
    },

    {
      id: "d2",
      date: "2026-12-22",
      label: "12월 22일",
      weekday: "화",
      icon: "winter",
      short: "건강생활 · 한파 대비 · 화재 안전",
      title: "건강생활, 한파 대비, 화재 안전",
      points: [
        "손 씻기와 양치질 등 개인위생 지키기",
        "장갑, 모자, 방한복 착용하기",
        "난방기구 주변에 불에 타기 쉬운 물건 두지 않기",
        "화재 발생 시 안전한 대피로로 대피하고 119에 신고하기",
        "규칙적으로 운동하고 생활하기",
        "식중독과 감염병 예방하기",
        "빙판길에서 조심하기",
        "한파 특보를 확인하고 야외활동 줄이기",
        "사용하지 않는 난방기구의 전원 끄기",
        "대피가 어려우면 안전한 곳에서 구조 요청하기"
      ],
      groups: [
        {
          name: "건강생활 · 겨울철 안전",
          videos: [
            { id: "Omf1gpZc85A", titleVerified: true,
              title: "펑~ 펑~ 눈이옵니다! 눈 오는 겨울 안전하게 보내는 방법은?│눈 오는 날 안전/화상 사고 예방",
              grade: "low", desc: "눈 오는 날 안전과 겨울철 화상 사고 예방을 알아봐요." },
            { id: "rkS3tm2Lps0", titleVerified: true,
              title: "겨울철 안전 Top6 + 겨울 안전송까지!! | 어린이가 꼭 알아야 할 겨울안전수칙",
              grade: "all", desc: "어린이가 꼭 알아야 할 겨울철 안전수칙을 노래와 함께 익혀요." },
            { id: "6URfl_P8Nd4", titleVerified: true,
              title: "겨울철 필수 안전교육(빙판길 낙상, 핫팩 저온화상, 동상)ㅣ12월 1주 주간 학교안전 통신문",
              grade: "all", desc: "빙판길 낙상, 핫팩 저온화상, 동상을 예방하는 방법을 알아봐요." }
          ]
        },
        {
          name: "한파 대비",
          videos: [
            { id: "sENaZZx1sIM", titleVerified: true,
              title: "기습 한파 주의! 겨울철 한파 대비 방법은?",
              grade: "all", desc: "한파 특보가 내려졌을 때의 행동요령을 알아봐요." }
          ]
        },
        {
          name: "화재 안전",
          videos: [
            { id: "jou3Oz-T0W0", titleVerified: true,
              title: "\"Winter is coming! 겨울철화재가 얼마나 무서운지 넌 아무것도 몰라~\" 온라인 소방안전교육 8편 (겨울철화재편)",
              grade: "all", desc: "겨울철 화재 예방과 불이 났을 때 대피하는 방법을 배워요." }
          ]
        }
      ],
      questions: [
        "겨울철 난방기구를 사용할 때 무엇을 조심해야 할까요?",
        "한파 특보가 발표되면 어떻게 행동해야 할까요?"
      ],
      hotlines: ["emergency"]
    },

    {
      id: "d3",
      date: "2026-12-23",
      label: "12월 23일",
      weekday: "수",
      icon: "traffic",
      short: "안전생활 · 사이버폭력 예방",
      title: "안전생활 및 사이버폭력 예방교육",
      points: [
        "교통신호와 교통안전규칙 지키기",
        "위험한 장소나 얼어 있는 계곡 등에 가까이 가지 않기",
        "친구의 사진이나 영상을 허락 없이 촬영하거나 올리지 않기",
        "사이버폭력 피해를 입었을 때 어른에게 도움 요청하기",
        "정해진 통학로와 안전한 길로 다니기",
        "자전거 등을 이용할 때 보호 장구 착용하기",
        "인터넷 사용 시간 정하기",
        "개인정보 보호하기",
        "인터넷에서 바른 언어 사용하기"
      ],
      groups: [
        {
          name: "안전생활",
          videos: [
            { id: "gHVpFF6UbiQ", titleVerified: false,
              title: "교통 및 생활안전 관련 영상 ①",
              grade: "all", desc: "겨울철 길을 걸을 때 지켜야 할 교통안전 수칙을 알아봐요." },
            { id: "4XzwZT7W_OQ", titleVerified: true,
              title: "겨울철 안전사고 예방교육",
              grade: "all", desc: "겨울철에 일어나기 쉬운 안전사고와 예방법을 살펴봐요." },
            { id: "yZ-bF8on_DI", titleVerified: true,
              title: "[방학 중 생활안전] 01. 교통안전(동동이와 송송이의 슬기로운 방학생활)",
              grade: "all", desc: "방학 중 지켜야 할 교통안전 수칙을 알아봐요." },
            { id: "sJTbjzjD0j4", titleVerified: true,
              title: "[초등 4~6학년] 교통사고 NO! 보행자 안전수칙! (화면해설)",
              grade: "midhigh", desc: "길을 걸을 때 꼭 지켜야 할 보행자 안전수칙을 알아봐요." }
          ]
        },
        {
          name: "사이버폭력 예방",
          videos: [
            { id: "5Baz_5OMFjc", titleVerified: true,
              title: "사이버 폭력, 가만두지 않겠어!",
              grade: "all", desc: "사이버폭력이 무엇인지 알고, 피해를 입었을 때 도움을 요청해요." },
            { id: "bHCRHMAkRpk", titleVerified: true,
              title: "[안전라이브x도티] 카톡감옥, 방폭, 악플... 사이버 폭력도 명백한 학교폭력입니다! (feat.경찰청)",
              grade: "all", desc: "카톡감옥, 방폭, 악플처럼 사이버 공간에서 일어나는 폭력을 알아봐요." },
            { id: "Fq8oHg5K07Y", titleVerified: true,
              title: "(초등 5편) 재밌게 배우는 학생안전 프로젝트 - 사이버 폭력 예방",
              grade: "all", desc: "사이버 폭력이 무엇인지 알고 예방하는 방법을 배워요." },
            { id: "XLJ5WgKlxdU", titleVerified: true,
              title: "[웹뮤지컬] 안전한 디지털 세상을 부탁해 - 쉬는 시간 10분 동안에 일어난 일",
              grade: "low", desc: "온라인에서 생길 수 있는 위험한 상황과 대처법을 웹뮤지컬로 알아봐요." },
            { id: "AYCbdUz_T2A", titleVerified: true,
              title: "[웹뮤지컬] 안전한 디지털 세상을 부탁해 - 인싸가 되고 싶어",
              grade: "high", desc: "디지털 공간에서 나와 친구를 지키는 방법을 웹뮤지컬로 생각해 봐요." }
          ]
        }
      ],
      questions: [
        "겨울철 밖에서 놀 때 피해야 할 위험한 장소는 어디일까요?",
        "친구의 사진을 인터넷에 올리기 전에 무엇을 해야 할까요?"
      ],
      hotlines: ["school", "youth"]
    },

    {
      id: "d4",
      date: "2026-12-24",
      label: "12월 24일",
      weekday: "목",
      icon: "shield",
      short: "폭력 예방 · 게임중독 예방 · 인터넷 사용",
      title: "학교폭력·가정폭력·성폭력 및 게임중독 예방, 인터넷 사용교육",
      points: [
        "친구를 놀리거나 괴롭히지 않기",
        "자신과 다른 사람의 몸을 소중히 여기기",
        "불편하거나 위험한 상황에서는 믿을 수 있는 어른에게 알리기",
        "게임 이용 시간을 보호자와 정하기",
        "다른 친구를 따돌리지 않기",
        "도박성 오락에 참여하지 않기",
        "인터넷 사용 예절 지키기",
        "개인정보를 다른 사람에게 함부로 알려 주지 않기"
      ],
      /* 가정폭력 예방: 원본 자료에 지정 영상이 없어 영상은 추가하지 않음 */
      groups: [
        {
          name: "학교폭력 예방",
          videos: [
            { id: "k_-7DyYDo4k", titleVerified: true,
              title: "[존중탐험대 시즌4] EP03. 장난과 폭력은 뭐가 달라?",
              grade: "low", desc: "장난과 폭력의 차이를 알고 친구를 존중하는 방법을 배워요." },
            { id: "KilykubcpmU", titleVerified: false,
              title: "학교폭력 예방 고학년 교육 영상",
              grade: "high", desc: "고학년 학생과 학교폭력 예방에 대해 이야기 나눠요." },
            { id: "FlFtI4ELpkI", titleVerified: true,
              title: "[위헬프] 초등용_학교폭력 예방 콘텐츠_언어폭력편",
              grade: "all", desc: "말로 상처를 주는 언어폭력을 알아보고 바른 말을 써요." },
            { id: "zBv4RhbZGPw", titleVerified: false,
              title: "학교폭력 예방교육 - 신체폭력과 따돌림",
              grade: "all", desc: "신체폭력과 따돌림이 왜 잘못인지 함께 생각해요." }
          ]
        },
        {
          name: "성폭력 예방",
          videos: [
            { id: "tptk8-7iXuc", titleVerified: false,
              title: "성폭력 예방교육 (저학년용 상편)",
              grade: "low", desc: "내 몸의 소중함과 싫다고 말하는 방법을 배워요." },
            { id: "sbC13xcymwY", titleVerified: false,
              title: "성폭력 예방교육 (저학년용 하편)",
              grade: "low", desc: "위험한 상황에서 믿을 수 있는 어른에게 알리는 방법을 배워요." },
            { id: "uH_3jsYFvgs", titleVerified: true,
              title: "(초등학교 고학년용) 성폭력 예방교육",
              grade: "high", desc: "고학년 학생과 함께 보는 성폭력 예방교육 영상이에요." }
          ]
        },
        {
          name: "도박 및 게임중독 예방",
          videos: [
            { id: "Ug-TxyVVP6w", titleVerified: true,
              title: "[방학 중 생활안전] 07. 도박예방교육(동동이와 송송이의 슬기로운 방학생활)",
              grade: "all", desc: "도박성 오락이 왜 위험한지 알아봐요." },
            { id: "gMoWDzkfMcg", titleVerified: false,
              title: "온라인 게임중독 예방교육",
              grade: "all", desc: "게임을 건강하게 즐기기 위한 약속을 생각해요." }
          ]
        },
        {
          name: "인터넷 사용 및 사이버폭력 예방",
          videos: [
            { id: "jfkiGfRqiP4", titleVerified: true,
              title: "어른들은 왜 컴퓨터를 못하게 하는 걸까요?│인터넷 안전/게임중독 예방",
              grade: "low", note: "5분까지 시청",
              desc: "인터넷을 안전하게 사용하는 방법을 알아봐요." },
            { id: "C0ttMX3p5so", titleVerified: false,
              title: "인터넷 사용 예절 교육 (고학년)",
              grade: "high", desc: "인터넷에서 지켜야 할 예절(네티켓)을 알아봐요." },
            { id: "IOsiz2ScKrE", titleVerified: false,
              title: "디지털 예절 교육 영상",
              grade: "all", desc: "온라인에서 서로 존중하는 디지털 예절을 알아봐요." },
            { id: "tJLgLKHz0sA", titleVerified: true,
              title: "[초등편] 웹드라마로 배우는 디지털 미디어 리터러시",
              grade: "all", desc: "웹드라마를 보며 디지털 미디어를 바르게 이용하는 방법을 생각해요." }
          ]
        }
      ],
      questions: [
        "친구가 다른 친구를 괴롭히는 모습을 보면 어떻게 해야 할까요?",
        "게임을 건강하게 즐기려면 어떤 약속이 필요할까요?"
      ],
      hotlines: ["school", "youth", "emergency"]
    },

    {
      id: "d5",
      date: "2026-12-28",
      label: "12월 28일",
      weekday: "월",
      icon: "plan",
      short: "방학생활계획 · 생명존중",
      title: "방학생활계획 및 생명존중·자살예방교육",
      points: [
        "실천할 수 있는 방학 생활계획 세우기",
        "매일 일정한 시간 독서하기",
        "자신과 다른 사람의 생명 소중히 여기기",
        "마음이 힘들 때 혼자 고민하지 않고 믿을 수 있는 어른에게 도움 요청하기",
        "규칙적인 시간에 자고 일어나기",
        "일기 쓰기",
        "취미와 특기 활동하기",
        "부족한 교과목 보충하기"
      ],
      groups: [
        {
          name: "방학생활계획",
          videos: [
            { id: "_7nc3h9ADGo", titleVerified: true,
              title: "1편 - 왜 책을 읽어야 할까요?",
              grade: "all", desc: "방학 동안 꾸준히 책을 읽어야 하는 까닭을 알아봐요." },
            { id: "rkS3tm2Lps0", titleVerified: true,
              title: "겨울철 안전 Top6 + 겨울 안전송까지!! | 어린이가 꼭 알아야 할 겨울안전수칙",
              grade: "all", desc: "겨울방학을 안전하게 보내기 위한 생활 수칙을 다시 한번 정리해요." }
          ]
        },
        {
          name: "생명존중 및 자살예방교육",
          videos: [
            { id: "VAoNrqGBtJ0", titleVerified: false,
              title: "생명존중 교육 (저학년용)",
              grade: "low", desc: "나와 친구의 생명이 얼마나 소중한지 생각해요." },
            { id: "wnpfzWsvJes", titleVerified: true,
              title: "미운오리새끼 - 생명존종/ 자살예방",
              grade: "mid", desc: "이야기를 통해 나를 아끼고 존중하는 마음을 배워요." },
            { id: "x9i9lygz97o", titleVerified: false,
              title: "생명존중 교육 (고학년용)",
              grade: "high", desc: "힘들 때 도움을 요청하는 방법을 함께 이야기해요." },
            { id: "IXjj669xHKU", titleVerified: false,
              title: "생명존중 및 자살예방교육 ①",
              grade: "all", desc: "생명의 소중함을 느끼고 서로 돕는 방법을 알아봐요." },
            { id: "wnpfzWsvJes", titleVerified: true,
              title: "미운오리새끼 - 생명존종/ 자살예방",
              grade: "all", desc: "생명존중 및 자살예방교육 ② 영상이에요." }
          ]
        }
      ],
      questions: [
        "겨울방학 동안 꼭 실천하고 싶은 계획은 무엇인가요?",
        "마음이 힘들 때 누구에게 도움을 요청할 수 있을까요?"
      ],
      hotlines: ["life", "youth"]
    }
  ]
};
