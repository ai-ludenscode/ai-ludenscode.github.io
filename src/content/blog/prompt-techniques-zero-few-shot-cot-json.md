---
title: '프롬프트 기법 정리: Zero-shot·Few-shot·CoT·JSON'
description: '프롬프트 기법 Zero-shot, Few-shot, CoT(생각의 사슬)의 차이를 같은 예시로 비교합니다. 상황별 선택 기준과 AI에게 깨지지 않는 JSON 형식으로 답을 받는 방법까지 정리합니다.'
pubDate: '2027-01-02T09:10:00+09:00'
heroImage: '../../assets/heroes/prompt-techniques.png'
heroAlt: '프롬프트 기법 정리 제목 옆에 Zero·Few·CoT 버튼이 말풍선에서 체크 표시된 JSON 카드로 이어지는 그림'
category: 'ai-workflow'
tags: ['프롬프트 기법', 'Zero-shot', 'Few-shot', 'CoT', '생각의 사슬', 'JSON 출력']
draft: false
---

AI에게 같은 일을 시켜도 답의 형식이 매번 달라질 때가 있습니다. 간단한 계산 문제에서 틀린 답이 나오기도 합니다. 대상, 목적, 분량, 형식을 갖춰서 물어도 이런 일은 생깁니다. 이때 답의 정확도와 일관성을 높여 주는 방법이 **프롬프트 기법**입니다.

프롬프트 기법은 AI에게 지시를 전달하는 방식을 바꾸는 방법입니다. 대표적인 기법은 예시 없이 지시만 하는 Zero-shot, 예시를 함께 보여 주는 Few-shot, 풀이 단계를 거치게 하는 CoT(생각의 사슬)입니다.

이 글에서는 세 가지 프롬프트 기법을 같은 과제로 비교하고, 상황별로 무엇을 고르면 좋은지 정리합니다. 과제나 업무에 바로 쓸 수 있도록 AI에게 JSON 형식으로 답을 받는 방법도 함께 설명합니다.

## 대표 프롬프트 기법 3가지 한눈에 비교하기

### Zero-shot·Few-shot·CoT 핵심 차이 표

여기서 shot은 "예시"를 뜻합니다. Zero-shot은 예시가 0개, Few-shot은 예시가 몇 개라는 뜻입니다.

| 기법 | 방식 | 잘 맞는 작업 | 약점 |
|---|---|---|---|
| Zero-shot | 예시 없이 지시만 한다 | 요약, 번역, 간단한 분류 | 형식과 기준이 흔들릴 수 있다 |
| Few-shot | 입력과 출력 예시를 몇 개 보여 준다 | 정해진 형식의 분류, 정보 추출 | 예시가 치우치면 답도 치우친다 |
| CoT | 중간 풀이 단계를 거쳐 답하게 한다 | 계산, 논리 문제, 여러 조건 판단 | 답이 길어지고, 추론 모델에는 필요 없을 수 있다 |

### 프롬프트 기초 4요소와 프롬프트 기법의 관계

[좋은 프롬프트의 4요소](/blog/prompt-four-elements/)인 대상, 목적, 분량, 형식은 "무엇을 요청할지"를 정합니다. 프롬프트 기법은 그 요청을 "어떻게 전달할지"를 정합니다. 4요소로 요청 내용을 채우고, 결과가 흔들리면 기법을 더하는 순서로 쓰면 됩니다.

## Zero-shot과 Few-shot: 예시 유무가 만드는 답변 차이

![예시 카드를 보며 후기를 분류하는 사람](../../assets/posts/prompt-techniques-zero-few-shot-cot-json/prompt-techniques-zero-few-shot-cot-json-1.webp)
*예시 카드를 보며 후기를 분류하는 사람 (AI 생성 이미지)*

### Zero-shot: 예시 없이 지시만으로 답 얻기

Zero-shot은 지시문만 주고 바로 답을 받는 방식입니다. 우리가 평소 AI에게 질문하는 방식이 대부분 여기에 해당합니다. 단순한 요약이나 번역처럼 지시문만으로 의도가 분명한 작업은 Zero-shot으로도 충분한 경우가 많습니다.

### Few-shot: 3~5개 예시로 형식과 기준 고정하기

