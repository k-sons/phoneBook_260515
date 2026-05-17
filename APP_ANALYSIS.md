# PhoneBook App Analysis

## 확인 범위

- 확인한 앱 코드: `app/index.tsx`, `app/_layout.tsx`
- 확인한 설정 파일: `package.json`, `app.json`, `tsconfig.json`, `eslint.config.js`
- 확인한 오류 파일: `node_modules/expo-image-picker/tsconfig.json`, `node_modules/expo-image/tsconfig.json`
- `app/(tabs)/index.tsx`는 최근 파일 목록에는 있었지만 현재 경로에서 찾지 못했습니다. Not verified - file not read.

## 현재 앱 요약

이 앱은 Expo Router 기반의 React Native 연락처 앱입니다. 현재 화면은 단일 메인 화면으로 구성되어 있고, 사용자는 이름, 전화번호, 프로필 사진을 입력해 연락처를 추가할 수 있습니다.

현재 구현된 주요 기능은 다음과 같습니다.

- 연락처 추가
- 이름과 전화번호 입력
- 프로필 사진 선택
- 전화번호 중복 등록 방지
- 이름 기준 검색
- 총 연락처 수 표시
- 빈 목록/검색 결과 없음 안내
- 휴대폰/태블릿 화면 폭에 따른 1열/2열 반응형 레이아웃
- `NanumPenScript` 폰트를 사용한 손글씨 느낌의 UI

## 현재 부족한 핵심 기능

### 1. 연락처 영구 저장

현재 연락처는 React state에만 저장됩니다. 앱을 새로고침하거나 종료하면 입력한 연락처가 사라집니다.

추천 구현:

- 간단한 버전: `AsyncStorage`
- 구조화된 검색/정렬이 필요한 버전: SQLite
- 서버 동기화가 필요한 버전: 백엔드 API 연동

### 2. 연락처 수정

현재 추가된 연락처의 이름, 전화번호, 사진을 수정하는 기능이 없습니다.

추천 UX:

- 연락처 카드 선택 시 상세/수정 모달 열기
- 수정 완료 버튼 제공
- 전화번호 변경 시 중복 검사 유지

### 3. 연락처 삭제

현재 연락처 삭제 기능이 없습니다.

추천 UX:

- 카드에 삭제 버튼 추가
- 삭제 전 확인 Alert 표시
- 실수 방지를 위해 길게 누르기 삭제도 고려 가능

### 4. 검색 기능 확장

현재 검색은 이름만 대상으로 합니다. 전화번호 검색은 지원되지 않습니다.

추천 개선:

- 이름 + 전화번호 동시 검색
- 공백/하이픈 제거 후 전화번호 검색
- 검색어가 있을 때 결과 개수 표시

### 5. 전화번호 형식 처리

현재 전화번호는 빈 값과 중복만 검사합니다. 전화번호 형식 검증이나 자동 포맷팅은 없습니다.

추천 개선:

- 숫자 외 문자 처리 기준 정하기
- `010-1234-5678` 형태 자동 포맷팅
- 저장 전 정규화된 전화번호로 중복 검사

## 개선하면 좋은 기능

### 1. 즐겨찾기

자주 연락하는 사람을 상단에 고정할 수 있으면 연락처 앱의 사용성이 좋아집니다.

추천 UX:

- 카드에 별 아이콘 추가
- 즐겨찾기 연락처를 목록 상단에 표시
- 즐겨찾기 필터 제공

### 2. 정렬

연락처가 많아지면 등록순만으로는 찾기 어렵습니다.

추천 정렬:

- 이름 가나다순
- 최근 추가순
- 즐겨찾기 우선

### 3. 연락 액션

현재 앱은 연락처 정보를 보여주기만 합니다.

추천 기능:

- 전화 걸기
- 문자 보내기
- 번호 복사

### 4. 기본 연락처 가져오기

기기 연락처와 연동하면 실제 연락처 앱에 더 가까워집니다.

주의:

- 기기 연락처 접근 권한이 필요합니다.
- 권한 거부 상태에 대한 안내 UI가 필요합니다.

### 5. 입력 초기화

사용자가 입력 중인 내용을 한 번에 지우는 버튼이 있으면 편합니다.

추천 UX:

