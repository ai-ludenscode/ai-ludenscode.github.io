---
title: 'API 키 관리 방법: AI 코딩 도구 권한 승인과 유출 대처'
description: 'API 키 관리가 처음이라면 이 글부터 보세요. Claude Code 같은 AI 코딩 도구의 권한 승인 창 읽는 법, .env로 키 분리하기, 비밀값 커밋 막기, 키가 유출됐을 때 할 일을 순서대로 정리했습니다.'
pubDate: '2027-01-12T09:10:00+09:00'
heroImage: '../../assets/heroes/api-key-management.png'
heroAlt: '.env 파일과 허용·거부 버튼이 있는 권한 승인 창, 열쇠와 방패 그림 옆에 ''API 키 관리 방법'' 제목이 적힌 이미지'
category: 'ai-tools'
tags: ['API 키 관리', 'Claude Code 권한', 'AI 코딩 보안', '.env', 'API 키 유출']
draft: false
---

Claude Code 같은 AI 코딩 도구를 처음 쓰면 승인 창이 자주 뜹니다. 무슨 뜻인지 모른 채 계속 승인을 누르게 되기 쉽습니다. 코드를 만들다 보면 API 키 관리도 고민하게 됩니다. 일단 코드에 바로 적어 두거나, 오류를 물어보려고 채팅창에 키를 붙여 넣는 경우도 생깁니다.

**API 키 관리**는 서비스 이용 권한이자 결제 수단인 API 키가 남에게 보이지 않게 보관하고, 문제가 생기면 바로 바꾸는 일입니다. AI 코딩 도구를 쓸 때는 여기에 하나가 더 붙습니다. 도구가 내 컴퓨터에서 무엇을 할 수 있는지 정하는 **권한 관리**입니다.

이 글에서는 입문자가 바로 따라 할 수 있도록 다섯 가지를 정리합니다. 권한 승인 창을 읽는 법, 위험한 명령을 알아보는 법, `.env` 파일로 키를 분리하는 법, 비밀값 커밋을 자동으로 막는 법, 키가 유출됐을 때 할 일입니다.

## AI 코딩 도구에서 보안과 API 키 관리가 중요한 이유

### 일반 채팅 AI와 터미널형 AI 코딩 도구의 차이

일반 채팅 AI는 답을 글로 보여 줍니다. 그 답을 실행할지는 사람이 정합니다. 터미널형 AI 코딩 도구는 다릅니다. 파일을 직접 고치고, 터미널 명령을 직접 실행합니다.

| 구분 | 일반 채팅 AI | 터미널형 AI 코딩 도구 |
|---|---|---|
| 하는 일 | 답을 글로 보여 줌 | 파일 수정, 명령 실행 |
| 실행 주체 | 사람 | 도구 (사람 승인 후) |
| 실수했을 때 영향 | 잘못된 답 | 파일 삭제, 키 노출 가능 |

그래서 Anthropic은 Claude Code를 기본적으로 읽기 전용 권한으로 시작하게 만들었습니다. Claude Code 공식 보안 문서에 따르면 Claude Code는 파일 수정, 셸 명령 실행, 작업 폴더 밖 접근 전에 사용자 승인을 요청합니다.

### AI 코딩 환경에서 비밀값 유출이 늘어나는 현황

보안 기업 GitGuardian은 2026년에 'State of Secrets Sprawl 2026' 보고서를 냈습니다. 2025년 데이터를 바탕으로 한 이 보고서의 주요 수치는 다음과 같습니다.

- 2025년 GitHub 공개 커밋에서 새로 찾아낸 하드코딩 비밀값은 약 2,865만 건으로, 전년보다 34% 늘었습니다.
- AI 서비스 관련 자격 증명 유출은 전년보다 81% 늘어 127만 건이 넘었습니다.
- Claude Code가 도운 커밋의 비밀값 유출 비율은 3.2%로, GitHub 전체 평균 1.5%의 두 배가 넘었습니다.
- 2022년에 유출된 유효한 비밀값 중 64% 이상이 2026년 1월에도 여전히 쓸 수 있는 상태였습니다.

AI 도구는 코드를 빠르게 많이 만듭니다. 그만큼 사람이 확인하는 단계와 자동으로 막는 장치가 중요합니다. 마지막 수치는 유출된 키를 바로 폐기하지 않는 경우가 많다는 뜻이기도 합니다.

