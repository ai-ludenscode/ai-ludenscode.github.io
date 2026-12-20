---
title: 'API 없이 AI로 블로그 운영하기: 구독형 AI CLI를 활용한 구조'
description: 'API 키와 토큰 과금 없이, 구독 중인 Claude와 Gemini의 CLI만으로 블로그 글을 쓰고 배포하는 구조를 설계했습니다. 장점과 한계, 약관상 주의점까지 정리합니다.'
pubDate: '2026-12-21T09:10:00+09:00'
heroImage: '../../assets/heroes/blog-automation-without-api-claude-gemini-cli.png'
heroAlt: 'API 없이 블로그 자동화: 구독형 AI CLI로 만드는 글쓰기 흐름'
category: 'ai-workflow'
tags: ['AI 블로그 자동화', 'Claude', 'Gemini', 'AI 글쓰기', 'Astro']
draft: false
---

블로그를 만들기로 하고 AI와 처음 설계를 논의했을 때, 처음 나온 안은 전형적인 구조였습니다. 웹 서비스를 만들고, AI 회사의 API를 연결하고, 클라우드에 데이터베이스를 붙이는 방식이었습니다. 깔끔했지만 마음에 걸리는 점이 있었습니다. **이미 Claude와 Gemini를 구독하고 있는데, 왜 API 요금을 또 내야 하지?**

그래서 그 안을 접고 질문을 바꿨습니다. "API를 쓰지 않고, 지금 구독 중인 AI만으로 블로그를 운영할 수 있을까?" 이 글은 그 질문에 대한 답으로 만든 구조입니다.

AI로 블로그 글을 자동으로 쓰는 방법을 찾아보면 대부분 **API**를 씁니다. API 키를 발급받고, 쓴 만큼 토큰 요금을 냅니다. 그런데 이미 Claude나 Gemini를 **구독**하고 있다면, 그 구독만으로도 글쓰기 흐름을 만들 수 있습니다.

이 글은 이 블로그(LudensCode AI)를 실제로 그렇게 운영하기 위해 설계한 구조입니다.

## 핵심 아이디어: CLI를 프로그램에서 부른다

Claude Code와 Antigravity CLI는 터미널에서 쓰는 AI 도구입니다. 두 도구 모두 **headless 모드**가 있어서, 프롬프트 하나를 넣으면 결과만 출력하고 끝납니다.

![터미널에 명령을 입력하는 개발자](../../assets/posts/blog-automation-without-api/blog-automation-without-api-1.webp)
*터미널에 명령을 입력하는 개발자 (AI 생성 이미지)*

```powershell
claude -p "이 개요로 본문을 써줘 ..." --output-format json
agy -p "이 초안을 검토해줘 ..." --output-format json
```

이 명령을 사람이 직접 치는 대신 **프로그램이 대신 실행**하게 하면, 구독 계정으로 로그인된 상태 그대로 AI를 쓸 수 있습니다. API 키도, 별도 토큰 요금도 없습니다.

## 전체 구조

![CLI에서 글을 만들어 예약 공개하는 흐름](../../assets/posts/blog-automation-without-api/blog-automation-without-api-2.webp)
*CLI에서 글을 만들어 예약 공개하는 흐름 (AI 생성 이미지)*

```
[내 PC]
  글쓰기 도구 (localhost)
    ① 주제·키워드·내 경험 메모 입력
    ② Gemini (agy -p): 자료 정리, 개요 작성
    ③ Claude (claude -p): 개요대로 본문 작성
    ④ Gemini (agy -p): 사실 오류, SEO 기준 교차 검토
    ⑤ 사람: 편집, 경험·스크린샷 추가, 최종 확인
    ⑥ Markdown 파일로 저장
        ↓ git push
[GitHub]
  GitHub Actions가 Astro로 빌드 → GitHub Pages에 배포
        ↓
[방문자] https://ai.ludenscode.com
```

### 왜 두 AI를 같이 쓰나

