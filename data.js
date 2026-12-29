// 가상의 예시 데이터입니다. 실제 인물·장소와 관계없습니다.
window.DIARY_DATA = {
 "authors": {
  "a": {
   "name": "하늘",
   "hobby": "자전거 · 페스티벌 · 영화 · 넷플릭스/유튜브"
  },
  "b": {
   "name": "다온",
   "hobby": "다도 · 핫플 탐방 · 공예/전시"
  }
 },
 "events": [
  {
   "id": "e1",
   "title": "교환일기 시작",
   "date": "2026-04-01",
   "repeat": true
  },
  {
   "id": "e2",
   "title": "하늘 생일",
   "date": "2026-06-17",
   "repeat": true
  },
  {
   "id": "e3",
   "title": "다온 생일",
   "date": "2027-01-23",
   "repeat": true
  },
  {
   "id": "e4",
   "title": "새해 해맞이 라이딩",
   "date": "2027-01-01",
   "repeat": false
  }
 ],
 "schedules": [{"id": "p1", "date": "2026-10-24", "endDate": "", "time": "14:00", "who": "both", "title": "골목갤러리 공예전 보기", "memo": "도자 전시 마지막 주", "dday": false}, {"id": "p2", "date": "2026-11-14", "endDate": "", "time": "10:00", "who": "a", "title": "은행잎 길 라이딩", "memo": "", "dday": false}, {"id": "p3", "date": "2026-12-19", "endDate": "2026-12-20", "time": "", "who": "both", "title": "겨울 빛 축제", "memo": "손난로 챙기기", "dday": false}, {"id": "p4", "date": "2026-12-31", "endDate": "", "time": "22:00", "who": "both", "title": "한 해 마무리 다회", "memo": "다온네 집, 보리차", "dday": false}, {"id": "p5", "date": "2027-01-01", "endDate": "", "time": "07:00", "who": "a", "title": "해맞이 라이딩 코스", "memo": "버드나무 다리에서 출발", "dday": false}, {"id": "p6", "date": "2027-01-09", "endDate": "", "time": "15:00", "who": "b", "title": "옥상 찻집 겨울 메뉴 탐방", "memo": "", "dday": false}, {"id": "p7", "date": "2027-01-16", "endDate": "2027-01-17", "time": "", "who": "both", "title": "바닷가 1박 2일 여행", "memo": "툇마루 숙소", "dday": true}, {"id": "p8", "date": "2027-02-06", "endDate": "", "time": "13:00", "who": "b", "title": "흙결 도자기 원데이 클래스", "memo": "", "dday": false}],
 "entries": [
  {
   "id": "s1",
   "author": "a",
   "date": "2026-04-11",
   "time": "16:55",
   "title": "교환일기 첫 장",
   "body": "오늘부터 같이 쓰는 거다. 나는 자전거 탄 얘기랑 본 영화 얘기를 잔뜩 적을 예정이야. 각오해.",
   "tags": [
    "교환일기",
    "시작"
   ],
   "parentId": null,
   "rootId": "s1",
   "image": null,
   "reactions": [
    {
     "author": "b",
     "text": "✨ 잘 부탁해"
    }
   ]
  },
  {
   "id": "s2",
   "author": "b",
   "date": "2026-04-12",
   "time": "18:50",
   "title": "첫 답장",
   "body": "좋아. 나는 차 마신 날이랑 새로 찾은 가게를 적을게. 일기장 냄새가 나는 것 같아.",
   "tags": [
    "교환일기",
    "시작"
   ],
   "parentId": "s1",
   "rootId": "s1",
   "image": null,
   "reactions": []
  },
  {
   "id": "s6",
   "author": "b",
   "date": "2026-04-13",
   "time": "14:58",
   "title": "올해 첫 햇차",
   "body": "첫물 녹차를 우렸어. 물을 한 김 식히니까 단맛이 올라오더라.",
   "tags": [
    "다도",
    "녹차"
   ],
   "parentId": null,
   "rootId": "s6",
   "image": "images/tea.svg",
   "reactions": []
  },
  {
   "id": "s3",
   "author": "a",
   "date": "2026-04-18",
   "time": "16:20",
   "title": "벚꽃길 라이딩",
   "body": "은하천 따라 18km. 꽃잎이 헬멧에 붙어서 집까지 따라왔어.",
   "tags": [
    "자전거",
    "벚꽃"
   ],
   "parentId": null,
   "rootId": "s3",
   "image": "images/bike.svg",
   "reactions": [
    {
     "author": "b",
     "text": "🌸 예쁘다"
    }
   ]
  },
  {
   "id": "s7",
   "author": "a",
   "date": "2026-04-19",
   "time": "21:07",
   "title": "나도 한 잔",
   "body": "나는 급해서 팔팔 끓는 물 부었을 듯. 그래서 쓴가?",
   "tags": [
    "다도",
    "녹차"
   ],
   "parentId": "s6",
   "rootId": "s6",
   "image": null,
   "reactions": []
  },
  {
   "id": "s4",
   "author": "b",
   "date": "2026-04-21",
   "time": "19:39",
   "title": "꽃잎 배달 받음",
   "body": "사진 보니까 나도 걷고 싶다. 다음엔 종점에서 만나. 보온병에 차 담아 갈게.",
   "tags": [
    "자전거",
    "벚꽃"
   ],
   "parentId": "s3",
   "rootId": "s3",
   "image": null,
   "reactions": []
  },
  {
   "id": "s5",
   "author": "a",
   "date": "2026-04-22",
   "time": "08:57",
   "title": "약속 접수",
   "body": "종점은 버드나무 다리야. 쿠키는 내가 살게.",
   "tags": [
    "자전거",
    "벚꽃"
   ],
   "parentId": "s4",
   "rootId": "s3",
   "image": null,
   "reactions": []
  },
  {
   "id": "s13",
   "author": "a",
   "date": "2026-05-01",
   "time": "11:48",
   "title": "강변 봄 페스티벌",
   "body": "버스킹만 다섯 팀 봤어. 다리는 아픈데 귀는 행복해.",
   "tags": [
    "페스티벌",
    "음악"
   ],
   "parentId": null,
   "rootId": "s13",
   "image": "images/festival.svg",
   "reactions": [
    {
     "author": "b",
     "text": "🎶 신나겠다"
    }
   ]
  },
  {
   "id": "s14",
   "author": "b",
   "date": "2026-05-05",
   "time": "21:19",
   "title": "부럽다",
   "body": "다음 페스티벌은 같이 가. 나는 먹거리 부스를 맡을게.",
   "tags": [
    "페스티벌",
    "음악"
   ],
   "parentId": "s13",
   "rootId": "s13",
   "image": null,
   "reactions": []
  },
  {
   "id": "s8",
   "author": "b",
   "date": "2026-05-16",
   "time": "22:03",
   "title": "흙결 공예전",
   "body": "골목갤러리 도자 전시. 금 간 그릇을 금빛으로 이은 작품 앞에서 한참 서 있었어.",
   "tags": [
    "공예",
    "전시",
    "도자기"
   ],
   "parentId": null,
   "rootId": "s8",
   "image": "images/craft.svg",
   "reactions": []
  },
  {
   "id": "s9",
   "author": "a",
   "date": "2026-05-17",
   "time": "13:04",
   "title": "나도 궁금",
   "body": "주말까지 해? 자전거 타고 갈 만한 거리면 같이 보자.",
   "tags": [
    "공예",
    "전시",
    "도자기"
   ],
   "parentId": "s8",
   "rootId": "s8",
   "image": null,
   "reactions": []
  },
  {
   "id": "s11",
   "author": "a",
   "date": "2026-05-18",
   "time": "14:04",
   "title": "심야영화 「종이 비행선」",
   "body": "마지막 10분에 팝콘을 멈췄어. 스포는 참을게.",
   "tags": [
    "영화"
   ],
   "parentId": null,
   "rootId": "s11",
   "image": null,
   "reactions": [
    {
     "author": "b",
     "text": "🎬 나도 볼래"
    }
   ]
  },
  {
   "id": "s10",
   "author": "b",
   "date": "2026-05-21",
   "time": "16:41",
   "title": "일요일까지",
   "body": "언덕이 하나 있는데 너한텐 평지겠지.",
   "tags": [
    "공예",
    "전시",
    "도자기"
   ],
   "parentId": "s9",
   "rootId": "s8",
   "image": null,
   "reactions": []
  },
  {
   "id": "s12",
   "author": "b",
   "date": "2026-05-23",
   "time": "15:19",
   "title": "예고편 봤어",
   "body": "색감이 내 취향이더라. 보고 나서 차 마시면서 얘기하자.",
   "tags": [
    "영화"
   ],
   "parentId": "s11",
   "rootId": "s11",
   "image": null,
   "reactions": []
  },
  {
   "id": "s15",
   "author": "b",
   "date": "2026-06-13",
   "time": "19:19",
   "title": "지붕 위 찻집 발견",
   "body": "간판도 없는 옥상 찻집. 매실차가 얼음째 나와.",
   "tags": [
    "핫플",
    "카페"
   ],
   "parentId": null,
   "rootId": "s15",
   "image": "images/tea.svg",
   "reactions": []
  },
  {
   "id": "s18",
   "author": "a",
   "date": "2026-06-15",
   "time": "20:00",
   "title": "정주행 실패담",
   "body": "「옥탑의 계절」 1화만 보려다 새벽 4시. 내일의 나에게 미안해.",
   "tags": [
    "넷플릭스",
    "드라마"
   ],
   "parentId": null,
   "rootId": "s18",
   "image": null,
   "reactions": [
    {
     "author": "b",
     "text": "😂 ㅋㅋ"
    }
   ]
  },
  {
   "id": "s16",
   "author": "a",
   "date": "2026-06-15",
   "time": "23:21",
   "title": "위치 공유 요망",
   "body": "거기 자전거 세울 데 있어?",
   "tags": [
    "핫플",
    "카페"
   ],
   "parentId": "s15",
   "rootId": "s15",
   "image": null,
   "reactions": []
  },
  {
   "id": "s17",
   "author": "b",
   "date": "2026-06-16",
   "time": "16:24",
   "title": "난간 옆에 두 대",
   "body": "딱 우리 자리야.",
   "tags": [
    "핫플",
    "카페"
   ],
   "parentId": "s16",
   "rootId": "s15",
   "image": null,
   "reactions": []
  },
  {
   "id": "s19",
   "author": "b",
   "date": "2026-06-16",
   "time": "23:11",
   "title": "어제의 너에게",
   "body": "나는 2화에서 끄는 데 성공했어. 비결은 배터리 방전.",
   "tags": [
    "넷플릭스",
    "드라마"
   ],
   "parentId": "s18",
   "rootId": "s18",
   "image": null,
   "reactions": []
  },
  {
   "id": "s20",
   "author": "b",
   "date": "2026-07-08",
   "time": "14:37",
   "title": "냉침차 실험",
   "body": "밤새 우린 백차. 장마에도 입안이 맑아.",
   "tags": [
    "다도",
    "여름"
   ],
   "parentId": null,
   "rootId": "s20",
   "image": "images/tea.svg",
   "reactions": [
    {
     "author": "a",
     "text": "🍵 마시고 싶다"
    }
   ]
  },
  {
   "id": "s21",
   "author": "a",
   "date": "2026-07-08",
   "time": "19:10",
   "title": "바다까지 62km",
   "body": "엉덩이는 남의 것 같지만 수평선 보고 다 용서했어.",
   "tags": [
    "자전거",
    "여행"
   ],
   "parentId": null,
   "rootId": "s21",
   "image": "images/bike.svg",
   "reactions": []
  },
  {
   "id": "s22",
   "author": "b",
   "date": "2026-07-09",
   "time": "21:19",
   "title": "대단하다",
   "body": "나는 기차 타고 갈 테니 도착지에서 만나자. 다음 여행은 반반이야.",
   "tags": [
    "자전거",
    "여행"
   ],
   "parentId": "s21",
   "rootId": "s21",
   "image": null,
   "reactions": []
  },
  {
   "id": "s23",
   "author": "a",
   "date": "2026-07-15",
   "time": "17:27",
   "title": "여행 계획 시작",
   "body": "8월 셋째 주 어때?",
   "tags": [
    "자전거",
    "여행"
   ],
   "parentId": "s22",
   "rootId": "s21",
   "image": null,
   "reactions": []
  },
  {
   "id": "s24",
   "author": "b",
   "date": "2026-07-17",
   "time": "23:56",
   "title": "좋아",
   "body": "숙소는 마당에 툇마루 있는 곳으로 찾아볼게.",
   "tags": [
    "자전거",
    "여행"
   ],
   "parentId": "s23",
   "rootId": "s21",
   "image": null,
   "reactions": []
  },
  {
   "id": "s27",
   "author": "a",
   "date": "2026-08-07",
   "time": "09:24",
   "title": "유튜브 보고 만든 팥빙수",
   "body": "영상에선 5분, 현실은 1시간. 맛은 합격.",
   "tags": [
    "유튜브",
    "요리"
   ],
   "parentId": null,
   "rootId": "s27",
   "image": null,
   "reactions": [
    {
     "author": "b",
     "text": "🍧 나도 한 입"
    }
   ]
  },
  {
   "id": "s25",
   "author": "b",
   "date": "2026-08-08",
   "time": "13:31",
   "title": "바닷가 하루",
   "body": "툇마루에서 차 마시고, 너는 낮잠. 완벽한 분업이었어.",
   "tags": [
    "여행",
    "바다"
   ],
   "parentId": null,
   "rootId": "s25",
   "image": "images/sea.svg",
   "reactions": [
    {
     "author": "a",
     "text": "🌊 또 가자"
    }
   ]
  },
  {
   "id": "s26",
   "author": "a",
   "date": "2026-08-12",
   "time": "18:40",
   "title": "낮잠도 여행이야",
   "body": "저녁 노을은 안 놓쳤잖아. 그 사진 내 배경화면 됐어.",
   "tags": [
    "여행",
    "바다"
   ],
   "parentId": "s25",
   "rootId": "s25",
   "image": null,
   "reactions": []
  },
  {
   "id": "s28",
   "author": "b",
   "date": "2026-09-03",
   "time": "19:14",
   "title": "빛의 방 전시",
   "body": "거울 방에서 내가 백 명이 됐어. 조금 무섭고 많이 좋았어.",
   "tags": [
    "전시",
    "미디어아트"
   ],
   "parentId": null,
   "rootId": "s28",
   "image": "images/craft.svg",
   "reactions": []
  },
  {
   "id": "s29",
   "author": "a",
   "date": "2026-09-07",
   "time": "17:57",
   "title": "백 명의 너",
   "body": "백 명이 다 차 마시자고 하면 곤란한데.",
   "tags": [
    "전시",
    "미디어아트"
   ],
   "parentId": "s28",
   "rootId": "s28",
   "image": null,
   "reactions": []
  },
  {
   "id": "s30",
   "author": "a",
   "date": "2026-09-24",
   "time": "10:30",
   "title": "마을 영화제",
   "body": "야외 상영에 돗자리 챙겨 갔어. 단편 「우체통」이 오래 남아.",
   "tags": [
    "영화",
    "영화제"
   ],
   "parentId": null,
   "rootId": "s30",
   "image": "images/festival.svg",
   "reactions": [
    {
     "author": "b",
     "text": "🥹 뭉클"
    }
   ]
  },
  {
   "id": "s31",
   "author": "b",
   "date": "2026-09-25",
   "time": "16:57",
   "title": "나도 봤어야 했는데",
   "body": "줄거리 말고 느낌만 말해줘.",
   "tags": [
    "영화",
    "영화제"
   ],
   "parentId": "s30",
   "rootId": "s30",
   "image": null,
   "reactions": []
  },
  {
   "id": "s32",
   "author": "a",
   "date": "2026-10-01",
   "time": "12:53",
   "title": "느낌",
   "body": "편지를 기다리는 마음. 우리 일기 생각났어.",
   "tags": [
    "영화",
    "영화제"
   ],
   "parentId": "s31",
   "rootId": "s30",
   "image": null,
   "reactions": []
  },
  {
   "id": "s35",
   "author": "a",
   "date": "2026-10-06",
   "time": "12:05",
   "title": "은행잎 길",
   "body": "바퀴가 노란 길 위에서 바스락거려. 가을은 천천히 타야 해.",
   "tags": [
    "자전거",
    "단풍"
   ],
   "parentId": null,
   "rootId": "s35",
   "image": "images/bike.svg",
   "reactions": []
  },
  {
   "id": "s36",
   "author": "b",
   "date": "2026-10-08",
   "time": "18:20",
   "title": "천천히 동의",
   "body": "그 길 끝에 새로 생긴 다실 있어. 다음 주에 가자.",
   "tags": [
    "자전거",
    "단풍"
   ],
   "parentId": "s35",
   "rootId": "s35",
   "image": null,
   "reactions": []
  },
  {
   "id": "s33",
   "author": "b",
   "date": "2026-10-11",
   "time": "22:02",
   "title": "줄 서서 산 소금빵",
   "body": "40분 기다렸어. 너 몫 하나 남겼는데 지금 고민 중.",
   "tags": [
    "핫플",
    "빵"
   ],
   "parentId": null,
   "rootId": "s33",
   "image": null,
   "reactions": [
    {
     "author": "a",
     "text": "🥐 성공했어?"
    }
   ]
  },
  {
   "id": "s34",
   "author": "a",
   "date": "2026-10-13",
   "time": "23:23",
   "title": "먹지 마",
   "body": "자전거로 12분 컷. 문 열어.",
   "tags": [
    "핫플",
    "빵"
   ],
   "parentId": "s33",
   "rootId": "s33",
   "image": null,
   "reactions": []
  },
  {
   "id": "s37",
   "author": "b",
   "date": "2026-11-11",
   "time": "16:06",
   "title": "컵 만들기 수업",
   "body": "내 컵은 비대칭이야. 선생님은 개성이라고 하셨어.",
   "tags": [
    "공예",
    "원데이클래스"
   ],
   "parentId": null,
   "rootId": "s37",
   "image": "images/craft.svg",
   "reactions": [
    {
     "author": "a",
     "text": "👏 멋져"
    }
   ]
  },
  {
   "id": "s38",
   "author": "a",
   "date": "2026-11-14",
   "time": "12:33",
   "title": "개성 컵 구경",
   "body": "물 안 새면 성공. 나도 하나 만들어 줘.",
   "tags": [
    "공예",
    "원데이클래스"
   ],
   "parentId": "s37",
   "rootId": "s37",
   "image": null,
   "reactions": []
  },
  {
   "id": "s39",
   "author": "a",
   "date": "2026-11-16",
   "time": "19:05",
   "title": "비 오는 날 집콕",
   "body": "다큐 두 편에 고양이 영상 삼십 개. 알고리즘이 날 너무 잘 알아.",
   "tags": [
    "넷플릭스",
    "유튜브",
    "집콕"
   ],
   "parentId": null,
   "rootId": "s39",
   "image": null,
   "reactions": [
    {
     "author": "b",
     "text": "🐈 링크 보내"
    }
   ]
  },
  {
   "id": "s40",
   "author": "a",
   "date": "2026-12-01",
   "time": "16:57",
   "title": "겨울 빛 축제",
   "body": "광장 전체가 반짝였어. 손은 얼었는데 발이 안 떨어지더라.",
   "tags": [
    "페스티벌",
    "겨울",
    "여행"
   ],
   "parentId": null,
   "rootId": "s40",
   "image": "images/festival.svg",
   "reactions": [
    {
     "author": "b",
     "text": "❄️ 예쁘다"
    }
   ]
  },
  {
   "id": "s41",
   "author": "b",
   "date": "2026-12-02",
   "time": "14:20",
   "title": "손난로 챙길게",
   "body": "마지막 주에 한 번 더 가자.",
   "tags": [
    "페스티벌",
    "겨울",
    "여행"
   ],
   "parentId": "s40",
   "rootId": "s40",
   "image": null,
   "reactions": []
  },
  {
   "id": "s42",
   "author": "a",
   "date": "2026-12-08",
   "time": "19:06",
   "title": "두 번째 방문",
   "body": "이번엔 네가 준 손난로 덕에 끝까지 봤어.",
   "tags": [
    "페스티벌",
    "겨울",
    "여행"
   ],
   "parentId": "s41",
   "rootId": "s40",
   "image": null,
   "reactions": []
  },
  {
   "id": "s43",
   "author": "b",
   "date": "2026-12-13",
   "time": "09:03",
   "title": "올해의 차 정리",
   "body": "제일 좋았던 건 바닷가 툇마루에서 마신 보리차였어. 차보다 그날이 좋았나 봐.",
   "tags": [
    "다도",
    "연말"
   ],
   "parentId": null,
   "rootId": "s43",
   "image": "images/tea.svg",
   "reactions": [
    {
     "author": "a",
     "text": "💛"
    }
   ]
  },
  {
   "id": "s44",
   "author": "a",
   "date": "2026-12-17",
   "time": "21:28",
   "title": "나의 올해 장면",
   "body": "바다까지 달린 날. 그리고 이 일기장.",
   "tags": [
    "다도",
    "연말"
   ],
   "parentId": "s43",
   "rootId": "s43",
   "image": null,
   "reactions": []
  }
 ]
};
