import json, os, re
from pathlib import Path
from docx import Document
from docx.shared import Mm, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.section import WD_SECTION
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / '임계점의_거실_개발자노트_v1.0.4.docx'

raw = (ROOT / 'events.js').read_text(encoding='utf-8')
events = json.loads(raw[raw.index('['):raw.rindex(']')+1])

doc = Document()
sec = doc.sections[0]
sec.top_margin = Mm(18); sec.bottom_margin = Mm(17); sec.left_margin = Mm(19); sec.right_margin = Mm(19)

def set_cell_shading(cell, fill):
    tcPr = cell._tc.get_or_add_tcPr(); shd = tcPr.find(qn('w:shd'))
    if shd is None: shd = OxmlElement('w:shd'); tcPr.append(shd)
    shd.set(qn('w:fill'), fill)

def set_cell_margins(cell, top=90, start=110, bottom=90, end=110):
    tc = cell._tc; tcPr = tc.get_or_add_tcPr(); tcMar = tcPr.first_child_found_in('w:tcMar')
    if tcMar is None: tcMar = OxmlElement('w:tcMar'); tcPr.append(tcMar)
    for m, v in [('top',top),('start',start),('bottom',bottom),('end',end)]:
        node = tcMar.find(qn('w:'+m))
        if node is None: node=OxmlElement('w:'+m); tcMar.append(node)
        node.set(qn('w:w'), str(v)); node.set(qn('w:type'),'dxa')

def set_repeat_table_header(row):
    trPr = row._tr.get_or_add_trPr(); tblHeader=OxmlElement('w:tblHeader'); tblHeader.set(qn('w:val'),'true'); trPr.append(tblHeader)

def set_font(run, name='Malgun Gothic', size=10, bold=None, color='000000'):
    run.font.name=name; run._element.get_or_add_rPr().rFonts.set(qn('w:eastAsia'), name)
    run.font.size=Pt(size); run.font.color.rgb=RGBColor.from_string(color)
    if bold is not None: run.bold=bold

styles=doc.styles
for style_name, size, bold, space_before, space_after in [
    ('Normal',9.5,False,0,5),('Title',27,True,0,13),('Subtitle',11,False,0,12),
    ('Heading 1',18,True,14,7),('Heading 2',13,True,10,5),('Heading 3',10.5,True,7,3)]:
    st=styles[style_name]; st.font.name='Malgun Gothic'; st._element.rPr.rFonts.set(qn('w:eastAsia'),'Malgun Gothic'); st.font.size=Pt(size); st.font.bold=bold; st.font.color.rgb=RGBColor(0,0,0)
    st.paragraph_format.space_before=Pt(space_before); st.paragraph_format.space_after=Pt(space_after); st.paragraph_format.line_spacing=1.18

def p(text='', style=None, bold_lead=None):
    para=doc.add_paragraph(style=style)
    if bold_lead and text.startswith(bold_lead):
        a=para.add_run(bold_lead); set_font(a,bold=True)
        b=para.add_run(text[len(bold_lead):]); set_font(b)
    else:
        r=para.add_run(text); set_font(r, size=9.5)
    para.paragraph_format.keep_together=True
    return para

def bullet(text, level=0):
    para=doc.add_paragraph(style='List Bullet' if level==0 else 'List Bullet 2'); r=para.add_run(text); set_font(r,size=9.3); para.paragraph_format.space_after=Pt(2); return para

def numbered(text):
    para=doc.add_paragraph(style='List Number'); r=para.add_run(text); set_font(r,size=9.3); para.paragraph_format.space_after=Pt(2); return para