Few-shot은 지시문과 함께 "이런 입력에는 이렇게 답한다"는 예시를 보여 주는 방식입니다. OpenAI의 Tom B. Brown 등 연구진은 2020년 5월 발표한 논문에서, 1,750억 매개변수 규모의 GPT-3가 추가 학습 없이 프롬프트 속 과제 설명과 소수의 예시만으로 다양한 과제를 수행할 수 있음을 보였습니다.

예시 개수에 대한 공식 안내는 다음과 같습니다.

- **Anthropic**: 실제 사례와 관련 있고 예외 상황까지 담은 예시 3~5개를 권장합니다. 예시는 `<examples>`, `<example>` 같은 태그로 구분하라고 안내합니다.
- **Google Gemini**: 형식이 일관된 예시를 명확한 지시문과 함께 주고, 작업에 맞는 적정 개수를 실험해 찾으라고 안내합니다. 예시가 너무 많으면 AI가 예시에 지나치게 맞추는 문제가 생길 수 있다고 설명합니다.

### 같은 과제로 비교하는 Zero-shot vs Few-shot 예시

강의 후기를 분류하는 과제로 비교해 보겠습니다. 먼저 Zero-shot입니다.

```
다음 강의 후기를 긍정, 부정, 중립 중 하나로 분류해 주세요.
후기: 설명은 좋았는데 과제가 너무 많았어요.
```

이 후기는 장점과 단점이 섞여 있습니다. 기준을 주지 않았으므로 AI는 "중립"이라고 하거나, 다른 표현을 쓰거나, 이유를 길게 덧붙일 수 있습니다. 후기가 수십 개라면 답의 모양이 들쭉날쭉해지기 쉽습니다.

같은 과제를 Few-shot으로 바꾸면 다음과 같습니다.

```
강의 후기를 긍정, 부정, 중립 중 하나로 분류하세요. 분류 단어 하나만 답하세요.

후기: 예시가 많아서 이해가 잘 됐어요. → 긍정
후기: 진도가 너무 빨라 따라가기 힘들었어요. → 부정
후기: 내용은 알찼지만 시간이 부족했어요. → 중립

후기: 설명은 좋았는데 과제가 너무 많았어요. →
```

세 번째 예시가 장단점이 섞인 예외 상황입니다. 이런 예시가 있으면 AI는 섞인 후기를 어떻게 처리할지 기준을 알 수 있습니다. 답의 모양도 단어 하나로 맞춰집니다.

## CoT(생각의 사슬): 단계별 추론으로 계산·논리 오답 줄이기

![풀이 단계를 하나씩 밟아 답에 다가가는 사람](../../assets/posts/prompt-techniques-zero-few-shot-cot-json/prompt-techniques-zero-few-shot-cot-json-2.webp)
*풀이 단계를 하나씩 밟아 답에 다가가는 사람 (AI 생성 이미지)*

### CoT 프롬프트의 원리와 연구로 확인된 효과

**CoT**(Chain-of-Thought, 생각의 사슬)는 AI가 바로 답을 내지 않고 중간 풀이 과정을 먼저 쓰게 하는 기법입니다. 사람이 수학 문제를 풀 때 식을 적어 가며 푸는 것과 비슷합니다.

- Google Research의 Jason Wei 등 연구진은 2022년 발표한 논문(NeurIPS 2022)에서, 풀이 단계를 적은 예시 8개를 PaLM 540B 모델에 주었습니다. 초등 수학 문장제 벤치마크인 GSM8K 정확도가 17.9%에서 56.9%로 올랐습니다.
- 같은 논문은 이 효과가 작은 모델에서는 뚜렷하지 않고, 대략 1,000억 매개변수 이상의 큰 모델에서 나타난다고 보고했습니다.
- 도쿄대와 Google Research의 Takeshi Kojima 등 연구진은 2022년 5월, 예시 없이 질문 뒤에 "Let's think step by step(단계별로 생각해 봅시다)"만 붙이는 실험을 했습니다. 여러 단계 산수 문장제 벤치마크인 MultiArith에서 InstructGPT의 정확도는 17.7%에서 78.7%로, GSM8K 정확도는 10.4%에서 40.7%로 올랐습니다.

### Zero-shot CoT와 Few-shot CoT 작성 예시

Zero-shot CoT는 질문 끝에 한 문장만 더하면 됩니다.

```
3,000원짜리 공책 4권을 10% 할인받아 사고 20,000원을 냈습니다.
거스름돈은 얼마인가요? 단계별로 생각한 뒤 답하세요.
```