## Claude Code 권한 승인을 읽고 누르는 법과 위험한 명령 구분하기

![승인 창의 명령을 끝까지 읽는 사람](../../assets/posts/api-key-management-ai-coding-safety/api-key-management-ai-coding-safety-1.webp)
*승인 창의 명령을 끝까지 읽는 사람 (AI 생성 이미지)*

### 권한 승인 창에서 확인해야 할 세 가지 항목

승인 창이 뜨면 아래 세 가지를 확인한 뒤에 누릅니다.

1. **무엇을 하려는가**: 파일 수정인지, 터미널 명령 실행인지 봅니다.
2. **어디에 하려는가**: 대상 파일과 경로가 지금 작업하는 폴더 안인지 봅니다.
3. **명령 전체가 무엇인가**: 명령의 앞부분만 보지 말고 끝까지 읽습니다.

명령 내용을 이해하지 못했다면 승인하지 않아도 됩니다. 거절한 뒤 "이 명령이 무엇을 하는지 설명해 줘"라고 물어보면 됩니다.

조심할 이유가 하나 더 있습니다. Claude Code 공식 문서는 **간접 프롬프트 인젝션**(indirect prompt injection) 위험을 설명합니다. 외부 파일이나 웹 페이지에 숨겨 둔 지시 때문에 AI가 의도하지 않은 명령을 실행하려 할 수 있다는 뜻입니다. 승인 창은 이런 경우를 사람이 걸러 내는 마지막 단계입니다.

### 바로 승인하면 안 되는 위험한 명령 유형

| 유형 | 예시 | 위험한 이유 |
|---|---|---|
| 파일 삭제 | `rm -rf` | 폴더 전체가 되돌릴 수 없게 지워질 수 있음 |
| 강제 푸시 | `git push --force` | 원격 저장소의 기존 기록을 덮어쓸 수 있음 |
| 외부 전송 | `curl`로 파일 내용을 다른 주소에 보내기 | 비밀값이 외부로 나갈 수 있음 |
| 비밀 파일 읽기 | `.env` 내용 출력 | 키가 화면과 대화 기록에 남음 |
| 공개 업로드 | `git push` | 코드가 공개 저장소에 올라감 |

### 설정 파일로 권한 범위를 미리 제한하는 방법

매번 판단하기 어렵다면 규칙을 미리 정해 둘 수 있습니다. Claude Code 공식 문서에 따르면 권한 규칙은 AI 모델이 아니라 Claude Code 프로그램이 직접 강제합니다. 규칙은 deny(거부), ask(확인 요청), allow(허용) 순서로 적용되고, deny가 가장 먼저입니다.

`.claude/settings.json` 파일에 다음처럼 적을 수 있습니다.

```json
{
  "permissions": {
    "deny": ["Bash(rm -rf *)", "Read(./.env)", "Read(./.env.*)"],
    "ask": ["Bash(git push *)"]
  }
}
```

이렇게 하면 적어 둔 형태의 삭제 명령과 `.env` 파일 읽기는 막히고, `git push`는 매번 승인을 받습니다. 다만 차단 범위에는 한계가 있습니다. `Read(./.env)`는 Claude Code의 파일 읽기 도구 기준이라서 터미널 명령(`cat .env` 등)으로 읽는 것까지 막지는 못합니다. `./.env`만 적으면 `.env.local` 같은 파일은 빠지므로 `.env.*`도 함께 등록하는 편이 안전합니다. `Bash(rm -rf *)`도 옵션 순서가 다른 `rm -fr` 같은 명령까지 막지는 못합니다. 그래서 설정 파일을 두더라도 승인 창 확인을 함께 해야 합니다.

이 블로그도 같은 원칙으로 운영합니다. 저는 Antigravity CLI를 실행할 때 권한 설정 JSON으로 웹 검색만 허용합니다. 실행 중에 터미널 명령을 시도한 적이 있었는데, 권한 설정에서 거절됐습니다. Claude Code도 도구를 쓰기 전에 권한 승인을 받습니다. 글을 공개 저장소에 올리는 push는 사람이 승인 버튼을 눌러야만 됩니다. 두 도구를 어떻게 쓰는지는 [Claude Code vs Antigravity CLI headless 모드 비교](/blog/claude-code-vs-antigravity-headless/)에서 볼 수 있습니다.