def table(headers, rows, widths=None, font_size=8.5):
    t=doc.add_table(rows=1, cols=len(headers)); t.alignment=WD_TABLE_ALIGNMENT.CENTER; t.style='Table Grid'; t.autofit=False
    hdr=t.rows[0]; set_repeat_table_header(hdr)
    for i,h in enumerate(headers):
        c=hdr.cells[i]; set_cell_shading(c,'30343B'); set_cell_margins(c); c.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.CENTER
        pr=c.paragraphs[0]; pr.alignment=WD_ALIGN_PARAGRAPH.CENTER; r=pr.add_run(h); set_font(r,size=8.4,bold=True,color='FFFFFF')
        if widths: c.width=Mm(widths[i])
    for ri,row in enumerate(rows):
        cells=t.add_row().cells
        for i,val in enumerate(row):
            c=cells[i]; set_cell_margins(c); c.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.CENTER
            if ri%2: set_cell_shading(c,'F3F5F6')
            pr=c.paragraphs[0]; pr.alignment=WD_ALIGN_PARAGRAPH.CENTER if i==0 and len(headers)>2 else WD_ALIGN_PARAGRAPH.LEFT
            r=pr.add_run(str(val)); set_font(r,size=font_size)
            if widths: c.width=Mm(widths[i])
    doc.add_paragraph().paragraph_format.space_after=Pt(1)
    return t

def page_break(): doc.add_page_break()

# Cover
title=doc.add_paragraph(style='Title'); title.alignment=WD_ALIGN_PARAGRAPH.LEFT
r=title.add_run('임계점의 거실 개발자 노트'); set_font(r,size=27,bold=True)
sub=doc.add_paragraph(style='Subtitle'); r=sub.add_run('v1.0.4 최종 구현 기준 · 게임 규칙 UI 오디오 저장 배포'); set_font(r,size=11,color='444444')
p('이 문서는 Boiling Living Room 1.0.4 portable의 실제 구현을 기준으로 게임의 전체 동작을 설명한다. 개발자는 이 문서만으로 하루 진행 순서, 자원과 인물 상태 계산, 선택의 사회적 의미, 원정과 방문자 처리, 결말 분기, 화면 인터페이스, 상황별 배경 음악, 저장 방식과 Windows 배포 구성을 확인할 수 있다.')
p('핵심 결론은 두 가지다. 첫째, 생존은 매일의 사건 선택과 배급 계획, 치료, 장비 및 원정을 함께 관리해야 유지된다. 둘째, 이기심이 낮은 플레이는 DAY 18의 숨겨진 연대 보상으로 생존 자원을 돌려받으며, DAY 30 결말은 최종 이기심과 공동체 신뢰 및 생존 가족 수에 따라 달라진다.')
table(['문서 기준','내용'],[
    ['대상 빌드','Boiling Living Room 1.0.4 portable'],['게임 기간','최대 30일'],['사건 수','50개 사건 100개 선택지'],['가족 수','민우 수경 준호 서연 4명'],['저장 형식','localStorage 기반 v2 자동 저장'],['작성 기준','survival-engine.js · survival-ui.js · events.js · save-game.js · audio-ui.js · main.js · package.json']],[38,132],9)
p('문서 버전 2026년 10월 6일', bold_lead='문서 버전')
doc.add_heading('최종 버전 변경 요약', level=2)
table(['영역','v1.0.4 구현 내용'],[
 ['오디오','시작 화면·일반 플레이·전원 사망·DAY 30 생존에 각각 다른 BGM 자동 전환'],['설정','시작 화면과 게임 중 배경 음악 켜기·끄기 및 0~100퍼센트 음량 조절'],['게임 안내','플레이 중 설정 패널에서 선택·배급·상태·원정·사회 지표·조작법 확인'],['화면','시작 화면과 플레이 HUD에 F11 안내, 전체화면 전환 직후 상태 알림'],['배포','네 개 MP3와 모든 웹 자산을 ASAR 기반 portable EXE에 포함']],[38,132],8.7)

page_break()
doc.add_heading('1 시스템 개요', level=1)
doc.add_heading('1.1 게임의 목적', level=2)
p('플레이어는 침수 재난 이후 대피소에 남은 가족 네 명을 최대 30일까지 생존시킨다. 매일 하나의 사회 문제 사건을 결정하고, 밤에는 식량과 식수를 배급하며 필요하면 치료와 정서 돌봄을 수행한다. 장비를 준비해 원정을 보내거나 구조 방송을 수신할 수도 있다.')
p('사건은 노인 고립, 불안정 노동, 빈부 격차, 정보 단절, 환경 재난을 다룬다. 대부분의 선택은 생존 자원과 윤리적 비용을 교환한다. 이기적인 선택은 단기 자원을 늘리기 쉽지만 이기심을 높이고 공동체 신뢰와 가족 가치 지표를 낮춘다.')
doc.add_heading('1.2 핵심 상태 흐름', level=2)
for text in ['DAY 시작과 사건 제시','60초 안에 가능한 선택 실행','결과 기록과 밤 단계 전환','배급 치료 대화 원정 장비 준비','하루 마감과 생존 피해 계산','원정 귀환 구조 및 종료 조건 확인','다음 DAY 사건 제시 또는 결말 표시']:
    numbered(text)
