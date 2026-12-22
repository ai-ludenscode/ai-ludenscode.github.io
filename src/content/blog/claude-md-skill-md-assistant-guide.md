---
title: 'CLAUDE.md와 스킬 사용법: 이메일·보고서 업무 도우미 만들기'
description: 'CLAUDE.md와 Claude Code 스킬(SKILL.md)의 차이, 폴더 위치, 작성 예시를 입문자 눈높이로 정리했습니다. 주간 보고서와 이메일 초안을 맡길 업무 도우미를 만드는 순서와 주의점을 확인할 수 있습니다.'
pubDate: '2027-01-10T09:10:00+09:00'
heroImage: '../../assets/heroes/claude-md.png'
heroAlt: 'CLAUDE.md 사용법 제목과 함께 CLAUDE.md·SKILL.md 문서가 이메일과 보고서로 이어지는 그림'
category: 'ai-tools'
tags: ['CLAUDE.md', 'Claude Code', 'Claude Code 스킬', 'SKILL.md', '업무 자동화']
draft: false
---

Claude Code로 이메일이나 보고서를 쓰다 보면 같은 지시를 되풀이하게 됩니다. "합니다체로 써 줘", "결론부터 써 줘", "모르는 숫자는 지어내지 마" 같은 말입니다. 이런 지시를 CLAUDE.md 같은 지침 파일에 적어 두면 매번 입력하지 않아도 됩니다.

이때 쓰는 파일이 두 가지입니다. **CLAUDE.md**는 Claude Code가 세션(대화 작업 단위)을 시작할 때 자동으로 읽는 지침 파일입니다. **스킬(Skill)** 은 특정 작업의 절차를 `SKILL.md` 파일에 적어 두고 필요할 때 불러 쓰는 확장 기능입니다.

이 글에서는 두 파일의 차이와 폴더 위치를 정리합니다. 이어서 주간 보고서와 고객 이메일 초안을 맡길 수 있는 예시를 소개합니다. 예시는 복사한 뒤 자신의 업무에 맞게 고쳐 쓰면 됩니다.

## CLAUDE.md와 스킬(SKILL.md), 역할이 어떻게 다를까?

![기본 매뉴얼을 펴 두고 필요한 폴더만 꺼내는 사람](../../assets/posts/claude-md-skill-md-assistant-guide/claude-md-skill-md-assistant-guide-1.webp)
*기본 매뉴얼을 펴 두고 필요한 폴더만 꺼내는 사람 (AI 생성 이미지)*

### CLAUDE.md: 매번 자동으로 읽는 기본 업무 매뉴얼

CLAUDE.md의 내용은 세션을 시작할 때마다 전부 컨텍스트(AI가 한 번에 참고하는 내용)에 들어갑니다. 그래서 말투, 출력 형식, 금지 사항처럼 어떤 작업에나 적용할 규칙을 적기에 좋습니다.

대신 내용이 길수록 토큰(AI가 글을 처리하는 단위)을 매번 더 씁니다. 가끔 쓰는 절차까지 모두 넣으면 낭비가 됩니다.

### 스킬(SKILL.md): 필요할 때만 꺼내 쓰는 작업 절차

스킬은 필요한 만큼만 단계적으로 읽습니다. 공식 문서에서는 이를 점진적 공개(Progressive Disclosure)라고 부릅니다.

1. 세션을 시작할 때는 스킬의 이름과 설명만 읽습니다.
2. 사용자가 명령어로 부르거나 요청이 설명과 맞으면 `SKILL.md` 본문을 읽습니다.
3. 함께 넣어 둔 참고 문서나 스크립트는 필요할 때만 읽거나 실행합니다.

### 한눈에 비교하는 CLAUDE.md와 SKILL.md

| 구분 | CLAUDE.md | SKILL.md |
| --- | --- | --- |
| 역할 | 항상 지킬 기본 규칙 | 특정 작업의 절차 |
| 읽는 때 | 세션을 시작할 때마다 전체 | 부르거나 요청이 설명과 맞을 때 |
| 토큰 사용 | 매번 전체 분량 | 평소에는 이름과 설명 정도 |
| 예시 | 말투, 날짜 표기, 금지 사항 | 주간 보고서, 이메일 초안 |

