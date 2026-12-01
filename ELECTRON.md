# Windows 실행 및 무설치 EXE

## 더블클릭으로 사용

1. `패키지_설치.cmd` 또는 `package-install.cmd`: 개발 패키지 설치. 처음 한 번은 인터넷 연결이 필요합니다.
2. `게임_테스트_실행.cmd` 또는 `run-game.cmd`: 현재 소스를 Electron으로 실행. 패키지가 없으면 먼저 설치합니다.
3. `무설치_EXE_빌드.cmd` 또는 `build-portable.cmd`: `release/Boiling-Living-Room-1.0.0-portable.exe` 생성.

빌드된 EXE는 Node.js/npm 없이 실행할 수 있습니다. EXE를 다른 폴더로 복사해도 됩니다. 시작 시 내부 파일을 임시 폴더로 푸는 시간이 필요합니다. Electron 런타임을 포함하므로 파일 크기는 일반 웹 파일보다 큽니다.

## npm이 설치된 터미널

프로젝트 폴더의 PowerShell에서 아래 순서로 실행합니다. `npm.cmd`는 PowerShell의 npm.ps1 실행 정책 문제를 피합니다.

```powershell
cd E:\VScode\Test0909
npm.cmd install
npm.cmd start
# 게임 창을 닫은 뒤
npm.cmd run build
```

설치 명령은 처음 실행하거나 의존성이 바뀔 때만 필요합니다. 게임 내용 수정 후에는 다시 빌드하면 됩니다. 압축 해제된 실행 폴더만 빠르게 만들려면 `npm.cmd run build:dir`를 사용합니다.

## npm을 찾을 수 없을 때

위 더블클릭 파일들은 `scripts/desktop.ps1`을 사용합니다. 시스템 Node.js/npm, 표준 Node.js 설치 폴더, Codex의 번들 Node.js/pnpm 순으로 확인합니다. SmartMediaTestFolder에서 사용한 pnpm 대체 방식을 적용했으며 사용자 이름은 고정하지 않았습니다.

터미널에서도 다음 순서로 사용할 수 있습니다.

```powershell
.\package-install.cmd
.\run-game.cmd
.\build-portable.cmd
```

둘 다 없는 PC에서 소스 빌드를 하려면 공식 https://nodejs.org/ 의 Node.js LTS(22.12 이상)를 설치하고 터미널을 다시 여세요. 완성된 EXE만 실행하는 PC에는 설치할 필요가 없습니다. 별도의 전역 실행 정책 변경이나 관리자 실행은 필요하지 않습니다.

E: 드라이브가 exFAT이므로 pnpm은 심볼릭 링크 없는 hoisted 방식으로 설치합니다. 빌드 임시 파일은 Windows 임시 폴더에 만들고 완성된 EXE만 release로 옮깁니다. Electron 바이너리는 Windows 기본 curl(없으면 PowerShell)로 공식 GitHub에서 받아 공식 체크섬을 검증한 뒤 Electron 설치기로 압축을 풉니다. 다운로드 캐시는 `%LOCALAPPDATA%\electron\Cache`입니다.

## 창과 저장

- 기본 게임 영역: 1280×720. 메뉴바 없음. F11로 전체화면 켜기/끄기.
- 저장 위치: `%APPDATA%\BoilingLivingRoom`의 Chromium 로컬 저장소. EXE의 임시 압축 해제 경로와 분리하여 다음 실행에도 보존합니다.
- 웹 브라우저 저장과 Electron 저장은 서로 별개입니다. 브라우저의 기존 기록을 자동으로 가져오지는 않습니다.
- Steam Cloud와 서명 인증서는 연결하지 않았습니다. 이 EXE는 개발·테스트용 서명 없는 x64 빌드입니다.
- 게임 자산은 포함되지만 기존 Google Fonts는 온라인일 때 적용되고 오프라인에서는 대체 글꼴을 사용합니다.

참고: [Electron BrowserWindow](https://www.electronjs.org/docs/latest/api/browser-window), [electron-builder Windows targets](https://www.electron.build/v26/docs/win/).