doc.add_heading('1.3 하루 단계와 시간', level=2)
table(['단계','phase 값','시간 진행','주요 동작'],[
 ['사건 결정','decision','일지를 열었을 때만 60초 감소','선택 비용 확인 선택 실행'],['밤 준비','night','정지','배급 치료 대화 원정 장비 구조 방송'],['DAY 전환','transitioning','정지','야간 계산 귀환 판정 종료 판정 다음 사건'],['패널 닫힘','모든 단계','정지','거실 상태 확인']],[25,25,35,85])
p('시간이 0이 되면 비용을 감당할 수 있는 첫 번째 선택을 자동 실행한다. 가능한 선택이 하나도 없으면 선택 불가 결말로 즉시 종료한다.')

doc.add_heading('2 시작 상태와 데이터 모델', level=1)
doc.add_heading('2.1 초기 자원과 사회 지표', level=2)
table(['항목','초기값','범위와 용도'],[
 ['식량',40,'배급 대화 원정 장비 사건 비용'],['식수',44,'배급 원정 사건 비용'],['비상금',22,'장비와 사건 비용'],['구급약',14,'치료 방독면 사건 비용'],['배터리',24,'라디오 장비 사건 비용'],['이기심',18,'0부터 100 사회적 선택 누적'],['공동체 신뢰',30,'0부터 100 이기심 변화와 반대로 이동']],[32,24,114])
doc.add_heading('2.2 가족별 기본 상태', level=2)
table(['인물','가치 지표','건강','멘탈','가치 초기값'],[
 ['민우','생존 효율',80,70,60],['수경','인도주의 연대',80,70,60],['준호','미래 신뢰',80,70,65],['서연','기후 멘탈',80,70,60]],[28,52,24,24,32])
p('모든 인물은 허기 0, 갈증 0, 부상 0, 감염 없음으로 시작한다. 건강이 0이면 사망한다. 멘탈이 0이면 이탈 또는 가족 간 충돌이 발생할 수 있다.')

doc.add_heading('3 사건 선택과 사회 지표', level=1)
doc.add_heading('3.1 선택 실행 규칙', level=2)
bullet('선택 비용의 모든 자원이 현재 보유량 이하여야 실행할 수 있다.')
bullet('장비 요구가 있는 선택은 해당 장비를 보유해야 한다.')
bullet('선택 실행 후 비용 차감, 보상 지급, 가족 가치와 멘탈 변경, 이기심과 신뢰 변경 순서로 처리한다.')
bullet('한 사건에서 선택은 한 번만 가능하며 실행 후 밤 단계로 전환한다.')
bullet('가능한 선택이 0개이면 gameOverReason이 no choices가 된다.')
doc.add_heading('3.2 이기심과 공동체 신뢰 계산', level=2)
p('선택의 selfishness 값이 +5이면 이기심은 5 증가하고 공동체 신뢰는 5 감소한다. 값이 -5이면 이기심은 5 감소하고 공동체 신뢰는 5 증가한다. 두 값은 0부터 100 사이로 제한한다. 방문자 선택과 일부 결과도 같은 원칙을 사용한다.')
table(['선택 성격','이기심 변화','공동체 신뢰 변화','가족 가치 경향'],[
 ['돌봄 연대 공정 분배','감소','증가','수경 준호 서연 중심 증가'],['착취 독점 외면','증가','감소','관련 인물 가치와 멘탈 감소'],['생존 효율과 안전 계획','상황별','상황별','민우 가치 증가 가능'],['환경 복구 공동 자원','감소 경향','증가 경향','서연 기후 멘탈 증가']],[45,30,38,57])