Anthropic의 기능 개요 문서도 같은 기준을 안내합니다. 항상 알아야 하는 규칙은 CLAUDE.md에 두고, 특정 작업에만 필요한 절차는 스킬로 나누는 방식입니다.

## 파일을 어디에 두어야 할까? 폴더 위치와 적용 범위

### CLAUDE.md 저장 위치 4단계

CLAUDE.md는 둔 위치에 따라 적용 범위가 달라집니다. 여러 곳에 있으면 내용이 합쳐져 적용됩니다.

| 범위 | 위치 | 용도 |
| --- | --- | --- |
| 조직 | Windows는 `C:\Program Files\ClaudeCode\CLAUDE.md` | 회사 공통 정책 |
| 개인 | `~/.claude/CLAUDE.md` | 내 모든 프로젝트의 공통 규칙 |
| 프로젝트 | `./CLAUDE.md` 또는 `./.claude/CLAUDE.md` | 팀과 공유하는 규칙 |
| 로컬 | `./CLAUDE.local.md` | 이 프로젝트에서 나만 쓰는 규칙 |

조직용 파일은 macOS에서는 `/Library/Application Support/ClaudeCode/CLAUDE.md`, Linux와 WSL(Windows용 리눅스 환경)에서는 `/etc/claude-code/CLAUDE.md`에 둡니다.

`~`는 내 사용자 폴더, `./`는 현재 프로젝트 폴더를 뜻합니다. 처음에는 문서 작업용 폴더를 하나 만들고 그 안에 `CLAUDE.md`를 두면 간단합니다.

### 스킬 폴더 구조와 슬래시 명령어

스킬은 파일 하나가 아니라 폴더 단위로 만듭니다.

- 개인용: `~/.claude/skills/<스킬 이름>/SKILL.md`
- 프로젝트용: `.claude/skills/<스킬 이름>/SKILL.md`

이 글의 예시를 프로젝트에 모두 넣으면 다음과 같은 모양이 됩니다.

```text
my-work/
├── CLAUDE.md
└── .claude/
    └── skills/
        ├── weekly-report/
        │   └── SKILL.md
        └── client-email/
            └── SKILL.md
```

스킬 이름은 슬래시 명령어와 연결됩니다. `weekly-report` 스킬은 `/weekly-report`로 부릅니다.

### 여러 AI 도구와 규칙을 함께 쓰는 @AGENTS.md 방식

CLAUDE.md 안에 `@파일경로`를 적으면 다른 마크다운 파일을 불러올 수 있습니다. 상대 경로는 그 지침 파일의 위치를 기준으로 하고, 불러오기는 최대 4단계까지 이어집니다. Windows에서도 경로에는 슬래시(`/`)를 씁니다.

이 블로그의 저장소도 이 방식을 씁니다. 공통 지침은 `AGENTS.md`에 적고, `CLAUDE.md`에는 아래 한 줄만 두었습니다.

```markdown
@AGENTS.md
```

이 구조로 Claude Code와 Antigravity CLI가 같은 지침을 보며 번갈아 작업합니다. 지침에는 이런 규칙이 들어 있습니다.

- 세션을 시작하면 `.handoff/` 폴더의 `HANDOFF.md`, `TASKS.md`, `DECISIONS.md`를 읽는다.
- 작업 단위마다 `HANDOFF.md`를 갱신하고 커밋한다.
- 주석은 한국어로 쓴다.
- 비밀값은 `.env`에만 둔다.

두 도구로 작업을 이어 가는 방법은 [Claude Code 토큰 제한 대비 글](/blog/claude-code-antigravity-handoff/)에서 자세히 다룹니다.

## 업무 도우미용 CLAUDE.md 작성 예시와 기본 세팅

![로봇 도우미에게 업무 지침 한 장을 건네는 사람](../../assets/posts/claude-md-skill-md-assistant-guide/claude-md-skill-md-assistant-guide-2.webp)
*로봇 도우미에게 업무 지침 한 장을 건네는 사람 (AI 생성 이미지)*

### /init 명령어로 초안 만들고 다듬기

빈 파일에서 시작하기 어렵다면 명령어로 초안을 만들 수 있습니다.

1. 문서 작업 폴더에서 Claude Code를 실행합니다.
2. `/init`을 입력해 CLAUDE.md 초안을 만듭니다.
3. 초안에서 필요 없는 내용을 지우고 내 업무 규칙을 더합니다.
4. `/memory`를 입력해 지침 파일을 확인하고 편집합니다.

