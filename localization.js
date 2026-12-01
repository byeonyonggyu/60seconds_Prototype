'use strict';
const languageKey = 'boiling-living-room.language';
let gameLanguage = 'ko';
try { gameLanguage = localStorage.getItem(languageKey) === 'en' ? 'en' : 'ko'; } catch {}
function setGameLanguage(value) {
  gameLanguage = value === 'en' ? 'en' : 'ko';
  try { localStorage.setItem(languageKey, gameLanguage); } catch {}
  render();
}
function languageMarkup() {
  return `<label class="language-setting">언어 / Language <select aria-label="Language" onchange="setGameLanguage(this.value)"><option value="ko" ${gameLanguage==='ko'?'selected':''}>한국어</option><option value="en" ${gameLanguage==='en'?'selected':''}>English</option></select></label>`;
}
const ENGLISH_EVENTS = [
  [
    "A Broken Cart",
    "An older neighbor loses a cart wheel in the rain.",
    "Repair the wheel with spare parts",
    "Buy his water at a steep discount"
  ],
  [
    "Behind the Locked Door",
    "Nobody has heard from the neighbor for days. A smell spreads through the hall.",
    "Disinfect the room and record the resident's identity",
    "Take the rain barrel and leave the room alone"
  ],
  [
    "At the Ration Kiosk",
    "An older neighbor missed their rations because they could not use the kiosk.",
    "Help them complete the ration process",
    "Secure your own place and leave"
  ],
  [
    "A Cold Bunker",
    "A neighbor living alone asks to borrow a heater as temperatures drop.",
    "Lend the heater and batteries",
    "Offer medicine but keep the heater"
  ],
  [
    "An Abandoned Bag",
    "An old bag with a name tag lies where evacuees passed.",
    "Risk contamination and take valuables",
    "Record the name and take only the water container"
  ],
  [
    "A Miracle Cure",
    "A vendor is selling flour as medicine to ill neighbors.",
    "Gather evidence and stop the scam",
    "Provide food to the vendor for a share of profits"
  ],
  [
    "A Man Who Forgot Home",
    "A lost older man mistakes your shelter for his home.",
    "Feed him and look for his caregiver",
    "Lock the door and keep the belongings"
  ],
  [
    "The Stray Dog",
    "An injured dog with a pouch on its collar crouches at your door.",
    "Treat the dog and check the owner's record",
    "Scare it off and take the food it drops"
  ],
  [
    "At the End of Care",
    "An exhausted young caregiver is about to abandon his belongings.",
    "Threaten him and take his cash",
    "Offer water and find neighbors willing to help"
  ],
  [
    "An Unheard Warning",
    "A neighbor's hearing aid is out of power during an evacuation warning.",
    "Share a battery and listen together",
    "Sell him medicine for a price"
  ],
  [
    "The Fallen Courier",
    "A courier collapses at the shelter. The delivery food is still warm.",
    "Give first aid and share the food",
    "Ignore the accident and buy the battery cheaply"
  ],
  [
    "Below the Vent",
    "A worker risks losing wages if he stops a repair without safety gear.",
    "Power his safety equipment",
    "Rush the repair and demand compensation"
  ],
  [
    "A Call That Won't End",
    "A worker trapped in an office asks for rescue over the radio.",
    "Relay their signal to rescuers",
    "Buy warehouse information and cut contact"
  ],
  [
    "At the Factory Gates",
    "Workers demand supplies in place of unpaid wages as security approaches.",
    "Share water and distribute supplies with the workers",
    "Help the security contractor break up the protest"
  ],
  [
    "The Long Walk Home",
    "A driver collapses after walking for days without transport.",
    "Share emergency food and let him rest",
    "Demand cash for a sip of water"
  ],
  [
    "Watched at Work",
    "A neighbor will lose their job if a blackout cuts their monitoring feed.",
    "Share backup power to keep the connection alive",
    "Sell a stimulant at a high price"
  ],
  [
    "The Wrecked Delivery Truck",
    "Survivors gather around a crashed truck full of supplies.",
    "Open the cargo hold and share the supplies",
    "Take cash from the cab"
  ],
  [
    "The Shop Assistant's Key",
    "A worker offers to reveal a hidden storehouse after the owner fled.",
    "Pay a fair price for the location",
    "Threaten the worker into opening it"
  ],
  [
    "The App's Latest Fee",
    "A survival app raises its fees. Junho suggests a shared trading network.",
    "Pool resources to buy medicine",
    "Hide the terms from a desperate neighbor"
  ],
  [
    "Cleaning a Contaminated Zone",
    "A subcontractor carries waste with inadequate protection.",
    "Donate protective supplies",
    "Pay the supervisor to divert the collected goods"
  ],
  [
    "The Party Next Door",
    "A luxury shelter draws power from the shared grid, leaving your block in darkness.",
    "Demand compensation on behalf of residents",
    "Give up the complaint and salvage discarded goods"
  ],
  [
    "Cash Only",
    "The only clinic has raised prices tenfold. Patients lie outside.",
    "Reserve the medicine for your family",
    "Restore refrigeration for shared distribution"
  ],
  [
    "The Fenced Well",
    "Local power brokers fence off a well and charge for access.",
    "Buy water for your family only",
    "Open the fence and share access"
  ],
  [
    "After the Evictions",
    "Usable goods remain in an evicted district. Someone groans under the rubble.",
    "Take food from empty homes first",
    "Treat injured residents and help clear debris"
  ],
  [
    "Cans from Above",
    "Wealthier residents throw cans from a window while the crowd shoves below.",
    "Help injured people up and share the food",
    "Take a dropped wallet in the confusion"
  ],
  [
    "The Toll Gate",
    "Private guards charge families to enter a safe zone.",
    "Pay only for your family to cross",
    "Restore the gate and open a route for residents"
  ],
  [
    "A Split Wire",
    "A neighbor taps your power to run an oxygen machine.",
    "Repair the wiring together and reduce waste",
    "Cut the line and demand payment"
  ],
  [
    "Worthless Bills",
    "Prices double overnight. This may be the last chance to trade cash for supplies.",
    "Buy rice together and share it",
    "Sell medicine to raise cash for your family"
  ],
  [
    "A Signal Below Street Level",
    "Floodwater covers a basement window. A flashlight flickers inside.",
    "Run the pump to rescue the trapped resident",
    "Salvage food from a floating refrigerator"
  ],
  [
    "The Premium Shelter",
    "A leaflet says only a select few will be safe.",
    "Help pay for fuel at the communal kitchen",
    "Raid an abandoned pharmacy to fund an escape"
  ],
  [
    "The False Relief Broadcast",
    "A broadcast promises medicine, but the warehouse is empty and the message keeps repeating.",
    "Trace the broadcast and warn residents",
    "Loot another survivor's tent"
  ],
  [
    "The Last Shelf",
    "People fight over bottled water. Someone has fallen near the exit.",
    "Drive the crowd away and take water",
    "Light a path to help people evacuate"
  ],
  [
    "Salvation for Sale",
    "A leader demands donations for food. Junho spots a falsified list.",
    "Take your family's share and stay silent",
    "Expose the fraud and recover distribution equipment"
  ],
  [
    "Disaster for Views",
    "A streamer demands a tearful story in exchange for a first-aid kit.",
    "Perform the requested story for medicine",
    "Demand an end to filming and pay for the equipment"
  ],
  [
    "A Ransom on the Door",
    "A shelter lock demands payment. The same alarm sounds on other floors.",
    "Pay to open only your door",
    "Reset the shared system"
  ],
  [
    "A Target Made by Rumors",
    "A neighbor is attacked over a baseless rumor about disease.",
    "Treat the victim and move them to safety",
    "Ignore the attack and take dropped cash"
  ],
  [
    "The Anonymous Note",
    "A note claims your neighbor is hiding food. It offers no evidence.",
    "Raid the neighbor's stockpile",
    "Burn the note and warn the neighbor"
  ],
  [
    "The Route Broker",
    "Someone offers a safe route in exchange for medicine and demands secrecy.",
    "Buy exclusive access to the route",
    "Check the route yourself and publish a map"
  ],
  [
    "A Filter Shortage",
    "A rumor about mask filters draws crowds, but nobody can verify it.",
    "Stockpile filters for your family",
    "Check stock with residents and share it"
  ],
  [
    "A Child Left Behind",
    "A child waits alone after their parents followed a false rescue broadcast.",
    "Feed the child and wait for their parents",
    "Close the door and take the device left behind"
  ],
  [
    "Tainted Groundwater",
    "Factory waste has seeped into the water supply. Seoyeon sees an oily film.",
    "Run a purifier and open a shared water point",
    "Stockpile bottled water for your family"
  ],
  [
    "Sewage in the Hall",
    "Sewage rises into the corridor, threatening more than one household.",
    "Disinfect the shared area and receive supplies",
    "Seal only your own door"
  ],
  [
    "Red Rain Warning",
    "Contaminated rain falls while patients wait for transport.",
    "Wear protective gear and evacuate the patients",
    "Improvise a rain cover and leave alone"
  ],
  [
    "When the Fridge Stops",
    "Frozen food is thawing and the generator has fuel for one run.",
    "Deal with the food your family can eat",
    "Start the generator and preserve food with neighbors"
  ],
  [
    "Dust Like Snow",
    "Fine particles settle on the windowsill. Children mistake them for snow.",
    "Guide residents indoors",
    "Seal the vent and cut contact"
  ],
  [
    "Rats in the Wiring",
    "Rats nest in a shared wiring room. Poison could taint stored water.",
    "Install electric traps and protect the shared store",
    "Use strong chemicals around your own shelter"
  ],
  [
    "Plastic Firewood",
    "Neighbors burn trash for warmth. Smoke enters your ventilation.",
    "Buy clean fuel together",
    "Close the vent and save oxygen for your family"
  ],
  [
    "The Green Label",
    "A supposedly green can smells rotten. The company offers hush money.",
    "Accept compensation only for your family",
    "Document the harm and broadcast it"
  ],
  [
    "After the Wildfire",
    "Ash covers the vents and solar panels. Someone must go onto the roof.",
    "Clean the shared equipment yourself",
    "Hire a cheap worker without telling them the risks"
  ],
  [
    "The Last Seed Vault",
    "Someone is selling seeds from a vault. Seoyeon weighs today's meal against next year.",
    "Buy seeds and start a shared growing project",
    "Ignore the theft in exchange for water"
  ]
];
const englishPhrases = `
임계점의 거실|The Boiling Living Room
임계점의|The Boiling
거실|Living Room
게임 시작 화면|Title screen
외부 수위 상승|Water level rising
가족 생존 기록 접속|Family survival record online
신송도 침수구역|New Songdo Flood Zone
비상 방송 수신 중|Emergency broadcast active
문이 닫힌 뒤에도 선택은 계속된다.|The choices continue after the door closes.
네 사람과 30일을 버텨라.|Keep four people alive for 30 days.
가족 구성원|Family members
생존 일수|Days to survive
선택 제한 / 초|Seconds to decide
우리는 아직, 이곳에 있다.|We are still here.
외부 통신 불안정|Unstable communications
대피 명령 대기|Awaiting evacuation orders
매일 한 번의 선택. 되돌릴 수 없는 결과.|One decision each day. Lasting consequences.
계속하기|Continue
새 게임 시작|Start new game
새 게임|New game
새로운 생존 기록|Start a survival record
플레이 안내|How to play
설정·안내|Settings & help
설정|Settings
메인 메뉴|Main menu
취소|Cancel
저장된 생존 기록이 없습니다|No saved game
기기에 자동 저장 · 같은 실행 환경에서 이어하기|Autosaves on this device
새 게임을 시작하면 기존 진행 기록이 교체됩니다.|Starting a new game replaces your saved progress.
자동 저장됨|Autosaved
선택 후 자동 저장|Autosaves after decisions
전체화면 전환|Toggle fullscreen
전체화면|Fullscreen
건너뛰기|Skip
트레일러 재생|Play trailer
오늘의 일지|Daily journal
하루 마감 준비|Prepare for the night
배급을 확인하고 다음 아침으로|Ration supplies and proceed to morning
배급·치료 조정|Adjust rations and treatment
배급·치료|Rations & care
오늘 밤 배급 계획|Tonight's rations
원정·장비|Expeditions & gear
원정 준비|Plan an expedition
원정 진행 중|Expedition underway
원정 중|On expedition
원정 복귀를 기다리는 중|Awaiting return
가족 상태|Family status
가치관과 생존|Values and survival
지나온 선택|Past choices
생존 관리|Shelter management
오늘의 결정|Today's decision
밤을 준비하며|Night preparations
오늘의 선택이 남긴 것|Consequence of your choice
선택한 인원에게 밤에 자원이 배급됩니다.|Selected family members receive supplies overnight.
배급하고 하루 마감|Distribute rations and end the day
이 현실에서 하루 마감|End the day in this reality
이 현실에서 하루를 마감|End the day in this reality
생존 일지|Survival journal
최근 기록|Recent entries
기록|Journal
현실 전환|Shift Reality
현실 비교|Compare realities
현재 현실|Current reality
준비 상태는 현실별로 유지됩니다.|Preparations are tracked separately.
선택지를 고르면 밤 준비가 시작됩니다. 다른 현실을 비교하려면 Shift를 누르세요.|Choose an option to begin night preparations. Press Shift to compare another reality.
다른 결과를 비교하려면 Shift를 누르세요.|Press Shift to compare another outcome.
거실 단서 조사|Inspect shelter clue
젖은 관리 일지|Waterlogged maintenance log
찢어진 배급표|Torn ration list
이웃이 알려준 관리 통로|Neighbor's maintenance passage
진행 중인 원정 없음|No active expedition
문밖으로 보내는 사람|Send someone outside
보낼 사람|Expedition member
탐색 지역|Destination
침수된 시장|Flooded market
폐쇄된 진료소|Closed clinic
오염 산업단지|Contaminated industrial zone
배급 예정|Ration planned
배급 안 함|No ration
치료|Treat
식량|Food
식수|Water
비상금|Cash
구급약|Medicine
배터리|Battery
건강|Health
멘탈|Morale
허기|Hunger
갈증|Thirst
부상|Injury
감염|Infection
회복|Recovery
사망|Dead
이탈|Left
실종|Missing
공동체 신뢰|Community trust
이기심|Self-interest
생존·효율|Survival efficiency
인도주의·연대|Solidarity
미래 신뢰|Faith in the future
기후 멘탈|Climate resilience
민우|Minwoo
수경|Sugyeong
준호|Junho
서연|Seoyeon
안정|Stable
휴식하는 중|Resting
갈증이 심하다|Very thirsty
배가 고프다|Hungry
불안과 스트레스|Anxious
기력이 없다|Exhausted
부상으로 절뚝임|Injured
콜록… 감염 증상|Showing signs of infection
원정에서 귀환|Returned from expedition
낮|Day
밤|Night
현실|Reality
일시정지 중|Paused
일시정지|Pause
필요 자원 부족|Insufficient supplies
선택 시간|Decision time
일지를 펼친 동안 결정 시간 진행|The countdown runs while the journal is open.
창 오른쪽 위의 계속하기를 누르면 진행됩니다.|Choose Continue to resume.
메뉴를 닫거나 배급·원정을 확인할 때는 시간도 멈춥니다.|The timer pauses outside the journal.
오늘도, 거실에 아침이 왔다.|Morning reaches the shelter again.
새벽이 밝았습니다. 오늘의 일지를 확인하세요.|Dawn has arrived. Check today's journal.
빗소리는 아직 멈추지 않는다.|The rain hasn't stopped.
문밖의 소식이 점점 줄어든다.|News from outside grows scarce.
도시가 잠든 뒤에도 우리는 깨어 있다.|We are still awake after the city sleeps.
화면 및 사운드 설정|Display and audio
캐릭터 움직임 줄이기|Reduce character motion
배경 음악 음량|Music volume
배경 음악|Background music
현재 음악|Now playing
음량|Volume
켜짐|On
꺼짐|Off
성공률|Success chance
구조 방송|Rescue signal
주파수 수신|Tune in
장비 준비|Equipment
보유 중|Owned
원정 출발|Dispatch
일지로 돌아가기|Return to journal
오늘의 일지로 돌아가기|Return to today's journal
파견 가능|Available
이미 원정 중|Already away
창 닫기|Close panel
설명 닫기|Dismiss notification
게임 종료|Game over
기록을 남기고 메인 메뉴로|Save record and return to menu
더 이상 선택할 수 없습니다|No choices remaining
텅 빈 거실|An Empty Living Room
응답한 구조 신호|A Signal Answered
생존 기록|Survival record
돌봄과 고립|Care and isolation
노동과 위험|Labor and risk
분배와 주거|Distribution and housing
정보와 불신|Information and distrust
기후와 환경|Climate and environment
사건|Event
탈수 위험|Dehydration risk
굶주림|Starving
위독|Critical
정신적 위기|Mental crisis
지침|Fatigued
마지막 식탁|The Last Seat at the Table
함께 남긴 불빛|The Light We Kept Together
잠긴 문 안의 생존자|Survivors Behind a Locked Door
살아남았으나 혼자가 되었다|Alive but Alone
서로를 놓지 않은 사람들|Those Who Held Together
불완전한 생존|Imperfect Survival
어떤 선택도 실행할 자원이 남지 않아 게임이 종료되었습니다.|You no longer have the supplies to make any choice.
사망, 이탈 또는 실종으로 돌아올 가족이 더는 없습니다.|No family member remains to return to the shelter.
한 사람만이 서른 번째 아침을 맞았습니다. 살아남기 위해 치른 대가가 빈 의자마다 남아 있습니다.|Only one person saw the thirtieth morning. Every empty chair bears the cost of survival.
명이 구조를 기다린 끝에 거실을 떠납니다.| family members leave the living room after being rescued.
명은 이웃과 물자를 나누며 살아남았습니다. 닫힌 문 밖에서도 서로의 이름을 기억하는 공동체가 다시 시작됩니다.| family members survived by sharing supplies. Beyond the closed door, a community begins again.
명은 살아남았지만 물자보다 먼저 믿음이 바닥났습니다. 문밖에는 함께 다음 계절을 준비할 사람이 남지 않았습니다.| family members survived, but trust ran out first. Nobody remains to face the next season together.
명은 살아남았습니다. 그러나 빼앗고 외면한 선택 때문에 도움을 청하거나 건넬 이웃이 남지 않았습니다.| family members survived. Their choices left no neighbors to turn to or offer help.
명은 완벽하지 않은 선택 속에서도 타인의 고통을 외면하지 않았습니다. 남은 신뢰가 다음 삶의 기반이 됩니다.| family members survived. Their choices were imperfect, but the trust they kept gives them a place to start again.
명이 서른 번째 아침을 맞았습니다. 살아남았지만 나누었던 순간과 외면했던 순간이 함께 새로운 공동체의 모습을 결정합니다.| family members saw the thirtieth morning. What they shared and what they withheld will shape the next community.
누군가 문을 두드립니다|Someone is knocking
오늘 밤, 누구에게 나눌까요|Who receives rations tonight?
가족 상태 기록|Family status record
환경 설정과 생존 안내|Settings and survival guide
거실에 남은 기록|Shelter journal
장비|Gear
라디오|Radio
방독면|Gas mask
지도·나침반|Map and compass
지도|Map
바리케이드|Barricade
기본|Base
지연과 실종 없음|No delays or disappearances
이웃 안내|Neighbor's guidance
선택|Choice
결과|Outcome
배급|Rations
생존|Survival
가족|Family
시간 초과|Time expired
원정 귀환 보고|Expedition return report
무사 귀환|Returned safely
부상 귀환|Returned injured
획득|Supplies gained
일 지연| days late
문을 열고 방문자를 맞는다|Open the door to the visitor
문을 잠근 채 물자를 건네며 신원을 확인한다|Keep the door locked, offer supplies, and ask who it is
응답하지 않고 문을 지킨다|Stay silent and guard the door
약탈자였다. 바리케이드가 버텨 물자 손실 없이 막았다.|It was a raider. The barricade held, and you lost no supplies.
약탈자가 밀고 들어왔다. 식량 최대 6, 식수 최대 4를 빼앗기고 부상을 입었다.|A raider broke in, stole up to 6 food and 4 water, and injured a family member.
침입을 시도한 약탈자였다. 비상 경보로 쫓았다. 배터리 최대 1 소모.|A raider tried to break in. The alarm drove them off at a cost of up to 1 battery.
방문자는 응답을 기다리다 떠났다. 누구였는지는 알 수 없다.|The visitor gave up waiting and left. You never learned who it was.
순회 의료인이었다. 구급약 4를 건넸다.|A traveling medic gave you 4 medicine.
구호대 연락병이었다. 식수 5와 구조 주파수 단서를 남겼다.|A relief team messenger left 5 water and a clue to the rescue frequency.
길을 잃은 피난민이었다. 식량 4를 나누고 다른 생존자들의 소식을 전했다.|A lost evacuee shared 4 food and news of other survivors.
정전 문자만 받은 아래층 주민들은 물이 차오르는 동안 기다렸다. 관리인이 남긴 종이 대피 명단 사이에서 예비 배터리 하나를 찾았다.|The downstairs residents received only a blackout notice and waited while the water rose. You find a spare battery tucked into the caretaker's paper evacuation list.
배급 앱을 쓰지 못한 주민들의 이름이 종이에 남아 있다. 명단 끝의 보관 위치를 따라가자 공용 식수 한 병이 남아 있었다.|A paper list records residents who could not use the ration app. A note at the bottom leads you to one bottle of communal drinking water.
문 앞의 공동 배급 상자|A Supply Box at the Door
숨겨진 연대 이벤트|Hidden solidarity event
상자를 받아들인다|Accept the supplies
그동안 도움을 받았던 이웃들이 문 앞에 공동 배급 상자를 두고 갔습니다.|Neighbors you helped have left a box of shared supplies at your door.
선택지 또는 Shift로 결과를 살펴보세요.|Choose an option or press Shift to explore an outcome.
음악을 조절하고, 하루를 진행하는 방법과 위험 조건을 다시 확인할 수 있습니다.|Adjust the music and review the rules of survival.
매일의 선택|Daily decisions
밤의 배급|Nightly rations
원정과 장비|Expeditions and gear
사회적 선택|Community choices
조작|Controls
일지에서 선택하거나 Shift를 누르면 가능한 현실이 열립니다. 각 현실에서 배급·치료·원정을 따로 준비하세요. 하루 마감 시 현재 현실만 다음 날로 이어집니다. 일지의 60초가 끝나면 첫 번째 가능한 현실이 열립니다.|Choose an option or press Shift to open a reality. Plan rations, treatment and expeditions separately in each reality. End the day to carry the current reality forward. When the 60-second journal timer ends, the first available reality opens.
선택 후 배급·치료에서 식량과 식수를 받을 가족을 지정합니다. 배급 계획은 매일 초기화됩니다. 식수 미배급 3일부터 심한 탈수와 사망 위험이 생깁니다.|After choosing, use Rations & Care to assign food and water. Plans reset daily. Three days without water can cause severe dehydration and death.
건강 0이면 사망합니다. 멘탈 0이면 이탈하거나 가족에게 피해를 줄 수 있습니다. 구급약 2로 치료하고 식량 1을 사용한 대화로 멘탈을 회복할 수 있습니다.|At zero health, a family member dies. At zero morale, they may leave or harm a relative. Treatment costs 2 medicine. Sharing 1 food over a conversation restores morale.
건강 30·멘탈 20 이상인 가족 한 명을 보낼 수 있습니다. 지도는 귀환 지연을 막고, 방독면은 오염 산업단지 성공률을 높이며 감염을 예방합니다.|Send one family member with at least 30 health and 20 morale. A map prevents delays. A gas mask improves the odds in the industrial zone and prevents infection.
이기심 30 이하로 DAY 18에 도달하면 숨겨진 공동체 보상이 발생합니다. DAY 30 결말은 생존 가족 수, 이기심, 공동체 신뢰에 따라 달라집니다.|Reaching Day 18 with self-interest at 30 or less unlocks a community reward. The Day 30 ending depends on survivors, self-interest and community trust.
J 일지 · R 배급 · E 원정 · SPACE 일시정지 · F11 전체화면 · ESC 열린 창 닫기|J Journal · R Rations · E Expeditions · Shift Switch reality · Space Pause · F11 Fullscreen · Esc Close panel
보급품|Supplies
문밖을 탐색|Explore outside
선택 후 자동 저장|Autosaves after decisions
밤 배급 결과|Nightly ration results
필요 자원|Required supplies
오늘의 일지로 돌아가기|Back to today's journal
파견 불가|Unavailable
원정 슬롯 사용 중 · 추가 파견 불가|An expedition is underway. Wait before sending anyone else.
출발 시 성공률|Starting success chance
기본 귀환|Expected return
기본 귀환까지|Until expected return:
예정일이 지났습니다. 지도 없이 길을 잃었다면 2~3일 더 걸릴 수 있습니다.|Overdue. Getting lost without a map can add two or three days.
성공 시|Possible reward:
지도 없음: 55% 확률로 2~3일 지연.|Without a map: 55% chance of a two- or three-day delay.
지도 휴대: 길 잃음으로 인한 지연 없음.|Map equipped: no delay from getting lost.
실패 시 부상, 드물게 실종. 오염 지역은 방독면이 없으면 40% 감염 위험.|Failure can cause injury or, rarely, disappearance. The industrial zone has a 40% infection risk without a gas mask.
지연 시 매일 건강 −5 · 갈증 +20.|Each day overdue costs 5 health and adds 20 thirst.
식량·식수 부족|Not enough food or water
원정은 한 번에 한 명만 가능합니다. 건강 30·멘탈 20 이상, 식량과 식수 각 2개가 필요합니다.|Send one person at a time. Requires 30 health, 20 morale, 2 food and 2 water.
문밖의 세 번 노크|Three Knocks at the Door
방문자 · 신원 불명|Visitor · identity unknown
`.trim().split('\n').map(line=>line.split('|'));
const englishDictionary = new Map(englishPhrases);
for (const [index, event] of EVENTS.entries()) {
  const [title,description,a,b] = ENGLISH_EVENTS[index];
  englishDictionary.set(event.title,title);
  englishDictionary.set(event.text,description);
  englishDictionary.set(event.choices[0].text,a);
  englishDictionary.set(event.choices[1].text,b);
}
englishDictionary.set('작은 협력이 이웃의 답례로 돌아왔다. 가족은 오늘의 선택을 기억한다.','Your neighbors return the favor. The family remembers this choice.');
englishDictionary.set('당장의 물자를 얻었다. 그러나 이웃과 가족 사이에 말하지 못한 것이 남았다.','You gain supplies, but something remains unspoken between your family and your neighbors.');
const englishMatcher = new RegExp([...englishDictionary.keys()].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');
function englishText(text) { return text.replace(englishMatcher, phrase=>englishDictionary.get(phrase)); }
function localizeGame(root) {
  document.documentElement.lang=gameLanguage;
  document.title=gameLanguage==='en'?'The Boiling Living Room':'임계점의 거실';
  if (gameLanguage!=='en') return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node=walker.currentNode;
    if (!node.parentElement.closest('.language-setting select')) node.nodeValue=englishText(node.nodeValue);
  }
  for(const el of root.querySelectorAll('[aria-label],[title],[alt]')) {
    for(const key of ['aria-label','title','alt']) if(el.hasAttribute(key)) el.setAttribute(key,englishText(el.getAttribute(key)));
  }
}