한 AI가 쓴 글을 같은 AI가 검토하면 자기 실수를 잘 못 잡습니다. **다른 회사의 모델이 교차 검토**하면 한쪽의 실수를 다른 쪽이 발견할 가능성이 높아집니다. 또 한쪽이 사용량 한도에 걸려도 다른 쪽으로 이어 갈 수 있습니다.

### 왜 정적 블로그인가

블로그는 [Astro](https://astro.build)로 만든 정적 사이트입니다. 글은 Markdown 파일이고, `git push`만 하면 GitHub Actions가 빌드해서 GitHub Pages에 올립니다. 블로그 플랫폼의 글쓰기 API가 필요 없으므로 **처음부터 끝까지 외부 API 없이** 돌아갑니다.

## API 방식과 비교

![API 방식과 CLI 방식을 저울로 비교](../../assets/posts/blog-automation-without-api/blog-automation-without-api-3.webp)
*API 방식과 CLI 방식을 저울로 비교 (AI 생성 이미지)*

| 항목 | API 방식 | 구독 CLI 방식 |
|------|------|------|
| 비용 | 토큰 단위 과금 | 구독료 안에서 사용 |
| 실행 위치 | 서버 어디서나 | **로그인된 내 PC**에서만 |
| 속도 | 빠름 | CLI를 띄우는 준비 시간이 추가됨 (한 번에 수 초) |
| 사용 한도 | 결제한 만큼 | 구독 사용량 한도를 일반 사용과 공유 |
| 여러 사람에게 서비스 | 가능 | **불가 (개인용)** |
| 구현 난이도 | SDK로 간단 | 프로세스 실행, 출력 파싱 필요 |

## 꼭 지켜야 할 점

![게시 전에 초안을 검토하는 사람](../../assets/posts/blog-automation-without-api/blog-automation-without-api-4.webp)
*게시 전에 초안을 검토하는 사람 (AI 생성 이미지)*

### 1. 개인용으로만

구독 계정은 **본인이 쓰라고 제공되는 것**입니다. 내 구독으로 다른 사람들에게 글쓰기 서비스를 제공하면 약관에 어긋날 수 있습니다. 이 구조는 **내 블로그에 내가 글을 쓰는 용도**로만 씁니다.

### 2. AI가 쓴 글을 그대로 올리지 않기

검색엔진은 대량으로 찍어낸 저품질 글을 스팸으로 봅니다. 또 검색 결과 맨 위에 AI 요약이 나오는 시대에는 누구나 만들 수 있는 글의 가치가 떨어집니다. 그래서 ⑤단계에서 **직접 써 본 결과, 스크린샷, 실제 수치**처럼 사람만 넣을 수 있는 내용을 반드시 더합니다.

### 3. headless 모드는 텍스트 작업에만

headless 모드에서는 AI가 파일을 고치거나 명령을 실행하려 할 때 승인할 사람이 없어서 자동으로 거부됩니다. 글쓰기 도구에서는 AI에게 **텍스트만 받아 오고**, 파일 저장과 배포는 프로그램이 직접 합니다.

## 지금 단계와 앞으로

지금은 글쓰기 도구를 만들기 전이라, Claude Code와 대화하면서 같은 흐름을 손으로 진행하고 있습니다. 이 글을 포함한 초기 글들이 그렇게 만들어졌습니다. 글쓰기 도구를 만들면 ②~⑥을 버튼 몇 번으로 처리할 수 있게 됩니다. 만드는 과정도 이 블로그에 연재할 예정입니다.

## 정리

- 구독 중인 AI의 **CLI headless 모드**를 프로그램에서 부르면 API 없이 글쓰기 자동화가 가능합니다.
- **정적 블로그 + git push 배포**를 조합하면 블로그 쪽에도 API가 필요 없습니다.
- 대신 **내 PC에서만, 나 혼자** 쓰는 구조이고, **사람의 검토와 경험 추가**가 빠지면 안 됩니다.