- `초기화` 버튼 추가
- 사진, 이름, 전화번호를 모두 비우기

## UI 개선 제안

### 1. 카드 액션 추가

현재 연락처 카드는 보기 전용입니다. 수정/삭제/전화 같은 액션 버튼이 없어서 다음 행동이 명확하지 않습니다.

추천:

- 카드 하단에 `수정`, `삭제`, `전화` 버튼 추가
- 또는 카드 터치 시 상세 모달 표시

### 2. 검색 영역 개선

현재 검색 버튼은 키보드를 닫는 역할에 가깝습니다. 실시간 검색이 이미 동작하므로 버튼의 의미가 약합니다.

추천:

- 검색 버튼 제거
- 검색창 오른쪽에 `X` 초기화 버튼 추가
- placeholder를 `이름 또는 전화번호 검색`으로 변경

### 3. 빈 상태 화면 강화

현재는 `연락처를 추가해 보세요.` 텍스트만 표시됩니다.

추천:

- 간단한 아이콘/일러스트 추가
- `첫 연락처 추가하기` CTA 제공
- 검색 결과 없음 상태와 전체 빈 상태를 시각적으로 구분

### 4. 입력 폼 피드백 강화

현재 입력 오류는 Alert로만 표시됩니다. Alert는 흐름을 끊기 때문에 반복 입력에는 불편할 수 있습니다.

추천:

- 입력창 아래에 에러 메시지 표시
- 전화번호 중복 시 해당 입력창 border 색상 변경
- 추가 성공 시 짧은 성공 피드백 표시

### 5. 접근성 개선

현재 버튼과 이미지 영역에 접근성 라벨은 확인되지 않았습니다.

추천:

- 주요 버튼에 `accessibilityLabel` 추가
- 프로필 이미지에 대체 설명 제공
- 폰트 크기 확대 시 레이아웃 깨짐 확인

## 현재 오류 파악

IDE의 Problems 패널에 표시되는 오류는 앱 코드가 아니라 `node_modules` 내부 패키지의 `tsconfig.json`에서 발생합니다.

확인된 오류:

- `node_modules/expo-image-picker/tsconfig.json`
  - `File 'expo-module-scripts/tsconfig.base' not found.`
- `node_modules/expo-image/tsconfig.json`
  - `File 'expo-module-scripts/tsconfig.base' not found.`
  - `Option 'emitDeclarationOnly' cannot be specified without specifying option 'declaration' or option 'composite'.`

확인 결과:

- `expo-module-scripts`를 개발 의존성으로 추가했습니다.
- `package.json`과 `package-lock.json`이 갱신되었습니다.
- `node_modules/expo-module-scripts/tsconfig.base.json` 파일이 설치된 것을 확인했습니다.
- `npm run lint`는 종료 코드 0으로 완료되어, 현재 앱 코드 기준 ESLint 오류는 확인되지 않았습니다.

원인:

`expo-image`와 `expo-image-picker`의 패키지 내부 `tsconfig.json`이 `expo-module-scripts/tsconfig.base`를 참조하지만, 기존 프로젝트에는 해당 패키지가 설치되어 있지 않았습니다. 그래서 VS Code/TypeScript가 열려 있는 `node_modules`의 `tsconfig.json`을 검사하면서 오류를 표시했습니다.

적용한 해결:

1. `node_modules` 내부 파일을 직접 수정하지 않는 것이 좋습니다.
2. `npm install --save-dev expo-module-scripts`를 실행해 누락된 설정 패키지를 추가했습니다.
3. 커맨드라인 TypeScript 확인에서 기존의 `expo-module-scripts/tsconfig.base` 누락 오류가 더 이상 나오지 않는 것을 확인했습니다.
4. Cursor Problems 패널에 같은 오류가 남아 있으면 TypeScript 서버 재시작 또는 Cursor 재시작이 필요합니다.
5. 의존성을 추가했으므로 실행 중인 개발 서버가 있다면 재시작/재빌드가 필요합니다.

## 우선순위 제안

1. 연락처 영구 저장 추가
2. 수정/삭제 기능 추가
3. 전화번호 검색 및 형식 정리
4. 카드 액션 UI 추가
5. 빈 상태와 입력 오류 UX 개선
6. 즐겨찾기/정렬 기능 추가

