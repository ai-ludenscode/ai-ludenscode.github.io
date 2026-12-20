---
title: 'Claude Code vs Antigravity CLI headless 모드 비교: 실행 시간과 출력 형식 실측'
description: 'claude -p와 agy -p를 같은 질문으로 실행해 응답 시간, JSON 출력 형식, 권한 처리 방식을 비교했습니다. AI CLI를 스크립트나 자동화에 붙이려는 분을 위한 실측 기록입니다.'
pubDate: '2026-12-21T09:00:00+09:00'
heroImage: '../../assets/heroes/claude-p-vs-agy-p-headless-mode-benchmark.png'
heroAlt: 'headless 모드 비교: claude -p와 agy -p 실측 결과'
category: 'ai-tools'
tags: ['Claude Code', 'Antigravity CLI', 'headless 모드', 'AI 자동화', 'CLI']
draft: false
---

저는 API를 쓰지 않고 구독 중인 AI만으로 블로그 글쓰기를 자동화하고 싶었습니다. 그러려면 프로그램이 Claude Code와 Antigravity CLI를 대신 불러야 합니다. 그런데 막상 설계하려고 보니 기본적인 것도 몰랐습니다. 한 번 부르는 데 몇 초가 걸리는지, 결과는 어떤 모양으로 돌아오는지, 승인이 필요한 작업은 어떻게 되는지.

추측으로 설계하기보다 **직접 돌려 보고 숫자로 확인**하기로 했습니다. 이 글은 그 기록입니다. 실제로 해 보니 예상하지 못한 함정도 하나 있었습니다.

AI 코딩 도구는 보통 대화형으로 쓰지만, **headless 모드**를 쓰면 프롬프트 하나를 넣고 결과만 받아 올 수 있습니다. 스크립트, 자동화, 다른 프로그램에서 AI를 부를 때 쓰는 방식입니다.

이 글에서는 Claude Code의 `claude -p`와 Antigravity CLI의 `agy -p`를 **같은 질문으로 직접 실행해서** 비교했습니다.

## headless 모드란?

![화면 없이 터미널로 일하는 개발자](../../assets/posts/claude-code-vs-antigravity-headless/claude-code-vs-antigravity-headless-1.webp)
*화면 없이 터미널로 일하는 개발자 (AI 생성 이미지)*

| 모드 | 명령 | 동작 |
|------|------|------|
| 대화형 | `claude`, `agy` | 터미널에서 주고받으며 작업 |
| headless (print) | `claude -p "..."`, `agy -p "..."` | 프롬프트 하나를 실행하고 결과를 출력한 뒤 종료 |

headless 모드는 사람이 중간에 개입하지 않는다는 점이 핵심입니다. 그래서 **권한 처리**와 **출력 형식**이 대화형과 다르게 동작합니다.

## 테스트 방법

Windows PowerShell에서 같은 질문을 두 도구에 넣고, 명령 시작부터 끝까지 걸린 시간을 쟀습니다.

```powershell
claude -p "한 문장으로만 답하세요: 정적 사이트의 장점은?" --output-format json
agy -p "한 문장으로만 답하세요: 정적 사이트의 장점은?" --output-format json
```

> 한 번씩 측정한 결과라서 네트워크 상태나 서버 부하에 따라 달라질 수 있습니다. 경향을 보는 참고 자료로 봐 주세요.

## 결과 1: 실행 시간

![두 터미널의 실행 시간을 비교하는 개발자](../../assets/posts/claude-code-vs-antigravity-headless/claude-code-vs-antigravity-headless-2.webp)
*두 터미널의 실행 시간을 비교하는 개발자 (AI 생성 이미지)*

| 도구 | 전체 실행 시간 | 도구가 보고한 처리 시간 |
|------|------|------|
| `claude -p` | 약 5.6초 | `duration_api_ms`: 약 2.0초 |
| `agy -p` | 약 12.7초 | `duration_seconds`: 약 5.5초 |

두 도구 모두 **실제 모델 응답 시간보다 전체 실행 시간이 더 깁니다.** 매번 CLI 프로그램을 새로 띄우고, 설정과 지침 파일을 읽고, 인증을 확인하는 준비 시간이 붙기 때문입니다. 자동화에서 짧은 질문을 여러 번 나눠 부르면 이 준비 시간이 계속 쌓이므로, **가능하면 한 번에 묶어서 요청하는 편이 효율적**입니다.

## 결과 2: 답변

두 답변 모두 질문의 요구(한 문장)를 지켰습니다.

