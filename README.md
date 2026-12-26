# 우리 반 게임방

[5학년 게임방 열기](https://jang51053-lgtm.github.io/5gradegame/)

과목 → 개념 → 게임 순서로 선택합니다. 브라우저에서 뒤로 가면 마지막으로 고른 개념으로 돌아옵니다.

## 새 게임을 추가할 때

이 저장소에 게임을 올릴 때는 게임 파일과 함께 [첫 화면](index.html)의 `catalog` 목록도 반드시 업데이트합니다. 파일만 업로드하면 목록에 표시되지 않습니다.

1. 게임의 실제 문제와 활동을 확인하고 기존 과목과 개념을 먼저 사용합니다. 예를 들어 지형 퀴즈가 있는 모험 게임은 **사회 → 국토와 우리 생활**에 넣습니다. 교과와 무관한 게임은 **쉬는 시간**에 넣습니다.
2. 게임 파일을 기존 파일과 겹치지 않는 이름으로 저장합니다. 이미지나 스크립트가 함께 있으면 전용 폴더에 넣고 상대 경로를 유지합니다.
3. `index.html`의 `const catalog = [` 목록 끝에 아래 형식으로 한 줄을 추가합니다. 여러 개념을 연습하는 게임은 한 줄에 개념을 모두 입력합니다. 새 개념이나 과목은 기존 분류에 맞지 않을 때만 추가합니다.

```js
['수학',['약분과 통분','분수의 덧셈'],'new-game/index.html','분수 놀이터','🍰','분모를 같게 만들고 분수를 더해요.'],
```

순서대로 과목, 개념 목록, 실행 파일 경로, 게임 이름, 아이콘, 활동 설명입니다. 과목 및 개념 버튼과 게임 수는 이 목록을 바탕으로 생성됩니다.

과목 버튼 순서는 `subjectOrder`, 개념 버튼 순서는 `conceptOrder`가 정합니다. 한국사는 시대 순(선사 시대부터 고려까지 → 조선 시대 → 일제 강점기)으로 놓습니다. 새 개념을 만들면 이 두 목록의 알맞은 자리에도 넣어 주세요. 넣지 않으면 맨 뒤에 붙습니다.

4. 게임 파일 맨 끝(`</body>` 바로 앞)에 게임방 복귀 버튼 한 줄을 넣습니다. 폴더 안에 있는 게임이면 경로를 `../home-button.js`처럼 맞추고, 버튼 안의 `HOME` 주소도 확인합니다.

```html
<script src="home-button.js" defer></script>
```

버튼은 왼쪽 가장자리 가운데에 작은 탭으로 붙습니다. 한 번 누르면 '게임방으로' 글자가 펼쳐지고 한 번 더 누르면 첫 화면으로 갑니다. 위아래로 끌어 자리를 옮길 수 있습니다.

5. 아래 표를 갱신하고 게임 파일과 목록을 함께 커밋합니다. 배포 후 해당 개념에서 게임이 열리는지, 뒤로 가면 같은 목록이 보이는지 확인합니다.

## 게임 목록

| 과목 | 개념 | 게임 |
|---|---|---|
| 수학 | 약수와 배수 | [수학 클리커](https://jang51053-lgtm.github.io/5gradegame/clicker.html) |
| 수학 | 약수와 배수 | [2026 플라이트](https://jang51053-lgtm.github.io/5gradegame/math1.html) |
| 수학 | 약수와 배수 | [수들의 전쟁](https://jang51053-lgtm.github.io/5gradegame/card.html) |
| 수학 | 약분과 통분 | [피자 타이쿤](https://jang51053-lgtm.github.io/5gradegame/pizzabunsu.html) |
| 수학 | 약분과 통분, 분수의 덧셈 | [분수 탐정 사무소](https://jang51053-lgtm.github.io/5gradegame/tongoffice.html) |
| 수학 | 약분과 통분 | [약분통분 팩맨](https://jang51053-lgtm.github.io/5gradegame/pacman.html) |
| 수학 | 약분과 통분, 약수와 배수 | [킹상우를 지켜라](https://jang51053-lgtm.github.io/5gradegame/defence.html) |
| 수학 | 분수의 덧셈, 분수의 뺄셈, 약분과 통분 | [엄마 몰래 라면](https://jang51053-lgtm.github.io/5gradegame/MOMIWANTRAMEN.html) |
| 수학 | 어림하기 | [반올림 빚탕감쇼](https://jang51053-lgtm.github.io/5gradegame/BANollim.html) |
| 수학 | 어림하기 | [어림의 서재](https://jang51053-lgtm.github.io/5gradegame/mathcard.html) |
| 수학 | 규칙과 대응 | [대응의 계단](https://jang51053-lgtm.github.io/5gradegame/jump-psy.html) |
| 수학 | 직사각형의 넓이 | [직사각형 넓이 구하기](https://jang51053-lgtm.github.io/5gradegame/square1.html) |
| 사회 | 국토와 우리 생활 | [3D 도마뱀 어드벤처](https://jang51053-lgtm.github.io/5gradegame/lizard.html) |
| 쉬는 시간 | 점프 | [슈퍼 페어리 점프](https://jang51053-lgtm.github.io/5gradegame/jumpjump.html) |
| 한국사 | 선사 시대부터 고려까지 | [역사테일](https://jang51053-lgtm.github.io/5gradegame/history-tale.html) |
| 한국사 | 선사 시대부터 고려까지 | [한국사 밈 피하기](https://jang51053-lgtm.github.io/5gradegame/history-meme.html) |
| 한국사 | 선사 시대부터 고려까지 | [두루마리 대모험](https://jang51053-lgtm.github.io/5gradegame/history-scroll.html) |
| 한국사 | 조선 시대 | [백만분의 1](https://jang51053-lgtm.github.io/5gradegame/one-in-a-million.html) |
| 한국사 | 조선 시대 | [1894 봉기의 길](https://jang51053-lgtm.github.io/5gradegame/uprising-1894.html) |
| 한국사 | 일제 강점기 | [경성의 달걀 도둑](https://jang51053-lgtm.github.io/5gradegame/gyeongseong.html) |
| 한국사 | 일제 강점기 | [그날의 함성 · 아우내 장터](https://jang51053-lgtm.github.io/5gradegame/aunae.html) |
| 수학 | 소수의 사칙연산 | [소수 전선 · AFTERIMAGE](https://jang51053-lgtm.github.io/5gradegame/afterimage.html) |
| 쉬는 시간 | 런앤건 | [호랑이 돌격대](https://jang51053-lgtm.github.io/5gradegame/tiger-squad.html) |
| 미술 | 그리기와 전시 | [모퉁이 화실](https://jang51053-lgtm.github.io/5gradegame/corner-studio.html) |
| 수학 | 약수와 배수 | [수학 연애 시뮬레이션](https://jang51053-lgtm.github.io/5gradegame/love-math.html) |
| 사회 | 도시와 생활 | [도시 만들기 · CivicCanvas](https://jang51053-lgtm.github.io/5gradegame/citysim.html) |
| 사회 | 국토와 우리 생활 | [독도 수호 항해기](https://jang51053-lgtm.github.io/5gradegame/social-dokdo.html) |

