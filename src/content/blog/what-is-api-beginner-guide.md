---
title: 'API란? 뜻과 API 키, Claude API 첫 호출까지'
description: 'API란 무엇인지 식당 주문 비유로 쉽게 설명합니다. 채팅 앱과 API의 요금·데이터 정책 차이, API 키 관리법, Claude API 첫 호출 준비 순서와 예시 코드를 정리했습니다.'
pubDate: '2027-01-08T09:00:00+09:00'
heroImage: '../../assets/heroes/api-meaning.png'
heroAlt: '앱 화면과 서버 사이 요청·응답 화살표, API 키 그림과 함께 ''API란? 뜻과 API 키'' 제목을 담은 이미지'
category: 'it-tech'
tags: ['API란', 'API 뜻', 'API 키', 'Claude API', 'API 호출']
draft: false
---

AI 도구 소개 글이나 IT 기사를 읽다 보면 "API로 연결한다", "API 키를 발급받는다" 같은 말이 자주 나옵니다. 개발자에게는 익숙한 말이지만, 처음 보는 사람에게는 무엇을 가리키는지 알기 어렵습니다. 평소 쓰는 Claude나 ChatGPT 채팅 앱과 무엇이 다른지도 헷갈립니다.

**API**(Application Programming Interface)는 프로그램과 프로그램이 정해진 약속에 따라 요청과 응답을 주고받는 연결 창구입니다. 사람이 화면을 눌러 쓰는 것이 채팅 앱이라면, 프로그램이 직접 말을 걸어 쓰는 것이 API입니다.

이 글에서는 API란 무엇인지 식당 주문 비유로 설명합니다. 이어서 채팅 앱과 API의 요금·데이터 정책 차이, API 키를 안전하게 다루는 법, Claude API를 처음 호출하는 순서와 예시 코드를 정리합니다.

## API란 무엇일까? 식당 주문으로 이해하는 API 뜻

AWS 공식 문서는 API를 "정의와 프로토콜의 집합을 사용해 두 소프트웨어 구성 요소가 서로 통신할 수 있게 해 주는 메커니즘"이라고 설명합니다. 한쪽이 요청(request)을 보내면 다른 쪽이 응답(response)을 돌려주는, 일종의 서비스 계약이라는 뜻입니다.

![손님 주문을 주방에 전하는 직원 장면](../../assets/posts/what-is-api-beginner-guide/what-is-api-beginner-guide-1.webp)
*손님 주문을 주방에 전하는 직원 장면 (AI 생성 이미지)*

### 손님·직원·주방·메뉴판으로 보는 API 구조

이 정의를 식당에 비유하면 이해하기 쉽습니다.

| 식당 | API 세계 | 하는 일 |
|---|---|---|
| 손님 | 내 프로그램 | 원하는 것을 요청합니다 |
| 메뉴판 | API 문서 | 무엇을 어떤 형식으로 주문할 수 있는지 알려 줍니다 |
| 직원 | API | 주문을 받아 주방에 전달하고 음식을 가져옵니다 |
| 주방 | 서비스 제공자의 서버 | 실제로 요리(계산, 답 생성)를 합니다 |

손님은 주방에서 어떻게 요리하는지 몰라도 됩니다. 메뉴판에 적힌 대로 주문하면 음식이 나옵니다. MDN Web Docs도 비슷하게 설명합니다. API는 복잡한 내부 코드를 단순한 창구로 감싸 주며, 전기 원리를 몰라도 콘센트에 가전제품을 꽂으면 전기를 쓸 수 있는 것과 같다고 비유합니다.

### 일상에서 이미 쓰고 있는 API 사례

우리는 모르는 사이에 API를 자주 씁니다.

- **날씨 앱**: 앱이 기상 데이터를 가진 서버에 API로 오늘 날씨를 요청하고 받아 화면에 보여 줍니다.
- **간편 결제**: 쇼핑몰이 결제 회사의 API에 결제를 요청하고 승인 결과를 받습니다.
- **지도**: 배달 앱이나 부동산 앱 안의 지도는 지도 서비스의 API로 불러온 것입니다.

AI도 마찬가지입니다. Claude API를 쓰면 내가 만든 프로그램이 Claude에게 질문을 보내고 답을 받아 올 수 있습니다.

## 채팅 앱과 API의 차이: 구독형 AI와 언제 다르게 쓸까

같은 Claude라도 채팅 앱과 API는 쓰는 방식과 요금, 약관이 다릅니다.

![채팅 앱과 코드 자동화를 비교하는 장면](../../assets/posts/what-is-api-beginner-guide/what-is-api-beginner-guide-2.webp)
*채팅 앱과 코드 자동화를 비교하는 장면 (AI 생성 이미지)*

### 요금 구조와 사용 방식 비교