## API 키 관리의 기본: 코드와 채팅에 넣지 않고 `.env`로 분리하기

![키를 코드에서 빼 잠금함에 넣는 사람](../../assets/posts/api-key-management-ai-coding-safety/api-key-management-ai-coding-safety-2.webp)
*키를 코드에서 빼 잠금함에 넣는 사람 (AI 생성 이미지)*

### `.env` 파일과 환경 변수로 API 키 분리하기

OpenAI와 Google은 공식 문서에서 같은 원칙을 권합니다. API 키를 소스 코드나 저장소에 직접 넣지 말고, **환경 변수**(프로그램 밖에 따로 저장한 설정값)로 분리하라는 것입니다. Google은 Gemini API 키가 과금과 할당량에 연결된 자격 증명이라고 설명합니다.

프로젝트 폴더에 `.env` 파일을 만들고 키를 적습니다.

```
OPENAI_API_KEY=여기에-키
GEMINI_API_KEY=여기에-키
```

코드에서는 키 값 대신 환경 변수 이름으로 불러옵니다. 이렇게 하면 코드를 공유해도 키는 따라가지 않습니다. 이 블로그도 API 키를 `.env` 파일에만 두고 git에 올리지 않습니다.

### `.gitignore` 등록과 AI 도구의 `.env` 읽기 차단하기

`.env` 파일은 두 겹으로 보호합니다.

1. `.gitignore` 파일에 `.env` 한 줄을 넣습니다. git이 이 파일을 커밋 대상에서 빼게 됩니다.
2. Claude Code 설정의 deny 규칙에 `Read(./.env)`와 `Read(./.env.*)`를 넣습니다. AI 도구의 파일 읽기 도구가 키 파일을 열지 못하게 됩니다. 터미널 명령으로 읽는 것까지 막지는 못하므로, `.env`를 출력하는 명령은 승인 창에서 거절합니다.

### AI 채팅창과 프롬프트에 비밀값을 붙여 넣지 않는 습관

오류 메시지나 설정 파일을 AI에게 보여 줄 때는 키 부분을 지우고 붙여 넣습니다. `sk-xxxx`처럼 가린 값으로 바꾸면 됩니다. OpenAI도 키를 다른 사람과 공유하지 말라고 안내합니다. AI에게 넣지 말아야 할 정보는 [AI에 입력하면 안 되는 정보 7가지](/blog/ai-input-privacy-rules/)에 더 자세히 정리했습니다.

## 비밀값 커밋과 푸시를 자동으로 막는 두 가지 안전장치

![키가 든 코드를 검문소가 막는 장면](../../assets/posts/api-key-management-ai-coding-safety/api-key-management-ai-coding-safety-3.webp)
*키가 든 코드를 검문소가 막는 장면 (AI 생성 이미지)*

### 로컬 커밋 차단: Git pre-commit 훅과 Gitleaks 활용

Git 공식 문서에 따르면 **pre-commit 훅**은 커밋이 확정되기 직전에 실행되는 스크립트입니다. 스크립트가 0이 아닌 종료 코드를 돌려주면 Git은 커밋을 멈춥니다.

이 블로그는 `.githooks/pre-commit` 훅으로 키 형태의 문자열을 검사합니다. 예를 들어 `AIza`로 시작하는 Google 키가 있으면 커밋이 막힙니다. 기본 구조는 다음과 같습니다.

```sh
#!/bin/sh
if git diff --cached -U0 | grep -Eq '^\+.*AIza[0-9A-Za-z_-]{35}'; then
  echo "API 키로 보이는 문자열이 있어 커밋을 멈춥니다."
  exit 1
fi
```

이 예시는 새로 추가한 줄(`+`로 시작하는 줄)만 검사합니다. 그래서 이미 들어간 키를 지우는 커밋은 막지 않습니다. `-q` 옵션을 붙여서 찾은 키 문자열이 화면에 출력되지 않게 했습니다.

Git은 기본적으로 `.git/hooks/` 폴더에 있는 훅만 실행합니다. `.githooks` 폴더를 쓰려면 `git config core.hooksPath .githooks`로 경로를 지정하고, 실행 권한(`chmod +x .githooks/pre-commit`)을 주어야 동작합니다. 기본 경로인 `.git/hooks/pre-commit`에 두어도 됩니다.

