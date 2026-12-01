const EVENTS = [
  {
    "id": "event-01",
    "topic": 0,
    "tag": "돌봄과 고립",
    "title": "폐지 수레가 멈춘 골목",
    "text": "폭우 속에서 노인의 수레 바퀴가 빠졌다. 민우는 창고의 부품을 떠올리고 수경은 문을 연다.",
    "choices": [
      {
        "text": "부품으로 바퀴를 고쳐 드린다",
        "cost": {
          "battery": 2
        },
        "gain": {
          "food": 3
        },
        "selfishness": -5,
        "values": {
          "mom": 8,
          "son": 3
        },
        "mental": {
          "mom": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "헐값을 제시해 노인의 식수를 사 온다",
        "cost": {
          "money": 1
        },
        "gain": {
          "water": 2
        },
        "selfishness": 5,
        "values": {
          "mom": -8,
          "son": -3
        },
        "mental": {
          "mom": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-02",
    "topic": 0,
    "tag": "돌봄과 고립",
    "title": "닫힌 옆집의 마지막 흔적",
    "text": "며칠째 인기척이 없다. 관리소는 연락을 받지 않고 복도에는 악취가 번진다.",
    "choices": [
      {
        "text": "소독약으로 방을 정리하고 신원을 기록한다",
        "cost": {
          "medicine": 3
        },
        "gain": {
          "money": 4
        },
        "selfishness": -5,
        "values": {
          "mom": 8,
          "son": 3
        },
        "mental": {
          "mom": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "방은 외면하고 베란다의 빗물통만 옮긴다",
        "cost": {
          "battery": 2
        },
        "gain": {
          "water": 3
        },
        "selfishness": 5,
        "values": {
          "mom": -8,
          "son": -3
        },
        "mental": {
          "mom": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-03",
    "topic": 0,
    "tag": "돌봄과 고립",
    "title": "배급소 화면 앞에서",
    "text": "키오스크를 쓰지 못해 배급을 놓친 노인이 찾아왔다. 준호는 남은 접속 시간을 확인한다.",
    "choices": [
      {
        "text": "노인과 함께 배급 절차를 마친다",
        "cost": {
          "water": 2
        },
        "gain": {
          "battery": 3
        },
        "selfishness": -5,
        "values": {
          "mom": 8,
          "son": 3
        },
        "mental": {
          "mom": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "내 순번만 확보하고 줄을 떠난다",
        "cost": {
          "medicine": 1
        },
        "gain": {
          "food": 4
        },
        "selfishness": 5,
        "values": {
          "mom": -8,
          "son": -3
        },
        "mental": {
          "mom": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-04",
    "topic": 0,
    "tag": "돌봄과 고립",
    "title": "이웃 벙커의 냉기",
    "text": "기온이 급강하했다. 홀로 사는 이웃이 작은 난로 하나를 빌려 달라고 한다.",
    "choices": [
      {
        "text": "난로와 충전 전지를 빌려준다",
        "cost": {
          "battery": 3
        },
        "gain": {
          "money": 2
        },
        "selfishness": -5,
        "values": {
          "mom": 8,
          "son": 3
        },
        "mental": {
          "mom": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "약 한 봉지를 주고 난방은 거절한다",
        "cost": {
          "medicine": 1
        },
        "gain": {
          "food": 2
        },
        "selfishness": 5,
        "values": {
          "mom": -8,
          "son": -3
        },
        "mental": {
          "mom": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-05",
    "topic": 0,
    "tag": "돌봄과 고립",
    "title": "이름 없는 짐가방",
    "text": "대피 행렬이 지나간 자리에 낡은 가방이 남았다. 손잡이에는 주인의 이름표가 달려 있다.",
    "choices": [
      {
        "text": "오염을 감수하고 팔 만한 물건을 가져간다",
        "cost": {
          "medicine": 2
        },
        "gain": {
          "money": 4
        },
        "selfishness": 5,
        "values": {
          "mom": -8,
          "son": -3
        },
        "mental": {
          "mom": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      },
      {
        "text": "이름을 기록한 뒤 필요한 물통만 챙긴다",
        "cost": {
          "battery": 1
        },
        "gain": {
          "water": 2
        },
        "selfishness": -5,
        "values": {
          "mom": 8,
          "son": 3
        },
        "mental": {
          "mom": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      }
    ]
  },
  {
    "id": "event-06",
    "topic": 0,
    "tag": "돌봄과 고립",
    "title": "만병통치약의 정체",
    "text": "상인이 밀가루를 약이라고 팔고 있다. 수경은 아픈 이웃들이 돈을 모으는 모습을 본다.",
    "choices": [
      {
        "text": "증거를 확보해 사기를 막는다",
        "cost": {
          "battery": 3
        },
        "gain": {
          "medicine": 4
        },
        "selfishness": -5,
        "values": {
          "mom": 8,
          "son": 3
        },
        "mental": {
          "mom": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "상인에게 식량을 넘기고 판매 이익을 받는다",
        "cost": {
          "food": 2
        },
        "gain": {
          "money": 4
        },
        "selfishness": 5,
        "values": {
          "mom": -8,
          "son": -3
        },
        "mental": {
          "mom": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-07",
    "topic": 0,
    "tag": "돌봄과 고립",
    "title": "돌아갈 집을 잊은 사람",
    "text": "길을 잃은 노인이 우리 현관을 자신의 집이라고 부른다. 해가 지기 전에 보호자를 찾아야 한다.",
    "choices": [
      {
        "text": "식사를 드리고 보호자를 함께 찾는다",
        "cost": {
          "food": 1
        },
        "gain": {
          "medicine": 2
        },
        "selfishness": -5,
        "values": {
          "mom": 8,
          "son": 3
        },
        "mental": {
          "mom": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "실랑이 끝에 문을 잠그고 소지품만 챙긴다",
        "cost": {
          "medicine": 2
        },
        "gain": {
          "battery": 1
        },
        "selfishness": 5,
        "values": {
          "mom": -8,
          "son": -3
        },
        "mental": {
          "mom": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-08",
    "topic": 0,
    "tag": "돌봄과 고립",
    "title": "빈집에서 나온 개",
    "text": "주인을 잃은 개가 다리를 절며 현관에 웅크렸다. 목줄에는 작은 보관 주머니가 달려 있다.",
    "choices": [
      {
        "text": "상처를 치료하고 주인 기록을 확인한다",
        "cost": {
          "medicine": 2
        },
        "gain": {
          "money": 3
        },
        "selfishness": -5,
        "values": {
          "mom": 8,
          "son": 3
        },
        "mental": {
          "mom": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "경보음으로 쫓고 떨어진 먹을 것을 챙긴다",
        "cost": {
          "battery": 1
        },
        "gain": {
          "food": 2
        },
        "selfishness": 5,
        "values": {
          "mom": -8,
          "son": -3
        },
        "mental": {
          "mom": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-09",
    "topic": 0,
    "tag": "돌봄과 고립",
    "title": "돌봄의 끝에서",
    "text": "부모를 돌보던 청년이 지쳤다며 짐을 버리고 떠나려 한다. 수경은 잠깐이라도 이야기를 듣자고 한다.",
    "choices": [
      {
        "text": "청년을 위협해 현금을 빼앗는다",
        "cost": {
          "medicine": 3
        },
        "gain": {
          "money": 5
        },
        "selfishness": 5,
        "values": {
          "mom": -8,
          "son": -3
        },
        "mental": {
          "mom": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      },
      {
        "text": "물을 건네고 돌봄을 나눌 이웃을 찾는다",
        "cost": {
          "water": 2
        },
        "gain": {
          "food": 3
        },
        "selfishness": -5,
        "values": {
          "mom": 8,
          "son": 3
        },
        "mental": {
          "mom": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      }
    ]
  },
  {
    "id": "event-10",
    "topic": 0,
    "tag": "돌봄과 고립",
    "title": "들리지 않는 대피 방송",
    "text": "보청기가 꺼진 이웃이 경보 내용을 묻는다. 남은 작은 전지 하나면 다시 들을 수 있다.",
    "choices": [
      {
        "text": "전지를 건네고 대피 방송을 함께 듣는다",
        "cost": {
          "battery": 1
        },
        "gain": {
          "food": 2
        },
        "selfishness": -5,
        "values": {
          "mom": 8,
          "son": 3
        },
        "mental": {
          "mom": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "전지를 대신할 약품을 팔아 대가를 받는다",
        "cost": {
          "medicine": 2
        },
        "gain": {
          "money": 4
        },
        "selfishness": 5,
        "values": {
          "mom": -8,
          "son": -3
        },
        "mental": {
          "mom": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-11",
    "topic": 1,
    "tag": "노동과 안전",
    "title": "넘어진 배달 오토바이",
    "text": "배송을 멈추지 못한 기사가 벙커 앞에서 쓰러졌다. 보온 상자 속 음식은 아직 따뜻하다.",
    "choices": [
      {
        "text": "기사를 응급 처치하고 음식을 나눠 받는다",
        "cost": {
          "medicine": 3
        },
        "gain": {
          "food": 4
        },
        "selfishness": -5,
        "values": {
          "dad": 5,
          "son": 8,
          "mom": 3
        },
        "mental": {
          "dad": 3,
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "사고를 외면한 채 배터리를 싸게 가져온다",
        "cost": {
          "money": 2
        },
        "gain": {
          "battery": 3
        },
        "selfishness": 5,
        "values": {
          "dad": 3,
          "son": -8,
          "mom": -3
        },
        "mental": {
          "dad": -3,
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-12",
    "topic": 1,
    "tag": "노동과 안전",
    "title": "환풍구 아래의 노동자",
    "text": "안전 장비 없이 환풍구 수리에 온 노동자가 사다리를 붙든다. 작업을 멈추면 임금을 못 받는다고 한다.",
    "choices": [
      {
        "text": "우리 전력으로 안전 장비를 가동한다",
        "cost": {
          "battery": 2
        },
        "gain": {
          "water": 3
        },
        "selfishness": -5,
        "values": {
          "dad": 5,
          "son": 8,
          "mom": 3
        },
        "mental": {
          "dad": 3,
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "작업을 재촉하고 사고 보상금을 요구한다",
        "cost": {
          "medicine": 1
        },
        "gain": {
          "money": 4
        },
        "selfishness": 5,
        "values": {
          "dad": 3,
          "son": -8,
          "mom": -3
        },
        "mental": {
          "dad": -3,
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-13",
    "topic": 1,
    "tag": "노동과 안전",
    "title": "끊기지 않는 상담 전화",
    "text": "정전된 사무실에 갇힌 상담원이 무전으로 구조를 청한다. 위치를 찾으려면 송신을 유지해야 한다.",
    "choices": [
      {
        "text": "구조대에 신호를 중계한다",
        "cost": {
          "battery": 4
        },
        "gain": {
          "medicine": 5
        },
        "selfishness": -5,
        "values": {
          "dad": 5,
          "son": 8,
          "mom": 3
        },
        "mental": {
          "dad": 3,
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "창고 정보만 산 뒤 연락을 끊는다",
        "cost": {
          "food": 2
        },
        "gain": {
          "money": 5
        },
        "selfishness": 5,
        "values": {
          "dad": 3,
          "son": -8,
          "mom": -3
        },
        "mental": {
          "dad": -3,
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-14",
    "topic": 1,
    "tag": "노동과 안전",
    "title": "닫힌 공장 앞의 농성",
    "text": "노동자들은 밀린 임금 대신 창고 물품이라도 달라고 외친다. 진압 차량이 다가온다.",
    "choices": [
      {
        "text": "물을 나누고 노동자들과 물품을 분배한다",
        "cost": {
          "water": 3
        },
        "gain": {
          "food": 2
        },
        "selfishness": -5,
        "values": {
          "dad": 5,
          "son": 8,
          "mom": 3
        },
        "mental": {
          "dad": 3,
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "용역업체의 진압 작업을 돕는다",
        "cost": {
          "medicine": 3
        },
        "gain": {
          "money": 5
        },
        "selfishness": 5,
        "values": {
          "dad": 3,
          "son": -8,
          "mom": -3
        },
        "mental": {
          "dad": -3,
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-15",
    "topic": 1,
    "tag": "노동과 안전",
    "title": "끝나지 않는 귀갓길",
    "text": "교통이 끊긴 뒤 며칠째 걷던 대리운전 기사가 계단에서 탈진했다.",
    "choices": [
      {
        "text": "비상식량을 나누고 쉬어 가게 한다",
        "cost": {
          "food": 2
        },
        "gain": {
          "battery": 3
        },
        "selfishness": -5,
        "values": {
          "dad": 5,
          "son": 8,
          "mom": 3
        },
        "mental": {
          "dad": 3,
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "물 한 모금의 대가로 현금을 요구한다",
        "cost": {
          "water": 1
        },
        "gain": {
          "money": 3
        },
        "selfishness": 5,
        "values": {
          "dad": 3,
          "son": -8,
          "mom": -3
        },
        "mental": {
          "dad": -3,
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-16",
    "topic": 1,
    "tag": "노동과 안전",
    "title": "모니터 속의 감시자",
    "text": "이웃은 정전 중에도 근무 감시 화면을 꺼서는 안 된다며 울먹인다. 연결이 끊기면 해고다.",
    "choices": [
      {
        "text": "예비 전력을 나누어 연결을 유지한다",
        "cost": {
          "battery": 3
        },
        "gain": {
          "food": 3
        },
        "selfishness": -5,
        "values": {
          "dad": 5,
          "son": 8,
          "mom": 3
        },
        "mental": {
          "dad": 3,
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "피로회복제를 높은 가격에 판다",
        "cost": {
          "medicine": 1
        },
        "gain": {
          "money": 2
        },
        "selfishness": 5,
        "values": {
          "dad": 3,
          "son": -8,
          "mom": -3
        },
        "mental": {
          "dad": -3,
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-17",
    "topic": 1,
    "tag": "노동과 안전",
    "title": "새벽 배송의 잔해",
    "text": "사고 난 트럭의 냉동칸에 물자가 남았다. 지나가는 생존자들도 멈춰 섰다.",
    "choices": [
      {
        "text": "잠금장치를 열어 물자를 나눈다",
        "cost": {
          "battery": 4
        },
        "gain": {
          "food": 5
        },
        "selfishness": -5,
        "values": {
          "dad": 5,
          "son": 8,
          "mom": 3
        },
        "mental": {
          "dad": 3,
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "깨진 운전석에서 현금만 챙긴다",
        "cost": {
          "medicine": 2
        },
        "gain": {
          "money": 4
        },
        "selfishness": 5,
        "values": {
          "dad": 3,
          "son": -8,
          "mom": -3
        },
        "mental": {
          "dad": -3,
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-18",
    "topic": 1,
    "tag": "노동과 안전",
    "title": "창고 열쇠를 쥔 알바생",
    "text": "주인이 도망친 편의점에서 직원이 비밀 창고 위치를 알려 주겠다고 한다.",
    "choices": [
      {
        "text": "정당한 대가를 주고 위치를 듣는다",
        "cost": {
          "money": 3
        },
        "gain": {
          "water": 4
        },
        "selfishness": -5,
        "values": {
          "dad": 5,
          "son": 8,
          "mom": 3
        },
        "mental": {
          "dad": 3,
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "직원을 협박해 창고를 연다",
        "cost": {
          "medicine": 3
        },
        "gain": {
          "food": 4
        },
        "selfishness": 5,
        "values": {
          "dad": 3,
          "son": -8,
          "mom": -3
        },
        "mental": {
          "dad": -3,
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-19",
    "topic": 1,
    "tag": "노동과 안전",
    "title": "거래 앱의 마지막 수수료",
    "text": "생존 앱이 수수료를 올렸다. 준호는 주민들이 함께 쓰는 거래망을 제안한다.",
    "choices": [
      {
        "text": "공동 구매로 약품을 확보한다",
        "cost": {
          "money": 4
        },
        "gain": {
          "medicine": 3
        },
        "selfishness": -5,
        "values": {
          "dad": 5,
          "son": 8,
          "mom": 3
        },
        "mental": {
          "dad": 3,
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "급한 이웃에게 조건을 숨긴 거래를 한다",
        "cost": {
          "water": 3
        },
        "gain": {
          "battery": 4
        },
        "selfishness": 5,
        "values": {
          "dad": 3,
          "son": -8,
          "mom": -3
        },
        "mental": {
          "dad": -3,
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-20",
    "topic": 1,
    "tag": "노동과 안전",
    "title": "오염 구역의 청소부",
    "text": "부실한 마스크를 쓴 하청 노동자가 폐기물을 나르고 있다. 민우는 같은 회사의 작업복을 알아본다.",
    "choices": [
      {
        "text": "보호 물품을 기부한다",
        "cost": {
          "medicine": 3
        },
        "gain": {
          "money": 2
        },
        "selfishness": -5,
        "values": {
          "dad": 5,
          "son": 8,
          "mom": 3
        },
        "mental": {
          "dad": 3,
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "관리자에게 돈을 주고 수거품을 빼돌린다",
        "cost": {
          "money": 3
        },
        "gain": {
          "battery": 4
        },
        "selfishness": 5,
        "values": {
          "dad": 3,
          "son": -8,
          "mom": -3
        },
        "mental": {
          "dad": -3,
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-21",
    "topic": 2,
    "tag": "분배와 주거",
    "title": "벽 너머의 파티",
    "text": "호화 벙커의 발전기가 공동 전력을 끌어간다. 우리 구역의 조명이 다시 꺼졌다.",
    "choices": [
      {
        "text": "주민을 대표해 보상을 요구한다",
        "cost": {
          "medicine": 2
        },
        "gain": {
          "money": 4
        },
        "selfishness": -5,
        "values": {
          "dad": 1,
          "mom": 8
        },
        "mental": {
          "dad": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "문제 제기를 포기하고 버려진 물품을 줍는다",
        "cost": {
          "food": 2
        },
        "gain": {
          "battery": 1
        },
        "selfishness": 5,
        "values": {
          "dad": 4,
          "mom": -8
        },
        "mental": {
          "dad": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-22",
    "topic": 2,
    "tag": "분배와 주거",
    "title": "현금만 받는 진료소",
    "text": "유일한 진료소가 약값을 열 배로 올렸다. 문 밖에는 환자들이 누워 있다.",
    "choices": [
      {
        "text": "가족 몫의 약을 우선 독점한다",
        "cost": {
          "money": 5
        },
        "gain": {
          "medicine": 5
        },
        "selfishness": 5,
        "values": {
          "dad": 4,
          "mom": -8
        },
        "mental": {
          "dad": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      },
      {
        "text": "공동 분배를 위한 냉장고 전력을 복구한다",
        "cost": {
          "battery": 3
        },
        "gain": {
          "medicine": 4
        },
        "selfishness": -5,
        "values": {
          "dad": 1,
          "mom": 8
        },
        "mental": {
          "dad": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      }
    ]
  },
  {
    "id": "event-23",
    "topic": 2,
    "tag": "분배와 주거",
    "title": "철조망 속의 우물",
    "text": "지역 유지들이 우물을 막고 통행료를 받는다. 서연은 물이 상품이 된 풍경을 바라본다.",
    "choices": [
      {
        "text": "가족 몫의 물만 사 온다",
        "cost": {
          "money": 4
        },
        "gain": {
          "water": 5
        },
        "selfishness": 5,
        "values": {
          "dad": 4,
          "mom": -8
        },
        "mental": {
          "dad": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      },
      {
        "text": "울타리를 열고 공동 취수 길을 만든다",
        "cost": {
          "medicine": 3
        },
        "gain": {
          "water": 4
        },
        "selfishness": -5,
        "values": {
          "dad": 1,
          "mom": 8
        },
        "mental": {
          "dad": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      }
    ]
  },
  {
    "id": "event-24",
    "topic": 2,
    "tag": "분배와 주거",
    "title": "철거촌의 오후",
    "text": "철거민이 떠난 골목에 쓸 만한 물건이 남았다. 잔해 밑에서는 신음이 들린다.",
    "choices": [
      {
        "text": "빈집의 식량부터 가져온다",
        "cost": {
          "water": 2
        },
        "gain": {
          "food": 3
        },
        "selfishness": 5,
        "values": {
          "dad": 4,
          "mom": -8
        },
        "mental": {
          "dad": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      },
      {
        "text": "다친 주민을 치료하고 정리를 돕는다",
        "cost": {
          "medicine": 3
        },
        "gain": {
          "battery": 4
        },
        "selfishness": -5,
        "values": {
          "dad": 1,
          "mom": 8
        },
        "mental": {
          "dad": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      }
    ]
  },
  {
    "id": "event-25",
    "topic": 2,
    "tag": "분배와 주거",
    "title": "높은 창문에서 떨어지는 캔",
    "text": "부유층 주민들이 통조림을 던지고 구경한다. 아래에서는 사람들이 서로 밀친다.",
    "choices": [
      {
        "text": "다친 이들을 일으키며 식량을 나눈다",
        "cost": {
          "medicine": 2
        },
        "gain": {
          "food": 3
        },
        "selfishness": -5,
        "values": {
          "dad": 1,
          "mom": 8
        },
        "mental": {
          "dad": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "혼란을 틈타 떨어진 지갑을 가져온다",
        "cost": {
          "water": 1
        },
        "gain": {
          "money": 4
        },
        "selfishness": 5,
        "values": {
          "dad": 4,
          "mom": -8
        },
        "mental": {
          "dad": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-26",
    "topic": 2,
    "tag": "분배와 주거",
    "title": "유료 대피 게이트",
    "text": "사설 경비업체가 안전 구역 입구를 막았다. 통행료가 없는 가족들이 기다린다.",
    "choices": [
      {
        "text": "우리 가족만 통과할 비용을 낸다",
        "cost": {
          "money": 3
        },
        "gain": {
          "medicine": 2
        },
        "selfishness": 5,
        "values": {
          "dad": 4,
          "mom": -8
        },
        "mental": {
          "dad": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      },
      {
        "text": "게이트를 복구해 주민 통로를 연다",
        "cost": {
          "battery": 4
        },
        "gain": {
          "food": 4
        },
        "selfishness": -5,
        "values": {
          "dad": 1,
          "mom": 8
        },
        "mental": {
          "dad": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      }
    ]
  },
  {
    "id": "event-27",
    "topic": 2,
    "tag": "분배와 주거",
    "title": "갈라진 전선",
    "text": "우리 전력을 끌어 쓰는 전선이 발견됐다. 끝에는 산소 장치를 켠 이웃이 있다.",
    "choices": [
      {
        "text": "함께 배선을 정비해 낭비를 줄인다",
        "cost": {
          "food": 3
        },
        "gain": {
          "battery": 2
        },
        "selfishness": -5,
        "values": {
          "dad": 1,
          "mom": 8
        },
        "mental": {
          "dad": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "선을 끊고 이웃에게 배상을 요구한다",
        "cost": {
          "battery": 1
        },
        "gain": {
          "money": 3
        },
        "selfishness": 5,
        "values": {
          "dad": 4,
          "mom": -8
        },
        "mental": {
          "dad": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-28",
    "topic": 2,
    "tag": "분배와 주거",
    "title": "휴지가 되어 가는 지폐",
    "text": "생필품 가격이 하루 사이 두 배가 됐다. 비상금을 물자로 바꿀 마지막 기회다.",
    "choices": [
      {
        "text": "쌀을 공동 구매해 나눈다",
        "cost": {
          "money": 5
        },
        "gain": {
          "food": 5
        },
        "selfishness": -5,
        "values": {
          "dad": 1,
          "mom": 8
        },
        "mental": {
          "dad": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "약품을 팔아 가족의 자금만 확보한다",
        "cost": {
          "medicine": 4
        },
        "gain": {
          "money": 5
        },
        "selfishness": 5,
        "values": {
          "dad": 4,
          "mom": -8
        },
        "mental": {
          "dad": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-29",
    "topic": 2,
    "tag": "분배와 주거",
    "title": "반지하의 구조 신호",
    "text": "폭우가 반지하 창문을 덮었다. 안쪽에서 희미하게 손전등이 깜빡인다.",
    "choices": [
      {
        "text": "펌프를 돌려 갇힌 사람을 구한다",
        "cost": {
          "battery": 4
        },
        "gain": {
          "money": 3
        },
        "selfishness": -5,
        "values": {
          "dad": 1,
          "mom": 8
        },
        "mental": {
          "dad": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "떠내려온 냉장고의 음식만 건진다",
        "cost": {
          "medicine": 3
        },
        "gain": {
          "food": 4
        },
        "selfishness": 5,
        "values": {
          "dad": 4,
          "mom": -8
        },
        "mental": {
          "dad": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-30",
    "topic": 2,
    "tag": "분배와 주거",
    "title": "프리미엄 대피소의 전단",
    "text": "광고는 선택받은 사람만 안전하다고 말한다. 민우는 입장료를 한참 계산한다.",
    "choices": [
      {
        "text": "주민 취사장에 연료 비용을 보탠다",
        "cost": {
          "money": 1
        },
        "gain": {
          "food": 2
        },
        "selfishness": -5,
        "values": {
          "dad": 1,
          "mom": 8
        },
        "mental": {
          "dad": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "혼자 떠날 자금을 위해 버려진 약국을 턴다",
        "cost": {
          "water": 3
        },
        "gain": {
          "medicine": 4
        },
        "selfishness": 5,
        "values": {
          "dad": 4,
          "mom": -8
        },
        "mental": {
          "dad": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-31",
    "topic": 3,
    "tag": "정보와 단절",
    "title": "잘못된 구호 주파수",
    "text": "무료 약품을 준다는 방송을 따라갔지만 창고는 비어 있다. 같은 방송이 계속 반복된다.",
    "choices": [
      {
        "text": "발신지를 추적해 허위 정보를 알린다",
        "cost": {
          "battery": 3
        },
        "gain": {
          "money": 4
        },
        "selfishness": -5,
        "values": {
          "son": 9,
          "mom": 4
        },
        "mental": {
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "빈손이 싫어 다른 생존자의 텐트를 턴다",
        "cost": {
          "water": 2
        },
        "gain": {
          "food": 1
        },
        "selfishness": 5,
        "values": {
          "son": -9,
          "mom": -4
        },
        "mental": {
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-32",
    "topic": 3,
    "tag": "정보와 단절",
    "title": "마트의 마지막 진열대",
    "text": "남은 생수를 두고 몸싸움이 벌어졌다. 출구 쪽에 사람이 넘어져 있다.",
    "choices": [
      {
        "text": "자극성 약품으로 군중을 몰아내고 물을 챙긴다",
        "cost": {
          "medicine": 2
        },
        "gain": {
          "water": 4
        },
        "selfishness": 5,
        "values": {
          "son": -9,
          "mom": -4
        },
        "mental": {
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      },
      {
        "text": "손전등을 켜 대피 동선을 만든다",
        "cost": {
          "battery": 3
        },
        "gain": {
          "money": 5
        },
        "selfishness": -5,
        "values": {
          "son": 9,
          "mom": 4
        },
        "mental": {
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      }
    ]
  },
  {
    "id": "event-33",
    "topic": 3,
    "tag": "정보와 단절",
    "title": "구원을 파는 사람",
    "text": "헌금을 내면 식량을 주겠다는 지도자가 사람들을 모은다. 준호는 배급 명단의 조작을 발견했다.",
    "choices": [
      {
        "text": "가족 몫만 받고 침묵한다",
        "cost": {
          "money": 4
        },
        "gain": {
          "food": 3
        },
        "selfishness": 5,
        "values": {
          "son": -9,
          "mom": -4
        },
        "mental": {
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      },
      {
        "text": "조작을 공개하고 배급 장비를 되찾는다",
        "cost": {
          "medicine": 4
        },
        "gain": {
          "battery": 4
        },
        "selfishness": -5,
        "values": {
          "son": 9,
          "mom": 4
        },
        "mental": {
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      }
    ]
  },
  {
    "id": "event-34",
    "topic": 3,
    "tag": "정보와 단절",
    "title": "재난의 조회수",
    "text": "촬영자가 생존자의 눈물을 구급상자와 맞바꾸려 한다. 카메라는 이미 켜져 있다.",
    "choices": [
      {
        "text": "요구한 사연을 연기해 약을 받는다",
        "cost": {
          "water": 2
        },
        "gain": {
          "medicine": 3
        },
        "selfishness": 5,
        "values": {
          "son": -9,
          "mom": -4
        },
        "mental": {
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      },
      {
        "text": "촬영 중단을 요구하고 장비 보증금을 낸다",
        "cost": {
          "money": 3
        },
        "gain": {
          "battery": 2
        },
        "selfishness": -5,
        "values": {
          "son": 9,
          "mom": 4
        },
        "mental": {
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      }
    ]
  },
  {
    "id": "event-35",
    "topic": 3,
    "tag": "정보와 단절",
    "title": "몸값을 요구하는 도어락",
    "text": "해킹된 벙커 문이 돈을 요구한다. 다른 층에서도 같은 경보가 울린다.",
    "choices": [
      {
        "text": "우리 문만 열어 달라며 돈을 보낸다",
        "cost": {
          "money": 4
        },
        "gain": {
          "water": 3
        },
        "selfishness": 5,
        "values": {
          "son": -9,
          "mom": -4
        },
        "mental": {
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      },
      {
        "text": "공동 시스템을 초기화한다",
        "cost": {
          "battery": 5
        },
        "gain": {
          "food": 4
        },
        "selfishness": -5,
        "values": {
          "son": 9,
          "mom": 4
        },
        "mental": {
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      }
    ]
  },
  {
    "id": "event-36",
    "topic": 3,
    "tag": "정보와 단절",
    "title": "소문이 만든 표적",
    "text": "특정 지역 출신이 병을 퍼뜨렸다는 소문으로 이웃이 공격당한다. 증거는 아무것도 없다.",
    "choices": [
      {
        "text": "피해자를 치료하고 안전한 곳으로 옮긴다",
        "cost": {
          "medicine": 3
        },
        "gain": {
          "battery": 4
        },
        "selfishness": -5,
        "values": {
          "son": 9,
          "mom": 4
        },
        "mental": {
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "외면한 채 떨어진 현금을 가져온다",
        "cost": {
          "food": 2
        },
        "gain": {
          "money": 3
        },
        "selfishness": 5,
        "values": {
          "son": -9,
          "mom": -4
        },
        "mental": {
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-37",
    "topic": 3,
    "tag": "정보와 단절",
    "title": "익명의 고발 쪽지",
    "text": "이웃이 식량을 숨겼다는 쪽지가 문틈에 꽂혔다. 발신인도 근거도 없다.",
    "choices": [
      {
        "text": "쪽지를 믿고 이웃의 창고를 급습한다",
        "cost": {
          "medicine": 2
        },
        "gain": {
          "food": 4
        },
        "selfishness": 5,
        "values": {
          "son": -9,
          "mom": -4
        },
        "mental": {
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      },
      {
        "text": "쪽지를 태우고 이웃에게 위험을 알린다",
        "cost": {
          "water": 1
        },
        "gain": {
          "money": 3
        },
        "selfishness": -5,
        "values": {
          "son": 9,
          "mom": 4
        },
        "mental": {
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      }
    ]
  },
  {
    "id": "event-38",
    "topic": 3,
    "tag": "정보와 단절",
    "title": "길을 파는 브로커",
    "text": "안전한 이동 경로를 약품과 교환하자는 제안이 왔다. 다른 주민에게는 알리지 말라고 한다.",
    "choices": [
      {
        "text": "경로를 독점 구매한다",
        "cost": {
          "medicine": 4
        },
        "gain": {
          "battery": 3
        },
        "selfishness": 5,
        "values": {
          "son": -9,
          "mom": -4
        },
        "mental": {
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      },
      {
        "text": "직접 길을 확인해 공개 지도를 만든다",
        "cost": {
          "food": 3
        },
        "gain": {
          "water": 4
        },
        "selfishness": -5,
        "values": {
          "son": 9,
          "mom": 4
        },
        "mental": {
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      }
    ]
  },
  {
    "id": "event-39",
    "topic": 3,
    "tag": "정보와 단절",
    "title": "필터 품절 소문",
    "text": "방독면 필터가 사라진다는 소문에 상점 앞이 붐빈다. 출처는 확인되지 않았다.",
    "choices": [
      {
        "text": "불안해서 가족 몫을 사재기한다",
        "cost": {
          "money": 5
        },
        "gain": {
          "medicine": 5
        },
        "selfishness": 5,
        "values": {
          "son": -9,
          "mom": -4
        },
        "mental": {
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      },
      {
        "text": "주민들과 재고를 확인하고 나눈다",
        "cost": {
          "battery": 3
        },
        "gain": {
          "food": 3
        },
        "selfishness": -5,
        "values": {
          "son": 9,
          "mom": 4
        },
        "mental": {
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      }
    ]
  },
  {
    "id": "event-40",
    "topic": 3,
    "tag": "정보와 단절",
    "title": "혼자 남은 아이",
    "text": "부모가 가짜 구조 방송을 따라 나간 사이 아이가 복도에 남았다. 문마다 불이 꺼져 있다.",
    "choices": [
      {
        "text": "아이에게 먹을 것을 주고 부모를 기다린다",
        "cost": {
          "food": 3
        },
        "gain": {
          "money": 4
        },
        "selfishness": -5,
        "values": {
          "son": 9,
          "mom": 4
        },
        "mental": {
          "son": 3,
          "mom": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "문을 닫고 남겨진 기기만 가져온다",
        "cost": {
          "medicine": 1
        },
        "gain": {
          "battery": 2
        },
        "selfishness": 5,
        "values": {
          "son": -9,
          "mom": -4
        },
        "mental": {
          "son": -3,
          "mom": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-41",
    "topic": 4,
    "tag": "기후와 환경",
    "title": "오염된 지하수",
    "text": "공장 폐수가 식수원에 섞였다. 서연은 물통에 남은 기름띠를 발견한다.",
    "choices": [
      {
        "text": "정수기를 돌려 공동 급수대를 연다",
        "cost": {
          "battery": 4
        },
        "gain": {
          "water": 5
        },
        "selfishness": -5,
        "values": {
          "daughter": 10,
          "son": 4
        },
        "mental": {
          "daughter": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "가족이 마실 생수만 사재기한다",
        "cost": {
          "money": 4
        },
        "gain": {
          "water": 4
        },
        "selfishness": 5,
        "values": {
          "daughter": -10,
          "son": -4
        },
        "mental": {
          "daughter": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-42",
    "topic": 4,
    "tag": "기후와 환경",
    "title": "역류하는 하수구",
    "text": "하수가 복도까지 차올랐다. 한 집만 막아서는 감염을 피하기 어렵다.",
    "choices": [
      {
        "text": "구역 전체를 소독하고 공동 비축분을 받는다",
        "cost": {
          "medicine": 3
        },
        "gain": {
          "food": 4
        },
        "selfishness": -5,
        "values": {
          "daughter": 10,
          "son": 4
        },
        "mental": {
          "daughter": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "우리 현관만 밀폐한다",
        "cost": {
          "money": 5
        },
        "gain": {
          "battery": 2
        },
        "selfishness": 5,
        "values": {
          "daughter": -10,
          "son": -4
        },
        "mental": {
          "daughter": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-43",
    "topic": 4,
    "tag": "기후와 환경",
    "title": "붉은 비의 경보",
    "text": "오염물질이 섞인 비가 내린다. 정류장 아래 환자들이 대피 차량을 기다린다.",
    "choices": [
      {
        "text": "보호 장비를 챙겨 환자를 이송한다",
        "cost": {
          "medicine": 4
        },
        "gain": {
          "water": 5
        },
        "selfishness": -5,
        "values": {
          "daughter": 10,
          "son": 4
        },
        "mental": {
          "daughter": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "공용 포장재로 우비를 만들어 혼자 피한다",
        "cost": {
          "food": 2
        },
        "gain": {
          "battery": 1
        },
        "selfishness": 5,
        "values": {
          "daughter": -10,
          "son": -4
        },
        "mental": {
          "daughter": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-44",
    "topic": 4,
    "tag": "기후와 환경",
    "title": "냉장고가 멈춘 밤",
    "text": "정전으로 냉동 식량이 녹기 시작했다. 남은 발전기 연료는 한 번 돌릴 분량이다.",
    "choices": [
      {
        "text": "가족이 먹을 수 있는 만큼만 급히 처리한다",
        "cost": {
          "medicine": 2
        },
        "gain": {
          "food": 4
        },
        "selfishness": 5,
        "values": {
          "daughter": -10,
          "son": -4
        },
        "mental": {
          "daughter": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      },
      {
        "text": "발전기를 켜고 주민들과 식량을 보존한다",
        "cost": {
          "battery": 4
        },
        "gain": {
          "food": 5
        },
        "selfishness": -5,
        "values": {
          "daughter": 10,
          "son": 4
        },
        "mental": {
          "daughter": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      }
    ]
  },
  {
    "id": "event-45",
    "topic": 4,
    "tag": "기후와 환경",
    "title": "눈처럼 내리는 가루",
    "text": "흰 미세 입자가 창틀에 쌓인다. 서연은 아이들이 그것을 눈으로 착각하는 모습을 본다.",
    "choices": [
      {
        "text": "밖으로 나가 주민들을 실내로 안내한다",
        "cost": {
          "medicine": 3
        },
        "gain": {
          "water": 2
        },
        "selfishness": -5,
        "values": {
          "daughter": 10,
          "son": 4
        },
        "mental": {
          "daughter": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "환풍구를 막고 연락을 끊는다",
        "cost": {
          "battery": 4
        },
        "gain": {
          "money": 3
        },
        "selfishness": 5,
        "values": {
          "daughter": -10,
          "son": -4
        },
        "mental": {
          "daughter": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-46",
    "topic": 4,
    "tag": "기후와 환경",
    "title": "전선을 갉는 쥐 떼",
    "text": "쥐가 공동 배선실에 둥지를 틀었다. 독극물을 쓰면 저장 물까지 오염될 수 있다.",
    "choices": [
      {
        "text": "전기 덫을 설치하고 공동 창고를 지킨다",
        "cost": {
          "battery": 3
        },
        "gain": {
          "food": 3
        },
        "selfishness": -5,
        "values": {
          "daughter": 10,
          "son": 4
        },
        "mental": {
          "daughter": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "우리 구역 주변에만 강한 약품을 뿌린다",
        "cost": {
          "medicine": 2
        },
        "gain": {
          "money": 4
        },
        "selfishness": 5,
        "values": {
          "daughter": -10,
          "son": -4
        },
        "mental": {
          "daughter": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-47",
    "topic": 4,
    "tag": "기후와 환경",
    "title": "플라스틱 장작",
    "text": "추위를 견디려 이웃들이 쓰레기를 태운다. 연기가 거실 환풍구까지 들어온다.",
    "choices": [
      {
        "text": "깨끗한 연료를 함께 구매한다",
        "cost": {
          "money": 3
        },
        "gain": {
          "medicine": 3
        },
        "selfishness": -5,
        "values": {
          "daughter": 10,
          "son": 4
        },
        "mental": {
          "daughter": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "환풍구를 닫고 우리 산소만 아낀다",
        "cost": {
          "water": 2
        },
        "gain": {
          "battery": 3
        },
        "selfishness": 5,
        "values": {
          "daughter": -10,
          "son": -4
        },
        "mental": {
          "daughter": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-48",
    "topic": 4,
    "tag": "기후와 환경",
    "title": "초록색 인증 마크",
    "text": "친환경 인증 통조림에서 악취가 난다. 기업은 문제를 알리지 않는 조건으로 돈을 제안한다.",
    "choices": [
      {
        "text": "가족의 합의금만 받고 침묵한다",
        "cost": {
          "battery": 2
        },
        "gain": {
          "money": 4
        },
        "selfishness": 5,
        "values": {
          "daughter": -10,
          "son": -4
        },
        "mental": {
          "daughter": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      },
      {
        "text": "피해를 기록해 공동 주파수로 공개한다",
        "cost": {
          "medicine": 4
        },
        "gain": {
          "battery": 2
        },
        "selfishness": -5,
        "values": {
          "daughter": 10,
          "son": 4
        },
        "mental": {
          "daughter": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      }
    ]
  },
  {
    "id": "event-49",
    "topic": 4,
    "tag": "기후와 환경",
    "title": "산불 뒤의 잿가루",
    "text": "잿가루가 환풍구와 태양광 패널을 덮었다. 누군가는 옥상에 올라가야 한다.",
    "choices": [
      {
        "text": "공동 환풍구와 패널을 직접 청소한다",
        "cost": {
          "water": 4
        },
        "gain": {
          "battery": 5
        },
        "selfishness": -5,
        "values": {
          "daughter": 10,
          "son": 4
        },
        "mental": {
          "daughter": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "위험을 알리지 않고 싼 일꾼을 고용한다",
        "cost": {
          "money": 4
        },
        "gain": {
          "medicine": 3
        },
        "selfishness": 5,
        "values": {
          "daughter": -10,
          "son": -4
        },
        "mental": {
          "daughter": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  },
  {
    "id": "event-50",
    "topic": 4,
    "tag": "기후와 환경",
    "title": "마지막 씨앗 보관소",
    "text": "누군가 종자 은행의 씨앗을 팔고 있다. 서연은 오늘 먹을 것과 내년의 봄을 번갈아 생각한다.",
    "choices": [
      {
        "text": "씨앗을 사 공동 수경 재배를 시작한다",
        "cost": {
          "money": 5
        },
        "gain": {
          "food": 5
        },
        "selfishness": -5,
        "values": {
          "daughter": 10,
          "son": 4
        },
        "mental": {
          "daughter": 3,
          "son": 3
        },
        "result": "작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다."
      },
      {
        "text": "약탈을 묵인하는 대가로 물을 받는다",
        "cost": {
          "battery": 2
        },
        "gain": {
          "water": 3
        },
        "selfishness": 5,
        "values": {
          "daughter": -10,
          "son": -4
        },
        "mental": {
          "daughter": -3,
          "son": -3
        },
        "result": "당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다."
      }
    ]
  }
];