| 구분 | Claude 채팅 앱 | Claude API |
|---|---|---|
| 쓰는 사람 | 사람이 화면에서 직접 입력 | 프로그램이 코드로 요청 |
| 요금 방식 | 월 정액 구독 | 쓴 만큼 내는 종량제 |
| 가격 예시 | Free 월 0달러, Pro 월 20달러, Max 월 100달러, Ultra 월 200달러 | 백만 토큰당 단가로 계산 |
| 결제 | 카드 정기 결제 | 선불 크레딧 충전 |
| 적용 약관 | 소비자 약관 | 상업용 약관 |

2026년 12월 Anthropic 요금 페이지 기준으로 Pro는 연간 결제 시 연 200달러(월 17달러 상당)이며, 가격에는 현지 세금이 별도로 붙습니다. 정리하면 채팅 앱은 사람이 대화하기 좋은 도구이고, API는 반복 작업을 자동화하거나 내 서비스에 AI를 넣을 때 쓰는 도구입니다.

### 학습 데이터 정책과 개인정보 기준 차이

Anthropic 고객지원 문서에 따르면, Claude API에는 상업용 약관이 적용되어 기본적으로 입력과 출력을 모델 학습에 쓰지 않습니다. 반면 소비자용 채팅 앱은 설정에서 학습 허용을 끄지 않으면 대화가 모델 개선에 쓰일 수 있습니다. 채팅 앱의 학습 설정을 끄는 방법은 [내 대화가 AI 학습에 쓰일까? 학습 설정 끄는 법](/blog/ai-chat-training-opt-out-settings/)에 정리해 두었습니다.

### 실제 운영 사례: 구독형 CLI와 이미지 API를 나눠 쓰는 이유

이 블로그도 두 방식을 나눠 씁니다. 글은 API 키 없이 구독형 CLI(명령줄 도구)인 `claude -p`와 `agy -p`로 씁니다. 구독 요금 안에서 처리되므로 글이 늘어도 추가 비용이 들지 않습니다. 자세한 구조는 [API 없이 AI로 블로그 운영하기](/blog/blog-automation-without-api/)에 있습니다.

본문 삽화만 Gemini API의 `gemini-2.5-flash-image` 모델로 16:9 비율로 만듭니다. 2026년 12월 Google 공식 가격표 기준으로 이미지 1장은 약 0.039달러이고, 실제로 글 1편(4장)에 약 0.16달러가 들었습니다. 참고로 Google Gemini API 공식 지원 종료 안내에 따르면 이 모델은 2027년 3월 15일에 종료될 예정입니다.

## API 키와 요금 체계: 알아두어야 할 기본 규칙

![API 키를 금고에 보관하는 사람](../../assets/posts/what-is-api-beginner-guide/what-is-api-beginner-guide-3.webp)
*API 키를 금고에 보관하는 사람 (AI 생성 이미지)*

### API 키의 역할과 안전한 보관 원칙

**API 키**는 "이 요청은 누가 보냈는가"를 증명하는 긴 문자열입니다. 신분증이면서 동시에 결제 카드 역할도 합니다. 남이 내 키를 쓰면 요금이 내 계정에서 나갑니다.

Anthropic의 API 키 보안 안내는 다음을 권합니다.

1. 키를 소스 코드, 웹 브라우저나 모바일 앱의 코드, 공개 저장소(GitHub 등)에 직접 적지 않습니다.
2. `ANTHROPIC_API_KEY` 환경 변수나 비밀 관리 도구에 보관합니다.
3. 키가 유출되면 Claude Console에서 즉시 폐기(revoke)하고 새로 발급합니다.
4. 사용량 기록을 살펴보고 지출 한도를 설정해 둡니다.

이 블로그도 Gemini API 키를 `.env` 파일에만 두고, 앱의 메인 프로세스 밖으로 보내지 않습니다.

### 토큰 단위 과금과 선불 크레딧 구조

Claude API는 **토큰**(token, AI가 글을 처리하는 작은 단위) 수로 요금을 매깁니다. 입력과 출력 단가가 따로 있고, 백만 토큰(MTok) 기준으로 표시합니다. 토큰이 무엇인지는 [LLM 원리 쉽게 이해하기](/blog/how-llm-works-next-token-prediction/)에서 설명했습니다.

2026년 12월 Anthropic의 Claude Platform 공식 가격 문서 기준으로 주요 모델의 토큰 단가는 다음과 같습니다.

| 모델 | 입력 (MTok당) | 출력 (MTok당) |
|---|---|---|
| Claude Haiku 5.5 | 0.10달러 (10만 토큰 초과 시 0.50달러) | 0.50달러 (초과 시 2.50달러) |
| Claude Sonnet 5.6 | 2달러 | 10달러 |
| Claude Opus 5.6 | 4달러 | 20달러 |
| Claude Fable 5.2 | 8달러 | 40달러 |

예를 들어 Haiku 5.5에 입력 1,000토큰, 출력 500토큰짜리 요청을 보내면 약 0.00035달러입니다. 급하지 않은 대량 작업은 일괄 처리 기능인 Message Batches API로 보내면 표준 요금보다 50% 저렴합니다. 같은 긴 문맥을 반복해 보낸다면 앞선 입력을 임시 저장해 재사용하는 프롬프트 캐싱으로 입력 비용을 줄일 수 있습니다.

