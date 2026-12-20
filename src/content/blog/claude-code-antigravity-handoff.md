---
title: 'Claude Code 토큰 제한 대비: Antigravity CLI로 작업 이어가는 법'
description: 'Claude Code가 사용량 제한에 걸려도 Antigravity CLI(agy)로 끊김 없이 작업을 이어가는 인수인계 구조를 실제로 만들어 본 과정입니다. AGENTS.md, 인수인계 파일, hook, 전환 스크립트까지 정리했습니다.'
pubDate: '2026-12-20T09:10:00+09:00'
heroImage: '../../assets/heroes/claude-code-antigravity-cli-handoff-token-limit.png'
heroAlt: '토큰 제한 대비 전략: Claude Code에서 Antigravity CLI로 인수인계'
category: 'ai-tools'
tags: ['Claude Code', 'Antigravity CLI', 'AI 코딩 에이전트', '토큰 제한', 'AGENTS.md']
draft: false
---

이 블로그를 만들기로 하고 Claude Code를 켰을 때, 제가 가장 먼저 한 질문은 블로그에 관한 것이 아니었습니다. **"토큰 제한에 걸리면 어떻게 하지?"**였습니다. 긴 작업을 하다 보면 사용량 제한은 꼭 가장 바쁠 때 걸립니다. 그때마다 기다리거나, 다른 AI 도구를 열어 처음부터 상황을 다시 설명하는 일은 생각만 해도 번거로웠습니다.

그래서 본격적인 작업을 시작하기 전에, **어느 도구로 바뀌어도 그대로 이어서 일할 수 있는 구조**부터 만들었습니다. 결과적으로 이 블로그의 모든 작업은 이 구조 위에서 진행되고 있습니다.

Claude Code로 한창 작업하다가 사용량 제한에 걸리면 작업이 그대로 멈춥니다. 제한이 풀릴 때까지 기다리거나, 다른 AI 도구로 넘어가서 처음부터 상황을 다시 설명해야 합니다.

이 글은 그 문제를 해결하려고 **Claude Code와 Antigravity CLI(`agy`)가 서로 작업을 이어받을 수 있는 구조**를 직접 만들어 본 기록입니다. 이 블로그도 이 구조 위에서 만들고 있습니다.

## 핵심 원칙: 대화가 아니라 파일에 기록한다

AI 코딩 도구를 바꾸면 **대화 기록은 넘어가지 않습니다.** Claude Code와 나눈 대화를 Antigravity는 모릅니다. 그래서 작업 상태를 대화가 아니라 **저장소 안의 파일과 git 커밋**에 남겨야 합니다.

![문서 바통을 넘기는 두 AI 에이전트](../../assets/posts/claude-code-antigravity-handoff/claude-code-antigravity-handoff-1.webp)
*문서 바통을 넘기는 두 AI 에이전트 (AI 생성 이미지)*

그러면 어느 에이전트든 같은 파일을 읽고 같은 지점에서 이어 갈 수 있습니다. 사람 사이의 업무 인수인계 문서와 같은 개념입니다.

## 전체 구조

![작업 상태를 노트에 기록하는 사람](../../assets/posts/claude-code-antigravity-handoff/claude-code-antigravity-handoff-2.webp)
*작업 상태를 노트에 기록하는 사람 (AI 생성 이미지)*

```
프로젝트/
├── AGENTS.md          모든 에이전트 공통 지침 (진짜 내용은 여기에만)
├── CLAUDE.md          "@AGENTS.md" 한 줄 → Claude Code가 AGENTS.md를 불러옴
├── GEMINI.md          "AGENTS.md를 읽고 따르라"는 안내
├── .handoff/
│   ├── HANDOFF.md     지금 하던 일, 다음 단계, 주의 사항
│   ├── TASKS.md       작업 체크리스트
│   ├── DECISIONS.md   이미 내린 결정과 이유
│   └── auto_snapshot.md  hook이 자동으로 쓰는 git 상태
├── .claude/settings.json   Stop, PreCompact hook 등록
└── scripts/
    ├── handoff_snapshot.ps1
    ├── continue_with_antigravity.ps1
    └── continue_with_claude.ps1
```

### 1. 지침은 AGENTS.md 하나로

지침을 도구마다 따로 쓰면 금방 내용이 어긋납니다. 그래서 진짜 지침은 `AGENTS.md`에만 쓰고, `CLAUDE.md`에는 `@AGENTS.md` 한 줄만 넣었습니다. Claude Code는 `@파일` 문법으로 다른 파일을 불러올 수 있습니다.

AGENTS.md에는 이런 내용을 넣었습니다.

- **세션 시작 절차:** HANDOFF.md → TASKS.md → DECISIONS.md를 읽고 `git status`로 실제 상태 확인
- **작업 규칙:** 작업 단위가 끝날 때마다 HANDOFF.md를 갱신하고, `[claude]` 또는 `[antigravity]` 접두어로 커밋
- **코딩 규칙:** 주석 언어, 변수 이름 규칙 등

### 2. HANDOFF.md 형식을 고정

