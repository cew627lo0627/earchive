# 음악 기록 앱 (Music Record App)

React + Next.js로 만든 **모바일 친화** 음악 기록 앱입니다.  
iTunes Search API로 음악을 검색하고, 별점·한줄평을 저장한 뒤 **월간 캘린더**에서 앨범 커버로 확인할 수 있습니다.

---

## 필요한 환경

- **Node.js** (v18 이상 권장)  
  - [nodejs.org](https://nodejs.org/) 에서 LTS 버전 설치 후, 터미널에서 `node -v` 로 확인하세요.

---

## 프로젝트 실행 방법

1. **폴더로 이동**
   ```bash
   cd music-record-app
   ```

2. **패키지 설치**
   ```bash
   npm install
   ```

3. **개발 서버 실행**
   ```bash
   npm run dev
   ```

4. 브라우저에서 **http://localhost:3000** 접속  
   - 휴대폰에서 테스트하려면 같은 Wi‑Fi에서 PC의 IP 주소로 접속 (예: `http://192.168.0.10:3000`)

---

## 링크로 공유하기 (다른 사람이 인터넷에서 보게 하기)

**Vercel**에 배포하면 `https://음악기록앱이름.vercel.app` 같은 주소로 공유할 수 있습니다. (무료)

### 방법 1: GitHub + Vercel (추천)

1. **GitHub에 코드 올리기**
   - [github.com](https://github.com) 로그인 → **New repository** (예: `music-record-app`) 생성  
   - 터미널에서:
     ```bash
     cd C:\Users\admin\music-record-app
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/내아이디/music-record-app.git
     git push -u origin main
     ```
   - (이미 `git init` 되어 있으면 `git add .` → `git commit` → `git push` 만 하면 됩니다.)

2. **Vercel에 배포**
   - [vercel.com](https://vercel.com) 접속 → **Sign Up** (GitHub로 로그인 권장)  
   - **Add New Project** → 방금 올린 **music-record-app** 저장소 선택  
   - **Deploy** 클릭 (설정 건드리지 않아도 됨)  
   - 끝나면 **Visit** 버튼으로 나오는 주소(예: `https://music-record-app-xxx.vercel.app`)가 **공유용 링크**입니다.

3. 이 링크를 친구/동료에게 보내면, 누구나 브라우저에서 앱을 볼 수 있습니다.

### 방법 2: Vercel CLI로 바로 배포 (GitHub 없이)

1. **Vercel CLI 설치**
   ```bash
   npm.cmd install -g vercel
   ```
   (PowerShell에서 `npm` 실행 오류 나면 `npm.cmd` 사용)

2. **프로젝트 폴더에서 배포**
   ```bash
   cd C:\Users\admin\music-record-app
   vercel
   ```
   - 처음이면 로그인 안내가 나옵니다. 브라우저에서 로그인 후 다시 `vercel` 실행  
   - 질문에는 Enter만 눌러도 됩니다.  
   - 완료되면 **Production URL** 이 나옵니다. 이게 공유용 링크입니다.

---

## 프로젝트 구조 (뭘 해야 하는지)

```
music-record-app/
├── src/
│   ├── app/                    # 페이지 & API
│   │   ├── api/search/         # iTunes 검색 API 연동 (서버)
│   │   ├── page.tsx            # 홈 (검색 / 캘린더 이동)
│   │   ├── search/page.tsx     # 음악 검색 화면
│   │   ├── record/page.tsx     # 선택한 곡 → 별점·한줄평 저장
│   │   ├── calendar/page.tsx   # 월간 캘린더 (앨범 커버 표시)
│   │   ├── layout.tsx          # 공통 레이아웃 (다크 모드)
│   │   └── globals.css         # 전역 스타일
│   ├── components/             # 재사용 컴포넌트
│   │   └── StarRating.tsx      # 5점 만점, 0.5 단위 별점
│   ├── lib/
│   │   └── storage.ts          # localStorage 읽기/쓰기 (기록 저장)
│   └── types/
│       └── index.ts            # iTunes 결과, MusicRecord 타입
├── package.json
├── tailwind.config.ts          # 다크 테마 색상 등
└── README.md                   # 이 파일
```

---

## 핵심 기능 정리

| 기능 | 설명 | 구현 위치 |
|------|------|-----------|
| **1. iTunes 검색** | 검색어로 음악 검색 | `src/app/search/page.tsx` + `src/app/api/search/route.ts` |
| **2. 별점 + 한줄평 저장** | 선택한 곡에 별점(5점, 0.5 단위)과 한줄평 입력 후 저장 | `src/app/record/page.tsx`, `src/lib/storage.ts` |
| **3. 월간 캘린더** | 달력에서 기록한 날짜에 앨범 커버 최대 4개까지 표시 | `src/app/calendar/page.tsx` |

- **디자인**: 심플한 다크 모드 (`globals.css`, `tailwind.config.ts`, `layout.tsx`).
- **저장**: 브라우저 **localStorage** 사용 (코딩 없이 바로 사용 가능).

---

## 앞으로 할 수 있는 것 (선택)

- **날짜 선택**: 기록할 때 “오늘” 말고 **다른 날짜**를 선택해 저장하기  
- **기록 수정/삭제**: 캘린더나 목록에서 이미 저장한 기록 수정·삭제  
- **상세 보기**: 캘린더 날짜를 눌렀을 때 그날의 기록 목록(별점, 한줄평) 보기  
- **백업**: localStorage 데이터를 파일로 내보내기/가져오기  

---

## 요약

1. **Node.js** 설치 후 `music-record-app` 폴더에서 `npm install` → `npm run dev` 로 실행  
2. **홈**에서 “음악 검색” / “월간 캘린더” 중 선택  
3. **검색** → 곡 선택 → **별점·한줄평** 입력 후 저장 → **캘린더**에서 앨범 커버로 확인  

코딩을 몰라도 위 순서대로 실행하면 앱을 사용할 수 있고, 수정이 필요하면 `README`의 “프로젝트 구조”와 “핵심 기능 정리”를 보면 어디를 건드리면 되는지 알 수 있습니다.