결제는 선불 크레딧 방식입니다. Claude Console의 결제 화면에서 최소 5달러부터 충전하고, 자동 충전과 지출 한도도 설정할 수 있습니다.

## Claude API 첫 호출 준비 순서와 예시 코드

![첫 API 호출에 성공해 웃는 개발자](../../assets/posts/what-is-api-beginner-guide/what-is-api-beginner-guide-4.webp)
*첫 API 호출에 성공해 웃는 개발자 (AI 생성 이미지)*

### 준비 4단계: 계정·크레딧 충전·키 발급·환경 변수 설정

1. **계정 만들기**: Claude Console(`platform.claude.com`)에 가입합니다.
2. **크레딧 충전**: 결제 화면에서 5달러 이상 충전합니다. 처음에는 지출 한도도 함께 정해 둡니다.
3. **API 키 발급**: 키를 만들고 바로 복사해 안전한 곳에 둡니다.
4. **환경 변수 등록**: 터미널에서 키를 환경 변수로 넣습니다.

- macOS·Linux: `export ANTHROPIC_API_KEY="발급받은 키"`
- Windows PowerShell: `$env:ANTHROPIC_API_KEY="발급받은 키"`

### Python과 cURL로 첫 API 호출 실행하기

Python을 쓴다면 먼저 `pip install anthropic`으로 공식 SDK(소프트웨어 개발 도구)를 설치하고 아래 코드를 실행합니다.

```python
import anthropic

client = anthropic.Anthropic()

message = client.messages.create(
    model="claude-haiku-5-5",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "API를 한 문장으로 설명해 줘."}
    ],
)
print(message.content[0].text)
```

Python 없이 보내려면 터미널에서 바로 요청을 보내는 도구인 cURL을 씁니다(macOS·Linux 기준).

```bash
curl https://api.anthropic.com/v1/messages \
  -H "x-api-key: $ANTHROPIC_API_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -H "content-type: application/json" \
  -d '{
    "model": "claude-haiku-5-5",
    "max_tokens": 1024,
    "messages": [
      {"role": "user", "content": "API를 한 문장으로 설명해 줘."}
    ]
  }'
```

### 요청과 응답 코드 한 줄씩 읽어보기

| 코드 | 뜻 | 식당 비유 |
|---|---|---|
| `anthropic.Anthropic()` | 환경 변수의 키를 읽어 연결을 준비 | 신분 확인 후 자리에 앉기 |
| `model` | 어떤 모델에게 맡길지 | 어느 요리사에게 맡길지 |
| `max_tokens` | 답의 최대 길이 | 음식 양의 상한 |
| `messages` | 보낼 대화 내용 | 주문서 |
| `x-api-key` 헤더 | 누가 보냈는지 증명 | 회원 카드 |
| `message.content[0].text` | 돌아온 답의 본문 | 받은 음식 |

답이 출력되면 첫 API 호출에 성공한 것입니다. 질문을 바꾸거나 [프롬프트 기법](/blog/prompt-techniques-zero-few-shot-cot-json/)을 적용해 보며 응답이 어떻게 달라지는지 확인해 보면 좋습니다.

## 정리

- API란 프로그램끼리 정해진 약속으로 요청과 응답을 주고받는 창구이며, 식당의 직원과 메뉴판에 비유할 수 있습니다.
- 채팅 앱은 월 정액 구독, Claude API는 토큰 종량제이며, API는 기본적으로 입력과 출력을 학습에 쓰지 않습니다.
- API 키는 신분증이자 결제 수단이므로 코드에 적지 말고 환경 변수나 `.env` 파일에 두고, 지출 한도를 설정합니다.
- 첫 호출은 가입, 5달러 이상 충전, 키 발급, 환경 변수 등록 후 Python SDK나 cURL로 실행합니다.

## 참고 자료

- AWS, What is an API?: https://aws.amazon.com/what-is/api/
- MDN Web Docs, Introduction to web APIs: https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Client-side_web_APIs/Introduction
- Claude Platform Docs: https://platform.claude.com/docs
- Claude Platform Docs, API Overview: https://platform.claude.com/docs/en/api/overview
- Claude Platform Docs, Pricing: https://platform.claude.com/docs/en/api/pricing
- Claude Platform Docs, Models Overview: https://platform.claude.com/docs/en/models/overview
- Claude, Pricing: https://claude.com/pricing
- Claude Privacy Center, Is my data used for model training?: https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training
- Claude Support, API Key Best Practices: https://support.claude.com/en/articles/9767949-api-key-best-practices-keep-your-keys-safe-and-secure
- Google AI for Developers, Gemini API Pricing: https://ai.google.dev/gemini-api/docs/pricing
- Google AI for Developers, Gemini API Deprecations: https://ai.google.dev/gemini-api/docs/deprecations