```markdown
# Handoff
- 마지막 갱신: 2026-12-19 15:40 / 작성: claude-code
- 브랜치: main · 마지막 커밋: a1b2c3d

## 지금 하던 일
## 다음 단계
## 주의 사항
```

형식을 고정해 두면 어느 에이전트가 쓰든 같은 구조로 남고, 다음 에이전트가 빠르게 읽을 수 있습니다.

### 3. hook으로 자동 스냅샷

제한은 예고 없이 걸리기 때문에, 에이전트가 HANDOFF.md 갱신을 놓칠 수 있습니다. 그래서 Claude Code의 **hook**을 이용해 최소한의 상태를 자동으로 남기게 했습니다.

- **Stop:** Claude Code가 응답을 마칠 때마다 실행
- **PreCompact:** 대화가 길어져 컨텍스트를 압축하기 직전에 실행

두 hook 모두 같은 스크립트를 실행해서 현재 브랜치, 마지막 커밋, 커밋되지 않은 변경, 최근 커밋 10개를 `auto_snapshot.md`에 기록합니다. 이 파일은 계속 바뀌므로 git 추적에서는 뺐습니다.

### 4. 전환 스크립트

Claude Code가 제한에 걸리면 스크립트 하나만 실행합니다.

```powershell
.\scripts\continue_with_antigravity.ps1
```

이 스크립트는 다음 순서로 동작합니다.

1. 스냅샷을 한 번 더 기록
2. 전환 기록(`SWITCH_LOG.md`)에 시각 추가
3. `agy -i "<인수인계 프롬프트>"`로 Antigravity를 대화형으로 실행

프롬프트에 긴 내용을 직접 넣지 않고 **"AGENTS.md와 .handoff/ 파일을 읽고 다음 단계부터 이어서 하라"**고만 지시했습니다. 긴 텍스트를 명령줄 인자로 넘기면 따옴표나 줄바꿈 때문에 깨지기 쉽기 때문입니다.

반대 방향(`continue_with_claude.ps1`)도 같은 구조입니다.

## 실제로 테스트해 보니

전환 전에 `agy -p`(한 번 실행하고 결과만 출력하는 모드)로 인수인계가 되는지 확인했습니다. 결과는 이랬습니다.

![같은 작업을 이어서 하는 협업 장면](../../assets/posts/claude-code-antigravity-handoff/claude-code-antigravity-handoff-3.webp)
*같은 작업을 이어서 하는 협업 장면 (AI 생성 이미지)*

- **첫 시도는 실패했습니다.** agy가 상태를 확인하려고 `git status`를 실행하려 했는데, `-p` 모드에서는 권한을 물어볼 수 없어서 자동으로 거부되었습니다.
- **두 번째 시도는 성공했습니다.** 프롬프트에 "터미널 명령 없이 파일만 읽으라"고 넣자, agy가 다섯 개 파일을 모두 읽고 현재 상태와 다음 할 일을 정확히 요약했습니다. 특히 `auto_snapshot.md`가 HANDOFF.md보다 최신이라는 점까지 알아채고 그 기록으로 마지막 커밋을 확인했습니다.

실제 전환 스크립트는 대화형(`-i`)이라 권한 요청이 화면에 뜨고 사람이 승인할 수 있으므로 이 문제가 없습니다.

## 만들면서 겪은 함정

![함정을 조심스럽게 피해 가는 사람](../../assets/posts/claude-code-antigravity-handoff/claude-code-antigravity-handoff-4.webp)
*함정을 조심스럽게 피해 가는 사람 (AI 생성 이미지)*

- **Windows PowerShell 5.1과 한글:** BOM 없는 UTF-8로 저장한 `.ps1` 파일은 한글이 깨져서 읽힙니다. 스크립트를 **UTF-8 BOM**으로 저장해서 해결했습니다.
- **스냅샷 파일 커밋:** 처음에는 `auto_snapshot.md`도 커밋했는데, hook이 응답마다 파일을 바꾸니 작업 트리가 항상 "수정됨" 상태였습니다. `.gitignore`에 넣어 해결했습니다.
- **자동 파일은 보조일 뿐:** 스냅샷은 git 상태만 알려 줍니다. "무엇을 하려고 했는지"는 결국 에이전트가 HANDOFF.md에 써야 합니다. 그래서 작업을 작게 쪼개서 자주 기록하는 규칙이 가장 중요했습니다.

## 정리

| 구성 요소 | 역할 |
|------|------|
| AGENTS.md | 모든 에이전트가 따르는 단 하나의 지침 |
| .handoff/ | 사람이 쓰는 인수인계 문서 |
| hook 스냅샷 | 기록을 놓쳤을 때의 안전망 |
| 전환 스크립트 | 한 번의 실행으로 다른 에이전트에 넘기기 |
| 잦은 커밋 | 중단되어도 잃는 작업을 최소화 |

AI 코딩 도구는 앞으로도 사용량 제한이 있을 겁니다. 도구 하나에 기대기보다, **어떤 도구로 바뀌어도 이어갈 수 있게 상태를 파일로 남기는 습관**이 더 확실한 대비책이었습니다.