직접 패턴을 만들기 어렵다면 오픈소스 도구 Gitleaks를 쓸 수 있습니다. Gitleaks는 정규표현식과 엔트로피(문자열이 얼마나 무작위한지) 검사로 커밋하려는 변경 내용에서 API 키와 토큰을 찾습니다. pre-commit 훅과 연결하는 방법은 Gitleaks 공식 저장소 안내를 따르면 됩니다.

### 원격 푸시 차단: GitHub 푸시 보호(Push Protection) 확인하기

로컬에서 놓친 키는 GitHub에서 한 번 더 걸러집니다. GitHub 공식 문서에 따르면 **푸시 보호**는 모든 공개 저장소에서 무료로 쓸 수 있습니다. 개인 계정에는 '사용자용 푸시 보호'가 기본으로 켜져 있습니다. 지원되는 API 키나 토큰이 들어 있으면 원격에 올라가기 전에 푸시를 막습니다.

푸시가 막혔다면 우회하지 말고, 키를 코드에서 빼고 커밋을 고치는 것이 맞습니다.

## API 키 유출이 발생했을 때 순서대로 할 일

![유출된 키를 폐기하고 새 키로 바꾸는 사람](../../assets/posts/api-key-management-ai-coding-safety/api-key-management-ai-coding-safety-4.webp)
*유출된 키를 폐기하고 새 키로 바꾸는 사람 (AI 생성 이미지)*

### 1단계: 유출된 키 즉시 폐기(Revoke)하고 새 키로 교체하기

키가 공개 저장소나 채팅에 노출됐다면 가장 먼저 해당 서비스의 키 관리 화면에서 그 키를 폐기합니다. 그다음 새 키를 만들어 `.env`에 넣습니다. Google과 OpenAI 모두 유출된 키는 바로 폐기하고 교체하라고 안내합니다.

### 2단계: 사용량·결제 내역 점검과 사용 한도 설정하기

새 키로 바꾼 뒤 사용량과 결제 내역에 모르는 사용 기록이 있는지 봅니다. 앞으로를 위해 다음도 설정해 둡니다.

- Google: Google AI Studio 월간 지출 한도 설정, API 사용 범위 제한, 예산 알림 설정(예산 알림은 알림만 보내고 과금이나 호출을 자동으로 막지는 않음)
- OpenAI: 월간 사용 한도 설정, 프로젝트별 키 분리, 만료일 설정, 정기 교체

### 3단계: Git 커밋 이력 삭제가 필요한지 판단하기

GitHub 공식 문서는 이력 정리보다 키 폐기가 먼저라고 강조합니다. 이미 폐기한 키는 이력에 남아도 쓸 수 없기 때문입니다. 이력을 완전히 지워야 한다면 `git-filter-repo` 같은 도구를 씁니다. 이때는 모든 협업자가 저장소를 새로 복제해야 합니다.

## 정리

- 승인 창은 "무엇을, 어디에, 명령 전체"를 확인한 뒤 누르고, 위험한 명령은 deny와 ask 규칙으로 미리 막습니다.
- API 키는 코드와 채팅에 넣지 않고 `.env`에 두며, `.gitignore`와 `Read(./.env)` 거부 규칙으로 이중 보호합니다.
- pre-commit 훅이나 Gitleaks로 커밋을, GitHub 푸시 보호로 푸시를 자동으로 막습니다.
- 키가 유출되면 먼저 폐기하고 교체한 뒤, 사용량을 점검하고 이력 정리를 판단합니다.

## 참고 자료

- GitGuardian, The State of Secrets Sprawl 2026: https://www.gitguardian.com/state-of-secrets-sprawl-report-2026
- Anthropic, Claude Code Docs - Configure permissions: https://code.claude.com/docs/en/permissions
- Anthropic, Claude Code Docs - Security: https://code.claude.com/docs/en/security
- OpenAI Help Center, Best practices for API key safety: https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety
- Google AI for Developers, Using Gemini API keys: https://ai.google.dev/gemini-api/docs/api-key
- GitHub Docs, About push protection: https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection
- GitHub Docs, Removing sensitive data from a repository: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository
- Git, githooks Documentation: https://git-scm.com/docs/githooks
- Gitleaks 공식 저장소: https://github.com/gitleaks/gitleaks