`/memory`에서는 자동 메모리 기능도 켜고 끌 수 있습니다. 자동 메모리는 Claude가 작업 중에 스스로 남기는 메모입니다. 내가 직접 쓰는 CLAUDE.md와는 다릅니다.

### 이메일·보고서 업무용 CLAUDE.md 예시

```markdown
# 업무 문서 작성 지침

## 역할
- 이 폴더에서는 업무 이메일과 보고서 초안을 작성한다.

## 말투와 형식
- 합니다체로 쓰고, 한 문장에 한 가지 내용만 담는다.
- 결론을 먼저 쓰고 이유와 근거를 뒤에 쓴다.
- 날짜는 2027-01-10 형식으로 쓴다.

## 사실 확인
- 내가 주지 않은 수치, 일정, 이름은 지어내지 않는다.
- 빠진 정보는 [확인 필요]로 표시한다.

## 금지 사항
- 고객 개인정보와 비밀번호를 문서에 넣지 않는다.
- 원본 자료를 고치지 않고 새 파일로 저장한다.
```

"잘 써 줘"보다 "결론을 먼저 쓴다"처럼 결과를 보고 확인할 수 있는 문장이 좋습니다. 지시를 구체적으로 쓰는 방법은 [좋은 프롬프트의 4요소](/blog/prompt-four-elements/)를 참고할 수 있습니다.

## 이메일·보고서 작성 스킬(SKILL.md) 직접 만들기

![로봇이 메모를 정리하고 사람이 이메일 초안을 살피는 장면](../../assets/posts/claude-md-skill-md-assistant-guide/claude-md-skill-md-assistant-guide-3.webp)
*로봇이 메모를 정리하고 사람이 이메일 초안을 살피는 장면 (AI 생성 이미지)*

### 머리말(frontmatter) 항목과 실행 제어 옵션

SKILL.md는 맨 위의 머리말(frontmatter)과 그 아래 본문으로 이루어집니다. 머리말은 `---` 두 줄 사이에 적는 설정입니다.

- `name`: 스킬 이름입니다. Agent Skills 공개 표준에 따르면 영문 소문자, 숫자, 하이픈만 최대 64자까지 쓸 수 있습니다. 폴더 이름과도 같아야 합니다.
- `description`: 스킬의 기능과 사용할 때를 적습니다. 같은 표준에서 최대 1,024자입니다.
- `disable-model-invocation`: `true`로 두면 사용자가 명령어로 부를 때만 실행됩니다.
- `allowed-tools`: 스킬을 실행하는 동안 미리 허용할 도구를 정합니다.

자동으로 불러오게 하려면 `description`이 중요합니다. Claude가 이 설명을 보고 요청에 맞는 스킬인지 판단하기 때문입니다.

### 예시 1: 주간 업무 보고서 스킬(weekly-report)

`.claude/skills/weekly-report/SKILL.md`에 저장합니다.

```markdown
---
name: weekly-report
description: 업무 메모를 주간 업무 보고서로 정리한다. 사용자가 주간 보고서나 주간 업무 정리를 요청할 때 사용한다.
---

# 주간 업무 보고서 작성

## 순서
1. 사용자가 준 메모를 완료, 진행 중, 문제로 나눈다.
2. 기간이나 담당자가 빠졌으면 먼저 질문한다.
3. 아래 형식으로 초안을 쓴다.
4. 메모에 없는 수치나 성과가 들어갔는지 점검한다.

## 출력 형식
- 이번 주 요약: 3줄 이내
- 완료한 일: 항목별 한 줄
- 진행 중인 일: 현재 상태와 다음 단계
- 문제와 요청 사항: 없으면 "없음"
- 다음 주 계획: 우선순위 순서
```

사용 방법은 두 가지입니다. `/weekly-report`를 입력해 직접 부르거나, "이 메모로 주간 보고서를 써 줘"라고 요청합니다. 뒤의 방법은 요청이 설명과 맞을 때 Claude가 스킬을 불러옵니다.

### 예시 2: 고객 응대 이메일 초안 스킬(client-email)

이번에는 직접 부를 때만 실행되도록 설정합니다. `.claude/skills/client-email/SKILL.md`에 저장합니다.