doc.add_heading('3.3 가족 가치의 실제 효과', level=2)
p('현재 직접적인 수치 효과는 원정 성공률에 연결된다. 원정자의 가치 지표가 70 이상이면 성공률이 10퍼센트포인트 증가한다. 가치 지표는 결말 문장을 직접 바꾸지 않으며 가족 상태 카드와 선택 결과에 기록된다.')
doc.add_heading('3.4 숨겨진 연대 보상 이벤트', level=2)
p('DAY 18에 진입했거나 그 이후인 첫 판정 시점에 이기심이 30 이하이면 문 앞의 공동 배급 상자 이벤트가 한 번만 발생한다. 이전 저장이 이미 DAY 18을 지났더라도 아직 보상을 받지 않았고 조건을 충족하면 다음 DAY 전환에서 발동한다. 이 시스템은 연대와 환경 보호 선택이 단기 손해만 만드는 문제를 보완하고, 공동체에 베푼 행동이 재난 생존망으로 돌아온다는 주제를 게임 규칙으로 보여준다.')
table(['항목','구현 내용'],[
 ['발동 조건','DAY 18 이상 · 이기심 30 이하 · 아직 보상을 받지 않음'],['이벤트 제목','문 앞의 공동 배급 상자'],['식량과 식수','식량 +6 · 식수 +6'],['치료와 전력','구급약 +2 · 배터리 +2'],['사회 지표','공동체 신뢰 +10'],['가족 상태','현재 생존한 가족 전원의 멘탈 +10'],['중복 방지','communityBenefitClaimed 값으로 게임당 1회만 적용'],['안내 방식','전용 전체 화면 이벤트와 일지 로그에 보상 내역 표시']],[42,128])

doc.add_heading('4 배급 허기 갈증 치료', level=1)
doc.add_heading('4.1 매일 배급', level=2)
p('DAY 1은 전원 식량과 식수 배급 예정으로 시작한다. 하루가 넘어가면 생존자의 다음 날 배급 계획을 모두 해제한다. 따라서 DAY 2부터 플레이어는 매일 식량과 식수를 다시 지정해야 한다. 배급 화면은 적용 전후 예상 허기와 갈증을 표시한다.')
table(['상황','즉시 변화','연속 미배급 변화','추가 효과'],[
 ['식량 배급','식량 1 소비 허기 -70','미식사 일수 0','손실이 없고 충분히 먹고 마시면 회복 가능'],['식량 미배급','허기 +32 멘탈 -6','건강 -4 -10 -16 -22 이후 최대 -24','첫날부터 배고픔 상태 표시'],['식수 배급','식수 1 소비 갈증 -80','미급수 일수 0','갈증을 빠르게 해소'],['식수 미배급','갈증 +38 멘탈 -7','건강 -6 -14 -22 이후 최대 -28','첫날부터 갈증 상태 표시'],['심한 탈수','미급수 3일부터 건강 -35 추가','미급수 3일 35퍼센트 사망 위험','미급수 4일이면 생존 불가']],[31,50,53,36],8.2)
p('감염은 하루 건강 -6, 부상이 1 이상이면 하루 건강 -3을 추가한다. 해당 날짜에 건강 손실이 없고 식사와 식수를 모두 받았으며 허기와 갈증이 30 미만이면 건강 +2, 멘탈 +1을 회복한다.')
doc.add_heading('4.2 치료와 정서 돌봄', level=2)
table(['행동','비용','효과','제한'],[
 ['치료','구급약 2','건강 +18 부상 -12 감염 제거','인물별 하루 1회'],['대화','식량 1','멘탈 +15','인물별 하루 1회']],[28,32,66,44])
p('치료와 대화는 실행 즉시 전후 수치를 알림으로 표시한다. 밤 배급 결과도 가족별로 물과 식사 여부 및 갈증과 허기의 전후 수치를 알림에 기록한다.')