Few-shot CoT는 풀이 과정이 담긴 예시를 먼저 보여 줍니다. Anthropic 공식 가이드처럼 풀이와 최종 답을 태그로 나누면 답만 골라 보기도 쉽습니다.

```
문제: 2,000원짜리 펜 5개를 20% 할인받아 사고 10,000원을 냈다. 거스름돈은?
<thinking>정가 합계 2,000×5=10,000원. 20% 할인 후 8,000원. 10,000-8,000=2,000원.</thinking>
<answer>2,000원</answer>

문제: 3,000원짜리 공책 4권을 10% 할인받아 사고 20,000원을 냈다. 거스름돈은?
```

이 문제의 바른 풀이는 12,000원에서 10% 할인한 10,800원을 20,000원에서 빼는 것이므로 답은 9,200원입니다. 풀이가 드러나 있으면 어느 단계에서 틀렸는지 확인하기도 쉽습니다.

### 추론 모델에서 CoT를 쓸 때 주의할 점

최근에는 답하기 전에 스스로 생각 과정을 거치는 **추론 모델**이 많아졌습니다. OpenAI 공식 추론 모델 가이드는 이런 모델에 "단계별로 생각해 달라"는 지시를 피하라고 권합니다. 대신 Zero-shot으로 목표, 출력 형식, 제약 조건을 간결하게 주라고 안내합니다.

Anthropic도 확장 사고(Extended Thinking) 같은 내장 추론 기능을 쓸 때는 따로 CoT 지시를 넣을 필요가 없다고 설명합니다. 쓰는 모델이 추론 모드인지 먼저 확인하는 것이 좋습니다.

## AI에게 JSON 형식으로 답을 받는 방법

![메모를 정돈된 칸으로 바꿔 받는 사람](../../assets/posts/prompt-techniques-zero-few-shot-cot-json/prompt-techniques-zero-few-shot-cot-json-3.webp)
*메모를 정돈된 칸으로 바꿔 받는 사람 (AI 생성 이미지)*

### JSON이란 무엇이며 일반인·학생에게 왜 유용할까

**JSON**(JavaScript Object Notation)은 인터넷 기술 표준을 정하는 국제 단체인 IETF의 RFC 8259 표준으로 정해진 가벼운 데이터 형식입니다. 이름과 값을 짝지은 객체, 순서가 있는 목록인 배열, 그리고 문자열, 숫자, 참·거짓(true/false), 빈 값(null)으로 데이터를 정리합니다.

```json
{"과목": "통계학", "학점": 3, "필수": true, "비고": null}
```

JSON으로 답을 받으면 항목이 늘 같은 자리에 들어갑니다. 그래서 스프레드시트로 옮기거나, 여러 결과를 모아 비교하거나, 자동화 도구에 넘기기 쉽습니다.

### 채팅창에서 깨지지 않는 JSON을 받는 4단계 프롬프트 공식

1. **키와 자료형을 정한다**: 어떤 항목을 어떤 값(문자열, 숫자, 배열)으로 받을지 적습니다.
2. **빈 값 규칙을 정한다**: 원문에 없는 정보는 지어내지 말고 null로 쓰라고 적습니다.
3. **예시를 하나 보여 준다**: Few-shot을 더하면 형식이 더 안정됩니다.
4. **출력 범위를 제한한다**: 설명 문장이나 코드 블록 없이 JSON만 출력하라고 적습니다.

받은 뒤에는 괄호와 따옴표가 짝이 맞는지, 원문에 없는 값이 들어가지 않았는지 확인합니다.

### 실전 예시: 강의 공지·메모를 JSON으로 정리하기

아래는 4단계 공식을 모두 적용한 프롬프트입니다.

```
아래 공지에서 정보를 뽑아 설명이나 코드 블록 없이 JSON으로만 답하세요.
형식: {"과목": 문자열, "마감일": "YYYY-MM-DD" 문자열, "제출물": 문자열 배열, "제출처": 문자열}
원문에 없는 항목은 null로 쓰세요.

예시: "운영체제 중간 과제는 2026년 4월 10일까지 보고서를 LMS에 제출하세요."
→ {"과목": "운영체제", "마감일": "2026-04-10", "제출물": ["보고서"], "제출처": "LMS"}

공지: 데이터분석 기말 과제는 6월 14일까지 보고서와 코드 파일을 함께 내 주세요.
```