- **claude:** "정적 사이트는 서버에서 따로 처리할 일 없이 미리 만들어 둔 파일을 CDN으로 바로 보내기 때문에 빠르고 저렴하며, 공격받을 곳이 적어 안전합니다."
- **agy:** "정적 사이트는 미리 생성된 파일을 바로 제공하므로 로딩 속도가 매우 빠르고, 서버 측 처리나 데이터베이스가 없어 보안성이 높으며, 호스팅 비용이 저렴하고 트래픽 확장이 쉽다는 장점이 있습니다."

## 결과 3: JSON 출력 형식

`--output-format json`을 쓰면 둘 다 JSON 한 덩어리를 돌려주지만, **필드 이름이 다릅니다.** 프로그램에서 두 도구를 함께 쓰려면 이 차이를 맞춰 주는 코드가 필요합니다.

![출력 형식을 검토하는 두 사람](../../assets/posts/claude-code-vs-antigravity-headless/claude-code-vs-antigravity-headless-3.webp)
*출력 형식을 검토하는 두 사람 (AI 생성 이미지)*

| 항목 | `claude -p` | `agy -p` |
|------|------|------|
| 답변 본문 | `result` | `response` |
| 세션/대화 ID | `session_id` | `conversation_id` |
| 처리 시간 | `duration_api_ms` (밀리초) | `duration_seconds` (초) |
| 성공 여부 | `terminal_reason`, `stop_reason` | `status` (`SUCCESS`) |
| 토큰 사용량 | `usage` (캐시 토큰 구분) | `usage` (`total_tokens` 포함) |
| 권한 거부 기록 | `permission_denials` 배열 | 거부 시 안내 메시지 출력 |

`claude -p`의 JSON에는 `total_cost_usd` 값도 있습니다. 구독 계정으로 실행했을 때도 표시되는데, 정가 기준으로 환산한 참고값으로 보이며 구독 사용자에게 따로 청구되는 금액은 아닙니다. 구독 계정에서는 사용량 한도에서 차감됩니다.

## 결과 4: 권한 처리

headless 모드에서 가장 조심할 부분입니다. 대화형에서는 AI가 파일을 수정하거나 명령을 실행하려 할 때 사용자에게 승인을 묻는데, **headless 모드에서는 물어볼 사람이 없습니다.**

![권한을 확인받는 로봇](../../assets/posts/claude-code-vs-antigravity-headless/claude-code-vs-antigravity-headless-4.webp)
*권한을 확인받는 로봇 (AI 생성 이미지)*

실제로 `agy -p`에 "프로젝트 상태를 파악하라"고 시켰더니, agy가 `git status`를 실행하려다 이런 메시지와 함께 아무 결과도 내지 않았습니다.

```
no output produced — a tool required the "command" permission
that headless mode cannot prompt for, so it was auto-denied.
```

해결 방법은 세 가지입니다.

1. **프롬프트로 범위 제한:** "터미널 명령은 실행하지 말고 파일 읽기만 하라"고 지시 → 실제로 이 방법으로 해결했습니다.
2. **필요한 권한만 허용:** 설정 파일의 허용 목록에 특정 명령만 추가
3. **모든 권한 자동 승인:** `--dangerously-skip-permissions` → 이름 그대로 위험하므로 격리된 환경이 아니면 권하지 않습니다.

Claude Code도 headless 모드에서 승인이 필요한 도구는 실행되지 않고, 거부된 내역이 `permission_denials`에 남습니다.

## 그 밖에 유용한 옵션

| 목적 | Claude Code | Antigravity CLI |
|------|------|------|
| 출력 형식 | `--output-format text/json/stream-json` | `--output-format text/json/stream-json` |
| 읽기 전용으로 계획만 | `--permission-mode plan` | `--mode plan` |
| 시간 제한 | (스크립트에서 직접 처리) | `--print-timeout 180s` |
| 사용량 확인 | `/usage` (대화형) | `agy usage` |

## 정리

- **속도:** 이번 측정에서는 `claude -p`가 약 2배 빨랐습니다. 두 도구 모두 프로그램을 띄우는 준비 시간이 꽤 큽니다.
- **출력:** 둘 다 JSON을 지원하지만 필드 이름이 달라서 맞춰 주는 코드가 필요합니다.
- **권한:** headless 모드에서는 승인이 필요한 작업이 자동 거부됩니다. 글 생성처럼 **텍스트만 주고받는 작업**에 쓰는 것이 가장 안정적입니다.

이 블로그는 이 결과를 바탕으로, API 없이 두 CLI를 번갈아 불러 글을 쓰는 도구를 만들 계획입니다.