doc.add_heading('5 건강 멘탈 사망과 이탈', level=1)
table(['조건','처리','화면 상태'],[
 ['건강 0','alive를 false로 변경하고 사망일 기록','사망 빈자리와 DAY 표시'],['멘탈 0','50퍼센트 확률 또는 혼자 남았으면 자원 일부를 들고 이탈','이탈 빈자리'],['멘탈 0 충돌','다른 생존자 건강 -12 부상 +8 본인 멘탈 20','부상 상태'],['전원 사망 이탈 실종','family lost 결말','텅 빈 거실 안내']],[43,79,48])

doc.add_heading('6 원정 시스템', level=1)
doc.add_heading('6.1 파견 조건', level=2)
bullet('동시에 한 명만 원정할 수 있다.')
bullet('건강 30 이상, 멘탈 20 이상이며 집에 있는 생존자만 파견할 수 있다.')
bullet('출발 비용은 식량 2와 식수 2다.')
bullet('원정 중에는 집의 배급과 치료 대상에서 제외된다.')
bullet('진행 중인 원정이 있으면 원정 슬롯을 잠그고 다른 가족을 보낼 수 없다.')
doc.add_heading('6.2 지역과 보상', level=2)
table(['지역','기본 일수','기본 성공률','성공 보상','특수 위험'],[
 ['침수된 시장',2,'65퍼센트','식량 +12 식수 +10','실패 시 부상 또는 실종'],['폐쇄된 진료소',2,'55퍼센트','구급약 +8 비상금 +5','실패 시 부상 또는 실종'],['오염 산업단지',3,'40퍼센트','식량 +14 식수 +12 배터리 +8','방독면 없으면 40퍼센트 감염']],[36,27,29,50,46])
doc.add_heading('6.3 성공률과 귀환', level=2)
p('성공률은 지역 기본값에 가치 지표 70 이상 보너스 +10퍼센트포인트를 더하고, 부상 중이면 15퍼센트포인트를 뺀다. 산업단지는 방독면 보유 시 40퍼센트포인트를 더한다. 최종 성공률은 10퍼센트에서 95퍼센트 사이로 제한한다.')
bullet('지도와 나침반이 없으면 55퍼센트 확률로 귀환이 2일 또는 3일 지연된다.')
bullet('지연 1일당 건강 -5, 갈증 +20이며 멘탈 -6이 한 번 적용된다.')
bullet('실패 귀환은 건강 -18, 부상 +12, 멘탈 -10이며 빈손이다.')
bullet('실패 후 실종 확률은 지도 보유 시 5퍼센트, 미보유 시 15퍼센트다.')
bullet('귀환 보고는 획득 자원, 빈손 여부, 건강과 부상 변화, 감염, 지연 피해를 한 화면에 표시한다.')

doc.add_heading('7 장비 구조 방송 방문자', level=1)
doc.add_heading('7.1 장비', level=2)
table(['장비','제작 비용','효과'],[
 ['방독면','구급약 2 비상금 4','산업단지 성공률 +40퍼센트포인트 감염 예방'],['지도 나침반','비상금 3 배터리 1','원정 지연 방지 실종 확률 감소'],['바리케이드','배터리 3 식량 2','약탈자 침입 시 물자와 부상 손실 방지'],['라디오','초기 보유','배터리 2로 날짜별 구조 신호 수신']],[34,52,84])
doc.add_heading('7.2 구조 루트', level=2)
p('서로 다른 날 라디오를 사용하면 radioProgress가 최대 3까지 증가한다. 군인 방문자도 단서를 1 증가시킬 수 있다. 신호 3개를 확보하고 DAY 20 이상이며 진행 중 원정이 없을 때 구조 결말이 발생한다.')
doc.add_heading('7.3 방문자', level=2)
p('DAY가 5의 배수이면 일반 사건 대신 의무병, 피난민, 약탈자, 군인 중 하나가 무작위로 방문한다. 문 열기, 물자를 건네며 확인, 무시 중 하나를 선택한다.')
table(['방문자','주요 결과'],[
 ['약탈자','바리케이드가 있으면 무손실 방어. 문을 열면 식량 최대 6 식수 최대 4 손실과 건강 -15 부상 +8'],['의무병','문을 열거나 확인하면 구급약 +4'],['군인','식수 +5 구조 신호 단서 +1'],['피난민','식량 +4 공동체 신뢰 +8'],['무시','정체를 확인하지 못한 채 떠남']],[35,135])