```markdown
---
name: client-email
description: 고객 문의에 답하는 이메일 초안을 작성한다. 고객 회신 메일이 필요할 때 사용한다.
disable-model-invocation: true
---

# 고객 이메일 초안 작성

## 순서
1. 고객의 질문이나 요청을 한 줄로 정리한다.
2. 답변에 필요한 정보가 없으면 먼저 질문한다.
3. 제목, 인사, 답변, 다음 단계, 맺음말 순서로 쓴다.

## 규칙
- 확정되지 않은 일정, 환불, 보상을 약속하지 않는다.
- 확인이 필요한 부분은 [확인 필요]로 표시한다.
- 초안만 작성하고 발송하지 않는다.
```

`/client-email`을 입력하고 문의 내용과 답변 방향을 알려 주면 됩니다. 고객 이름과 연락처는 "고객 A"처럼 바꿔 넣는 것이 좋습니다. 보내기 전에는 사실관계와 말투를 직접 확인합니다.

## 입문자가 자주 겪는 실수와 주의할 점

![공유 문서와 분리해 열쇠를 서랍에 보관하는 사람](../../assets/posts/claude-md-skill-md-assistant-guide/claude-md-skill-md-assistant-guide-4.webp)
*공유 문서와 분리해 열쇠를 서랍에 보관하는 사람 (AI 생성 이미지)*

### 분량 관리: CLAUDE.md 200줄, SKILL.md 500줄

Claude Code 공식 문서는 CLAUDE.md를 200줄 이하로 유지하도록 권장합니다. SKILL.md 본문의 권장 분량은 500줄 이하입니다. 긴 참고 자료는 `references/`, 템플릿은 `assets/` 폴더로 나눕니다.

스킬 개수와 설명 길이도 살펴야 합니다. 스킬 목록에는 컨텍스트 창의 약 1% 수준으로 글자 예산이 정해져 있습니다. 이를 넘으면 덜 쓰는 스킬의 설명부터 빠져 자동으로 불러오지 못할 수 있습니다.

### 비밀값과 개인정보는 적지 않기

지침 파일은 팀 저장소에 올라가 여러 사람이 볼 수 있습니다. API 키, 비밀번호, 고객 정보는 CLAUDE.md와 SKILL.md에 적어서는 안 됩니다. 나만 쓰는 `CLAUDE.local.md`와 비밀값을 담은 `.env`는 `.gitignore`(Git 저장소에 올리지 않을 파일 목록)에 추가합니다.

```text
CLAUDE.local.md
.env
```

어떤 정보를 빼야 할지 헷갈린다면 [AI에 입력하면 안 되는 정보 7가지](/blog/ai-input-privacy-rules/)에서 확인할 수 있습니다.

### 지침 파일은 강제 잠금이 아니다

CLAUDE.md에 금지 사항을 적어도 항상 지켜진다는 보장은 없습니다. Claude가 참고하는 지침이지, 행동을 막는 잠금장치가 아니기 때문입니다.

반드시 막아야 하는 동작은 훅(hooks, 정해진 시점에 자동 실행되는 명령)이나 거부 규칙(deny rules)으로 설정합니다. 중요한 문서는 사람이 마지막에 검토하는 단계도 남겨 두는 것이 좋습니다.

## 정리

- 항상 지킬 규칙은 CLAUDE.md에, 특정 작업의 절차는 SKILL.md에 적습니다.
- 프로젝트용 파일은 `./CLAUDE.md`와 `.claude/skills/<스킬 이름>/SKILL.md`에 둡니다.
- 스킬 설명에는 기능과 사용할 때를 함께 적고, 직접 부를 때만 쓰려면 `disable-model-invocation: true`를 넣습니다.
- 비밀값은 지침 파일에 적지 않고, 반드시 막을 동작은 훅이나 거부 규칙으로 설정합니다.

## 참고 자료

- [How Claude remembers your project](https://code.claude.com/docs/en/memory) (Anthropic, Claude Code 공식 문서)
- [Extend Claude with skills](https://code.claude.com/docs/en/skills) (Anthropic, Claude Code 공식 문서)
- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices) (Anthropic, Claude Code 공식 문서)
- [Extend Claude Code](https://code.claude.com/docs/en/features-overview) (Anthropic, Claude Code 공식 문서)
- [Specification](https://agentskills.io/specification) (Agent Skills 공개 표준)
