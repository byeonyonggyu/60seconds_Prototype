from pathlib import Path
from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor


ROOT = Path(r"E:\VScode\Test0909")
SOURCE = ROOT / "임계점의_거실_개발자노트_v1.0.4.docx"
OUTPUT = ROOT / "임계점의_거실_최종_개발자_가이드_v1.0.8.docx"


def set_repeat_table_header(row):
    tr_pr = row._tr.get_or_add_trPr()
    tbl_header = OxmlElement("w:tblHeader")
    tbl_header.set(qn("w:val"), "true")
    tr_pr.append(tbl_header)


def shade_cell(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tc_pr.append(shd)
    shd.set(qn("w:fill"), fill)


def set_cell_margins(cell, top=90, start=100, bottom=90, end=100):
    tc = cell._tc
    tc_pr = tc.get_or_add_tcPr()
    tc_mar = tc_pr.first_child_found_in("w:tcMar")
    if tc_mar is None:
        tc_mar = OxmlElement("w:tcMar")
        tc_pr.append(tc_mar)
    for margin, value in (("top", top), ("start", start), ("bottom", bottom), ("end", end)):
        node = tc_mar.find(qn(f"w:{margin}"))
        if node is None:
            node = OxmlElement(f"w:{margin}")
            tc_mar.append(node)
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")


def replace_text_in_paragraph(paragraph, old, new):
    if old not in paragraph.text:
        return
    full = "".join(run.text for run in paragraph.runs)
    if old not in full:
        return
    changed = full.replace(old, new)
    if paragraph.runs:
        paragraph.runs[0].text = changed
        for run in paragraph.runs[1:]:
            run.text = ""
    else:
        paragraph.add_run(changed)


def style_inserted_paragraph(paragraph, heading=False):
    paragraph.paragraph_format.space_before = Pt(10 if heading else 0)
    paragraph.paragraph_format.space_after = Pt(5 if heading else 7)
    paragraph.paragraph_format.line_spacing = 1.18
    for run in paragraph.runs:
        run.font.name = "Malgun Gothic"
        run._element.rPr.rFonts.set(qn("w:eastAsia"), "맑은 고딕")
        run.font.color.rgb = RGBColor(0, 0, 0)
        run.font.size = Pt(14 if heading else 9.5)
        if heading:
            run.bold = True


doc = Document(SOURCE)

# Update the complete previous guide without losing its 50-event appendix.
for paragraph in doc.paragraphs:
    replace_text_in_paragraph(paragraph, "v1.0.4", "v1.0.8")
    replace_text_in_paragraph(paragraph, "1.0.4", "1.0.8")
for table in doc.tables:
    for row in table.rows:
        for cell in row.cells:
            for paragraph in cell.paragraphs:
                replace_text_in_paragraph(paragraph, "v1.0.4", "v1.0.8")
                replace_text_in_paragraph(paragraph, "1.0.4", "1.0.8")

if doc.paragraphs:
    title = doc.paragraphs[0]
    title.text = "임계점의 거실 최종 개발자 가이드"
    title.style = doc.styles["Title"]
    title.alignment = WD_ALIGN_PARAGRAPH.LEFT
    for run in title.runs:
        run.font.name = "Malgun Gothic"
        run._element.rPr.rFonts.set(qn("w:eastAsia"), "맑은 고딕")
        run.font.color.rgb = RGBColor(0, 0, 0)

if len(doc.paragraphs) > 1:
    subtitle = doc.paragraphs[1]
    subtitle.text = "v1.0.8 최종 빌드 기준 게임 시스템 구현 운영 및 배포 설명서"
    subtitle.alignment = WD_ALIGN_PARAGRAPH.LEFT
    for run in subtitle.runs:
        run.font.name = "Malgun Gothic"
        run._element.rPr.rFonts.set(qn("w:eastAsia"), "맑은 고딕")
        run.font.color.rgb = RGBColor(0, 0, 0)

for paragraph in doc.paragraphs:
    if paragraph.text.startswith("작성 기준 "):
        paragraph.text = "작성 기준 2026년 10월 8일"
        style_inserted_paragraph(paragraph)
        break

# Place the final-build additions immediately before Appendix A.
anchor = next((p for p in doc.paragraphs if p.text.strip().startswith("부록 A")), None)
if anchor is None:
    anchor = doc.add_paragraph("부록 A 전체 사건 목록")

sections = [
    ("13 시작 트레일러와 화면 진입", True),
    ("Windows EXE를 실행하면 검은 화면이 짧게 유지된 뒤 페이드 전환으로 GameTrailerVideo.mp4가 재생된다. 영상이 끝나면 다시 검게 페이드한 후 메인 화면을 연다. ESC는 트레일러를 즉시 건너뛰고, 트레일러 안내 문구에는 ESC 건너뛰기와 F11 전체화면 전환을 함께 표시한다. intro-ui.js는 영상 종료와 건너뛰기가 중복 호출되어도 메인 화면 전환을 한 번만 수행하도록 제어한다.", False),
    ("메인 화면에서는 GamePlayLobby_Bgm.mp3, 게임 진행 중에는 GamePlay_Bgm.mp3를 사용한다. 가족 전원 사망 게임 오버에는 GameOverDespair_Bgm.mp3, DAY 30 결산에는 GameEnding_Bgm.mp3를 사용한다. 설정에서 BGM 켜기와 끄기, 0부터 100퍼센트까지의 음량 조절, 게임 설명 확인이 가능하며 선택값은 다음 실행에도 유지된다.", False),
    ("14 Windows 아이콘과 작업표시줄", True),
    ("assets/game-icon-v1.png는 침수된 거실, 가족, 원형 벙커 문을 결합한 원본 이미지다. assets/game-icon.ico는 16, 24, 32, 48, 64, 128, 256픽셀 이미지를 포함한다. package.json의 win.icon 설정이 portable EXE 리소스 아이콘을 적용하고, main.js의 BrowserWindow icon과 app.setAppUserModelId 설정이 실행 중 창과 Windows 작업표시줄의 아이콘 및 앱 그룹을 고정한다.", False),
    ("Windows 탐색기는 ZIP 내부 EXE의 아이콘을 일반 응용 프로그램 아이콘으로 표시할 수 있다. 이는 압축 미리보기의 제한이며 파일 손상이 아니다. 배포받은 사용자는 ZIP을 먼저 풀고 EXE를 실행해야 한다. 이전 버전을 작업표시줄에 고정했다면 기존 항목을 해제하고 1.0.8 EXE를 다시 고정한다.", False),
    ("15 최종 빌드와 배포 절차", True),
    ("개발 PC에서는 패키지_설치.cmd를 처음 한 번 실행하고 게임_테스트_실행.cmd로 현재 소스를 점검한다. 배포본은 무설치_EXE_빌드.cmd 또는 npm.cmd run build로 생성한다. 최종 산출물은 release 폴더의 Boiling-Living-Room-1.0.8-portable.exe와 같은 이름의 ZIP이다. ZIP에는 해당 EXE 한 개가 들어가며, 빌드 스크립트가 출력한 SHA-256으로 원본 EXE와 ZIP 내부 EXE가 동일한지 확인할 수 있다.", False),
    ("최종 검증은 node game.test.cjs, node scripts/audio.test.cjs, node scripts/intro.test.cjs, node scripts/desktop.test.cjs 순서로 수행한다. 선택 효과와 생존 규칙, 저장 복구, 네 종류 BGM 전환, 트레일러, Electron 창, F11 전환, 아이콘 경로가 모두 통과해야 배포한다.", False),
]

for text, heading in sections:
    p = anchor.insert_paragraph_before(text)
    if heading:
        p.style = doc.styles["Heading 1"]
    style_inserted_paragraph(p, heading=heading)

# Add a compact final-build file matrix before the appendix.
table = doc.add_table(rows=1, cols=3)
table.style = "Table Grid"
headers = ["파일", "역할", "배포 확인"]
for index, text in enumerate(headers):
    cell = table.rows[0].cells[index]
    cell.text = text
    shade_cell(cell, "263238")
    cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
    set_cell_margins(cell)
    for p in cell.paragraphs:
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        for run in p.runs:
            run.bold = True
            run.font.color.rgb = RGBColor(255, 255, 255)
            run.font.name = "Malgun Gothic"
            run._element.rPr.rFonts.set(qn("w:eastAsia"), "맑은 고딕")
            run.font.size = Pt(9)
set_repeat_table_header(table.rows[0])

rows = [
    ("GameTrailerVideo.mp4", "최초 실행 트레일러", "재생 종료와 ESC 건너뛰기"),
    ("GamePlayLobby_Bgm.mp3", "메인 화면 BGM", "설정 음량과 재실행 유지"),
    ("GamePlay_Bgm.mp3", "게임 진행 BGM", "플레이 진입 시 자동 전환"),
    ("GameOverDespair_Bgm.mp3", "전원 사망 BGM", "절망 게임 오버에서 재생"),
    ("GameEnding_Bgm.mp3", "DAY 30 결산 BGM", "30일 엔딩에서 재생"),
    ("assets/game-icon.ico", "EXE와 작업표시줄 아이콘", "압축 해제 후 표시 확인"),
]
for r_index, values in enumerate(rows):
    cells = table.add_row().cells
    for c_index, value in enumerate(values):
        cells[c_index].text = value
        cells[c_index].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        set_cell_margins(cells[c_index])
        if r_index % 2:
            shade_cell(cells[c_index], "F2F5F6")
        for p in cells[c_index].paragraphs:
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT if c_index != 0 else WD_ALIGN_PARAGRAPH.CENTER
            for run in p.runs:
                run.font.name = "Malgun Gothic"
                run._element.rPr.rFonts.set(qn("w:eastAsia"), "맑은 고딕")
                run.font.size = Pt(8.5)

caption = anchor.insert_paragraph_before("표  최종 배포 자산 확인표")
caption.alignment = WD_ALIGN_PARAGRAPH.CENTER
style_inserted_paragraph(caption)
if caption.runs:
    caption.runs[0].bold = True

table.columns[0].width = Cm(5.2)
table.columns[1].width = Cm(5.0)
table.columns[2].width = Cm(6.0)
anchor._p.addprevious(table._tbl)

# Refresh core metadata and remove identifying author data.
props = doc.core_properties
props.title = "임계점의 거실 최종 개발자 가이드"
props.subject = "게임 시스템 구현 운영 저장 빌드 및 배포"
props.author = "Boiling Living Room"
props.last_modified_by = "Boiling Living Room"
props.comments = "v1.0.8 final developer guide"

doc.save(OUTPUT)
print(OUTPUT)