doc.add_heading('8 게임 종료 조건과 실제 문장', level=1)
p('종료 우선순위는 야간 피해와 전원 상실 확인, 구조 조건, DAY 30 생존, 다음 사건의 선택 가능 여부 순서로 적용된다. 게임 종료 시 살아 있는 가족 수와 각 가족의 현재 상태를 함께 표시한다. DAY 30 생존은 아래 8.1의 여섯 문구 중 하나를 사용한다.')
table(['gameOverReason','발생 조건','제목','본문 문장'],[
 ['rescued','신호 3개 DAY 20 이상 원정 없음','응답한 구조 신호','가족 N명이 구조를 기다린 끝에 거실을 떠납니다.'],
 ['survived','DAY 30 밤을 마감','사회 지표에 따라 6종','8.1의 조건표에 따라 제목과 본문 결정'],
 ['family-lost','생존 가족 0명','텅 빈 거실','사망, 이탈 또는 실종으로 돌아올 가족이 더는 없습니다.'],
 ['no-choices','사건에서 실행 가능한 선택 0개','더 이상 선택할 수 없습니다','어떤 선택도 실행할 자원이 남지 않아 게임이 종료되었습니다.']],[31,47,39,53],8.1)
doc.add_heading('8.1 DAY 30 선택 의존 결말 문구', level=2)
p('아래 순서대로 조건을 검사하며 먼저 일치한 한 가지 결말만 표시한다. 따라서 생존자 1명 결말이 가장 우선이고, 공동체 생존, 가치 붕괴, 개인 생존, 불완전한 연대, 중립 결말 순서로 판정한다.')
table(['판정 순서','조건','제목','실제 본문 문장'],[
 ['1','생존자 1명','마지막 식탁','한 사람만이 서른 번째 아침을 맞았습니다. 살아남기 위해 치른 대가가 빈 의자마다 남아 있습니다.'],
 ['2','이기심 30 이하 · 신뢰 60 이상','함께 남긴 불빛','가족 N명은 이웃과 물자를 나누며 살아남았습니다. 닫힌 문 밖에서도 서로의 이름을 기억하는 공동체가 다시 시작됩니다.'],
 ['3','이기심 80 이상 또는 신뢰 10 이하','잠긴 문 안의 생존자','가족 N명은 살아남았지만 물자보다 먼저 믿음이 바닥났습니다. 문밖에는 함께 다음 계절을 준비할 사람이 남지 않았습니다.'],
 ['4','이기심 60 이상 또는 신뢰 30 미만','살아남았으나 혼자가 되었다','가족 N명은 살아남았습니다. 그러나 빼앗고 외면한 선택 때문에 도움을 청하거나 건넬 이웃이 남지 않았습니다.'],
 ['5','이기심 50 이하 · 신뢰 35 이상','서로를 놓지 않은 사람들','가족 N명은 완벽하지 않은 선택 속에서도 타인의 고통을 외면하지 않았습니다. 남은 신뢰가 다음 삶의 기반이 됩니다.'],
 ['6','위 조건에 해당하지 않음','불완전한 생존','가족 N명이 서른 번째 아침을 맞았습니다. 살아남았지만 나누었던 순간과 외면했던 순간이 함께 새로운 공동체의 모습을 결정합니다.']],[20,42,40,68],7.7)
p('N은 DAY 30 종료 시점에 살아 있고 이탈 또는 실종 상태가 아닌 가족 수로 치환한다. 구조 결말, 전원 상실 결말, 선택 불가 결말은 사회 지표와 관계없이 8장의 기본 종료 문구를 사용한다.')

doc.add_heading('9 저장 이어하기와 Electron', level=1)
bullet('저장 키는 boiling living room save v2이며 이전 정상 저장을 backup 키에 보관한다.')
bullet('사건 덱, RNG 상태, 원정 성공 및 감염 판정, 가족 상태, 자원, 숨겨진 연대 보상 수령 여부, 로그를 함께 저장한다.')
bullet('이어하기는 일시정지 상태로 시작하며 선택 시간은 1초부터 60초 범위로 복원한다.')
bullet('v1 저장은 건강과 사기를 v2 건강과 멘탈로 이전하고 새 시스템 값은 기본값으로 채운다.')
bullet('Electron 기본 창은 1280 곱하기 720, 메뉴바 숨김, F11 전체화면 전환을 사용한다.')
bullet('F11 전환 시 renderer에 electron fullscreen change 이벤트를 전달해 전체화면 또는 창 화면 상태 알림을 표시한다.')