이 공지에는 연도와 제출처가 없습니다. 빈 값 규칙이 있으면 AI가 제출처를 지어내지 않고 null로 비워 둘 가능성이 높아집니다. 연도가 필요하면 프롬프트에 직접 적어 주는 편이 안전합니다.

### API 환경의 구조화 출력(Structured Outputs) 알아두기

채팅창에서는 위 방법을 써도 형식이 가끔 어긋날 수 있습니다. API(프로그램에서 AI를 불러 쓰는 연결 방식) 환경에서는 형식을 강제하는 기능을 쓸 수 있습니다.

- **OpenAI 구조화 출력**: JSON Schema(JSON 항목과 형식을 정해 둔 설계도)와 `strict: true` 설정으로 지정한 키, 자료형, 필수 항목을 지키는 응답을 보장합니다. JSON 문법만 맞추는 기존 JSON 모드보다 엄격합니다.
- **Google Gemini 구조화 출력**: `response_mime_type`을 `application/json`으로 지정하고 `response_schema`를 설정해 JSON 형식을 제어합니다.

## 상황별 프롬프트 기법 선택 기준과 실수 줄이는 체크리스트

![체크리스트를 보며 알맞은 도구를 고르는 사람](../../assets/posts/prompt-techniques-zero-few-shot-cot-json/prompt-techniques-zero-few-shot-cot-json-4.webp)
*체크리스트를 보며 알맞은 도구를 고르는 사람 (AI 생성 이미지)*

### 작업 유형별 기법 조합 가이드

| 작업 유형 | 추천 기법 |
|---|---|
| 단순 요약, 번역 | Zero-shot |
| 정해진 기준의 분류 | Few-shot |
| 계산, 여러 조건 판단 | CoT (일반 모델), Zero-shot 간결 지시 (추론 모델) |
| 데이터 추출, 표 정리 | Few-shot과 JSON 형식 지정 |

처음에는 Zero-shot으로 시작합니다. 형식이 흔들리면 Few-shot을, 계산이 틀리면 CoT를 더하는 식으로 단계를 올리면 됩니다.

### 자주 하는 실수 4가지와 해결 방법

1. **예시가 한쪽으로 치우침**: 긍정 예시만 넣으면 답도 그쪽으로 기울 수 있습니다. 여러 경우와 예외 상황을 고르게 넣습니다.
2. **예시를 너무 많이 넣음**: Anthropic 공식 가이드 기준인 3~5개 안팎이면 충분합니다.
3. **JSON 앞뒤에 설명이 붙음**: "JSON만 출력하고 다른 문장은 쓰지 마세요"를 넣고 예시를 보여 줍니다.
4. **추론 모델에 단계 지시를 과하게 넣음**: 목표와 형식만 간결하게 적습니다.

AI 답에는 그럴듯한 오류가 섞일 수 있습니다. 결과를 확인하는 방법은 [AI 환각을 걸러내는 방법](/blog/ai-hallucination/)에서 더 볼 수 있습니다.

## 정리

- Zero-shot은 단순 작업에, Few-shot은 형식과 기준을 고정해야 할 때 씁니다.
- CoT는 계산과 논리 문제의 오답을 줄이지만, 추론 모델에는 간결한 지시가 더 맞습니다.
- JSON으로 받을 때는 키와 자료형, null 규칙, 예시, "JSON만 출력" 지시를 함께 적습니다.
- 형식을 반드시 지켜야 하는 자동화에는 API의 구조화 출력 기능을 씁니다.

## 참고 자료

- Brown 외, [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165), 2020
- Wei 외, [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](https://arxiv.org/abs/2201.11903), 2022
- Kojima 외, [Large Language Models are Zero-Shot Reasoners](https://arxiv.org/abs/2205.11916), 2022
- OpenAI, [Prompt engineering](https://platform.openai.com/docs/guides/prompt-engineering)
- OpenAI, [Reasoning models](https://platform.openai.com/docs/guides/reasoning)
- OpenAI, [Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs)
- Anthropic, [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- Anthropic, [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking)
- Google, [Gemini API Prompt design strategies](https://ai.google.dev/gemini-api/docs/prompting-strategies)
- Google, [Gemini API Structured output](https://ai.google.dev/gemini-api/docs/structured-output)
- IETF, [RFC 8259: The JavaScript Object Notation (JSON) Data Interchange Format](https://www.rfc-editor.org/rfc/rfc8259.html)
