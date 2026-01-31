# GitHub에 코드 올리는 방법

## 0. 준비: Git 설치

1. **Git 다운로드**: https://git-scm.com/download/win  
2. 설치 시 **"Git from the command line and also from 3rd-party software"** 선택 (기본값).  
3. 설치 후 **Cursor/터미널을 완전히 종료했다가 다시 실행**하세요.

설치 확인: 터미널에서 `git --version` 입력 시 버전이 나오면 됩니다.

---

## 1. GitHub에서 저장소 만들기

1. **https://github.com** 접속 후 로그인 (계정 없으면 **Sign up**으로 가입).
2. 오른쪽 위 **+** → **New repository** 클릭.
3. 설정:
   - **Repository name**: `music-record-app` (원하는 이름으로 해도 됨)
   - **Public** 선택
   - **"Add a README file"** 체크하지 말고 **비워두기** (이미 로컬에 코드가 있으므로)
4. **Create repository** 클릭.
5. 생성된 페이지에서 **저장소 주소**를 복사합니다.  
   - 예: `https://github.com/내아이디/music-record-app.git`

---

## 2. 터미널에서 코드 올리기

**Cursor**에서 터미널을 열고, 아래를 **순서대로** 입력하세요.  
(`C:\Users\admin\music-record-app` 폴더에서 실행해야 합니다.)

### 2-1. Git이 처음인 경우 (이름/이메일 한 번만 설정)

```powershell
git config --global user.name "본인이름"
git config --global user.email "본인@이메일.com"
```

(GitHub 가입할 때 쓴 이메일을 쓰는 것이 좋습니다.)

### 2-2. 저장소 초기화 & 첫 커밋

```powershell
cd C:\Users\admin\music-record-app
git init
git add .
git status
```

`git status`로 초록색으로 많은 파일이 나오면 정상입니다.

```powershell
git commit -m "첫 커밋: 음악 기록 앱"
```

### 2-3. GitHub 저장소 연결 & 올리기

아래 `본인아이디`와 저장소 이름을 **1단계에서 만든 저장소 주소**에 맞게 바꾸세요.

```powershell
git branch -M main
git remote add origin https://github.com/본인아이디/music-record-app.git
git push -u origin main
```

- **로그인 창**이 뜨면 GitHub 아이디/비밀번호(또는 토큰)로 로그인합니다.  
- **Personal Access Token**을 쓰라고 나오면:  
  GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Generate new token** 으로 토큰을 만든 뒤, 비밀번호 대신 그 토큰을 입력하면 됩니다.

---

## 3. 올라갔는지 확인

브라우저에서 **https://github.com/본인아이디/music-record-app** 로 들어가서  
`src`, `package.json`, `README.md` 등이 보이면 성공입니다.

---

## 요약

| 단계 | 할 일 |
|------|--------|
| 0 | Git 설치 (git-scm.com) 후 터미널 재시작 |
| 1 | GitHub에서 새 저장소(Public) 만들기, 주소 복사 |
| 2 | `git init` → `git add .` → `git commit` → `git remote add origin 주소` → `git push -u origin main` |

이후 코드 수정할 때마다:

```powershell
git add .
git commit -m "수정 내용 한 줄 설명"
git push
```

만 입력하면 GitHub에 계속 반영됩니다.