doc.add_heading('10 오디오와 설정 인터페이스', level=1)
doc.add_heading('10.1 상황별 BGM 전환', level=2)
p('audio-ui.js의 desiredBgmKey 함수가 현재 state를 읽어 재생할 곡을 결정한다. render가 실행될 때 syncBgm이 호출되며, 화면 상태가 바뀌면 이전 곡을 정지하고 재생 위치를 0으로 되돌린 뒤 새 곡을 반복 재생한다.')
table(['게임 상태','키','음원 파일','동작'],[
 ['시작 화면','lobby','GamePlayLobby_Bgm.mp3','메인 메뉴가 표시되는 동안 반복 재생'],['일반 플레이','gameplay','GamePlay_Bgm.mp3','게임 시작부터 종료 조건 확정 전까지 반복 재생'],['가족 전원 사망','despair','GameOverDespair_Bgm.mp3','gameOverReason이 family-lost가 되는 즉시 전환'],['DAY 30 생존','ending','GameEnding_Bgm.mp3','gameOverReason이 survived가 되는 즉시 전환'],['구조·선택 불가 종료','없음','재생 없음','기존 곡을 정지하고 종료 안내에 집중']],[35,24,58,53],8.2)
doc.add_heading('10.2 음악 설정과 저장', level=2)
bullet('배경 음악은 기본적으로 켜져 있고 최초 음량은 45퍼센트다.')
bullet('시작 화면 설정과 플레이 화면 설정·안내 패널에서 동일한 켜기·끄기 및 음량 값을 사용한다.')
bullet('boiling living room bgm enabled와 bgm volume 키를 localStorage에 저장해 다음 실행에도 유지한다.')
bullet('이전 title bgm 설정 키가 있으면 새 공통 설정으로 읽어 기존 사용자 설정을 보존한다.')
bullet('Electron은 autoplay policy를 no user gesture required로 설정한다. 일반 브라우저에서 자동 재생이 차단되면 첫 클릭 또는 키 입력 뒤 재생을 다시 시도한다.')
doc.add_heading('10.3 게임 중 설정·안내 패널', level=2)
p('플레이 HUD의 설정·안내 버튼으로 패널을 연다. 패널은 현재 재생 상황과 음량을 보여주고, 매일의 선택, 밤 배급, 건강과 멘탈, 원정과 장비, 사회적 선택, 단축키를 여섯 개 설명 카드로 제공한다. 설정 패널을 여는 동안 사건 선택 시간은 진행되지 않는다.')
table(['안내 항목','핵심 설명'],[
 ['매일의 선택','일지를 펼친 동안 60초 진행, 시간 종료 시 가능한 선택 자동 실행'],['밤의 배급','매일 식량과 식수 대상을 재지정, 식수 미배급 3일부터 심한 탈수 위험'],['가족 상태','건강 0 사망, 멘탈 0 이탈 또는 충돌, 치료와 대화로 회복'],['원정과 장비','한 명만 파견, 건강 30·멘탈 20 필요, 지도와 방독면의 위험 감소'],['사회적 선택','DAY 18 저이기심 보상과 DAY 30 결말 분기'],['조작','J 일지 · R 배급 · E 원정 · SPACE 일시정지 · F11 전체화면 · ESC 닫기']],[38,132],8.5)

doc.add_heading('11 Windows portable 배포', level=1)
p('package.json의 electron-builder 설정은 x64 portable 단일 EXE를 생성한다. main.js, HTML, CSS, 게임 스크립트, 캐릭터와 배경 이미지, 네 개 MP3가 ASAR 패키지에 포함된다. build-portable.cjs는 임시 NTFS 경로에서 빌드한 뒤 release 폴더에 EXE와 ZIP을 만들고 EXE SHA-256을 출력한다.')
table(['항목','현재 값'],[
 ['제품 버전','1.0.4'],['배포 파일','Boiling-Living-Room-1.0.4-portable.zip'],['기본 창','1280 × 720 · 최소 800 × 600'],['메뉴','상단 메뉴바 숨김'],['전체화면','F11 토글 및 화면 상태 알림'],['사용자 데이터','%APPDATA%\\BoilingLivingRoom'],['패키지 음원','GamePlayLobby_Bgm.mp3 · GamePlay_Bgm.mp3 · GameOverDespair_Bgm.mp3 · GameEnding_Bgm.mp3']],[42,128],8.5)

doc.add_heading('12 개발 검증 기준', level=1)
table(['영역','필수 검증'],[
 ['사건','50개 사건과 100개 선택지 비용 보상 가치 변화 검증'],['배급','미배급 첫날 허기 32 갈증 38 발생 및 다음 배급 시 0 회복'],['생존','굶주림 탈수 감염 부상 중첩과 건강 0 사망'],['원정','장비 보너스 지연 실종 감염 귀환 보고와 자원 보상'],['보상','DAY 18 이기심 30 이하 자동 발동 · 정확한 자원과 멘탈 변화 · 게임당 1회'],['종료','구조 전원 상실 선택 불가 및 DAY 30 사회 지표 6개 분기'],['오디오','로비·플레이·전원 사망·DAY 30 음악 전환, 음소거와 음량 저장'],['저장','v2 왕복 백업 복구 v1 이전 손상 저장 거부와 신규 보상 상태 기본값'],['데스크톱','창 크기 메뉴 숨김 F11 알림 격리 저장 경로 portable 빌드']],[34,136])

page_break()
doc.add_heading('부록 A 전체 사건 목록', level=1)
p('아래 목록은 events.js의 실제 50개 사건과 두 선택지를 요약한다. 비용과 보상은 식량, 식수, 비상금, 구급약, 배터리 순으로 표시하며 가족 가치와 멘탈 변화는 선택지 원문에 포함된 경우 함께 기록한다.')

def res_text(choice):
    bits=[]
    labels={'food':'식량','water':'식수','money':'비상금','medicine':'구급약','battery':'배터리'}
    people={'dad':'민우','mom':'수경','son':'준호','daughter':'서연'}
    for k,v in choice.get('cost',{}).items(): bits.append(f"{labels[k]} -{v}")
    for k,v in choice.get('gain',{}).items(): bits.append(f"{labels[k]} +{v}")
    if choice.get('selfishness'): bits.append(f"이기심 {choice['selfishness']:+d}")
    for k,v in choice.get('values',{}).items(): bits.append(f"{people[k]} 가치 {v:+d}")
    for k,v in choice.get('mental',{}).items(): bits.append(f"{people[k]} 멘탈 {v:+d}")
    return ' · '.join(bits) or '수치 변화 없음'

rows=[]
for e in events:
    a,b=e['choices']
    rows.append([e['id'].split('-')[1], f"{e['tag']}\n{e['title']}", f"{a['text']}\n{res_text(a)}", f"{b['text']}\n{res_text(b)}"])
table(['번호','주제와 사건','선택 A','선택 B'],rows,[13,43,57,57],7.2)

doc.add_heading('부록 B 사건 주제 구성', level=1)
topic_rows=[]
for tag in dict.fromkeys(e['tag'] for e in events):
    group=[e for e in events if e['tag']==tag]
    topic_rows.append([tag,len(group),', '.join(e['title'] for e in group)])
table(['주제','사건 수','사건 제목'],topic_rows,[38,20,112],8)

# Footer
for section in doc.sections:
    footer=section.footer.paragraphs[0]; footer.alignment=WD_ALIGN_PARAGRAPH.CENTER
    r=footer.add_run('임계점의 거실 개발자 노트 · v1.0.4'); set_font(r,size=8,color='666666')

doc.core_properties.title='임계점의 거실 개발자 노트 v1.0.4'
doc.core_properties.subject='게임 규칙 UI 오디오 저장 결말 Windows 배포 개발 기준'
doc.core_properties.author='Boiling Living Room Development'
doc.save(OUT)
print(OUT)
