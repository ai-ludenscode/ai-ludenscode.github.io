---
title: 'AI 문서 요약 방법: PDF·보고서 요약과 검증 체크리스트'
description: 'AI 문서 요약을 정확하게 하는 방법을 정리했습니다. ChatGPT·Claude·Gemini Notebook(구 NotebookLM)의 PDF 업로드 제한, 긴 보고서를 나눠 요약하는 4단계, 요약 결과를 원문과 대조하는 5가지 체크리스트를 알려 드립니다.'
pubDate: '2027-01-02T09:00:00+09:00'
heroImage: '../../assets/heroes/ai-document-summary.png'
heroAlt: '긴 PDF 문서가 체크 표시된 요약 카드로 바뀌는 그림과 ''AI 문서 요약 방법'' 제목이 담긴 이미지'
category: 'ai-workflow'
tags: ['AI 문서 요약', 'PDF 요약', '보고서 요약', 'ChatGPT 요약', 'Claude 요약', 'Gemini Notebook']
draft: false
---

수십 쪽짜리 보고서나 PDF를 받으면 ChatGPT나 Claude에 올려 AI 문서 요약부터 맡기는 분이 많습니다. 몇 초 만에 깔끔한 요약이 나오니 편리합니다. 그런데 그 요약에서 중요한 숫자가 빠졌거나 원문에 없던 결론이 들어가 있다면 어떨까요?

**AI 문서 요약**은 AI가 긴 문서를 읽고 핵심 내용을 짧게 줄여 주는 작업입니다. 빠르고 편하지만, 여러 연구에서 AI 요약이 문서 중간 내용을 놓치거나 조건을 지우고 결론을 넓게 일반화하는 경향이 확인되었습니다.

이 글에서는 AI 문서 요약에 쓰는 도구별 파일 제한, 긴 PDF와 보고서를 정확하게 요약하는 4단계 방법을 설명합니다. 요약 결과를 믿기 전에 확인할 5가지 체크리스트도 함께 정리합니다.

## AI 문서 요약, 도구마다 읽는 방식과 제한이 다르다

![문서 분량에 맞는 도구 상자를 고르는 사람](../../assets/posts/ai-document-summary-guide/ai-document-summary-guide-1.webp)
*문서 분량에 맞는 도구 상자를 고르는 사람 (AI 생성 이미지)*

### ChatGPT·Claude·Gemini Notebook(구 NotebookLM) 파일 업로드 기준 비교

같은 PDF라도 어떤 도구에 올리느냐에 따라 읽히는 범위가 다릅니다. 아래 표는 각 회사의 공식 도움말을 정리한 것입니다. Google의 NotebookLM은 서비스 이름이 Gemini Notebook으로 바뀌었습니다. 기준은 바뀔 수 있으니 중요한 작업 전에는 공식 페이지를 다시 확인하세요.

| 구분 | ChatGPT | Claude.ai | Gemini Notebook(구 NotebookLM) |
|---|---|---|---|
| 파일당 크기 | 최대 512MB | 최대 500MB (프로젝트 기능은 30MB) | 최대 200MB |
| 분량 기준 | 텍스트·문서 파일당 최대 200만 토큰 | PDF 최대 1,000페이지 | 소스당 최대 50만 단어 (페이지 수 제한 없음) |
| 눈여겨볼 점 | 스프레드시트는 토큰 기준에서 제외(단, 크기 약 50MB 제한) | 100페이지 이하 PDF만 차트·표·이미지까지 분석 | 답변에 인용 번호를 붙여 원문 구절로 이동 가능 |

**토큰**(token)은 AI가 글을 처리하는 단위로, 글을 잘게 나눈 조각이라고 생각하면 됩니다. Gemini Notebook은 크기와 단어 수 중 먼저 닿는 기준이 적용됩니다.

도구를 고를 때는 다음을 기준으로 삼을 수 있습니다.

- **표와 그래프가 중요한 문서**: Claude에서는 100페이지 이하로 나눠 올립니다.
- **출처를 하나하나 확인해야 하는 문서**: 인용 번호로 원문을 바로 찾아가는 Gemini Notebook이 편합니다.
- **분량이 아주 많은 문서**: 어떤 도구든 장 단위로 나눠 요약하는 편이 안전합니다.

### 스캔 PDF와 표·그래프 처리 시 주의할 점

- **비밀번호가 걸린 PDF**: Anthropic 개발자 문서에 따르면 Claude는 암호화되거나 비밀번호가 걸린 PDF를 처리하지 못합니다. Gemini Notebook도 복사 방지·암호화된 PDF는 불러올 수 없습니다.
- **101페이지 이상 PDF**: Claude.ai는 이 경우 텍스트만 처리합니다. 그래프나 이미지 속 숫자는 요약에서 빠질 수 있습니다.
- **스캔 PDF**: 종이를 스캔한 PDF는 글자가 그림으로 저장된 경우가 있습니다. 올리기 전에 마우스로 글자를 드래그해 선택되는지 확인해 보세요. 선택되지 않으면 도구가 내용을 제대로 읽지 못할 수 있습니다.

## 긴 PDF와 보고서를 정확하게 요약하는 4단계 방법

![긴 보고서를 나눠 단계별로 요약하는 사람](../../assets/posts/ai-document-summary-guide/ai-document-summary-guide-2.webp)
*긴 보고서를 나눠 단계별로 요약하는 사람 (AI 생성 이미지)*

### 1단계: 올리기 전 보안과 개인정보 점검하기

회사 내부 보고서나 계약서에는 기밀과 개인정보가 들어 있는 경우가 많습니다. 올리기 전에 회사의 AI 사용 규정을 확인하고, 이름·연락처·거래처 정보는 지우거나 가립니다. 어떤 정보를 빼야 하는지는 [AI에 입력하면 안 되는 정보 7가지](/blog/ai-input-privacy-rules/)를 참고하세요. 대화 내용이 학습에 쓰이지 않게 하려면 [학습 설정 끄는 법](/blog/ai-chat-training-opt-out-settings/)도 함께 확인하면 좋습니다.

### 2단계: 문서가 길면 장·절 단위로 나눠 요약하기

OpenAI 프롬프트 엔지니어링 가이드는 모델이 한 번에 처리할 수 있는 길이를 넘는 긴 문서를 다룰 때 구간별로 먼저 요약한 뒤, 부분 요약을 다시 합쳐 전체 요약을 만드는 방식을 권합니다. 문서가 길수록 한 번에 요약하면 중간 세부 내용이 빠지기 쉬우므로 나눠 요약하는 편이 안전합니다.

1. 목차를 보고 문서를 장이나 절 단위로 나눕니다.
2. 각 구간을 따로 요약하게 합니다.
3. 구간 요약을 모아 "전체 요약을 만들어 줘"라고 요청합니다.

### 3단계: 목적·독자·형식을 정하고 원문 인용 요구하기

"요약해 줘"보다 누가 어디에 쓸지를 알려 주면 결과가 달라집니다. 자세한 방법은 [좋은 프롬프트의 4요소](/blog/prompt-four-elements/)에서 다뤘습니다.

Anthropic 공식 프롬프트 가이드는 긴 문서를 프롬프트 앞쪽에, 질문과 지시를 뒤쪽에 두면 복잡한 다중 문서 작업에서 응답 품질이 최대 30%까지 좋아질 수 있다고 안내합니다. 문서와 지시를 XML 태그(`<document>`처럼 꺾쇠괄호로 구역을 나누는 표시)로 구분하고, 답하기 전에 관련 원문 인용구를 먼저 뽑게 하면 정확도가 높아진다고도 설명합니다.

```
<document>
(보고서 본문 또는 첨부 파일)
</document>

위 보고서를 팀장 보고용으로 요약해 주세요.
1. 먼저 핵심 결론과 관련된 원문 문장을 페이지 번호와 함께 그대로 인용해 주세요.
2. 그 인용을 바탕으로 핵심 내용을 5줄 이내 목록으로 정리해 주세요.
3. 원문에 없는 내용은 추가하지 마세요.
```

### 4단계: 표·수치·핵심 결론만 따로 추출하기

요약문 안에 숫자가 섞여 있으면 틀린 곳을 찾기 어렵습니다. "본문에 나온 수치를 항목, 값, 단위, 페이지 번호로 표를 만들어 줘"처럼 따로 요청합니다. 이렇게 하면 다음 단계에서 원문과 대조하기 쉬워집니다.

## AI 요약이 틀리거나 빠뜨리는 3가지 이유

![문서 중간을 놓친 요약을 보여 주는 장면](../../assets/posts/ai-document-summary-guide/ai-document-summary-guide-3.webp)
*문서 중간을 놓친 요약을 보여 주는 장면 (AI 생성 이미지)*

### 문서 중간 내용을 놓치는 현상(Lost in the Middle)

스탠퍼드대와 UC버클리 연구진(Nelson F. Liu 외)이 2024년 2월 학술지 TACL에 발표한 논문 "Lost in the Middle"에 따르면, 언어 모델은 긴 입력의 처음과 끝 정보는 잘 활용합니다. 반면 중간에 있는 정보를 참조할 때는 성능이 크게 떨어지는 U자형 곡선을 보였습니다. 긴 보고서의 가운데 장이 요약에서 빠지기 쉬운 이유입니다.

### 조건과 한계를 지우는 과잉 일반화

Uwe Peters와 Benjamin Chin-Yee가 2025년 4월 학술지 Royal Society Open Science에 발표한 연구는 10개 주요 언어 모델이 만든 과학 논문 요약 4,900건을 분석했습니다. 그 결과 AI 요약은 인간 전문가 요약보다 조건·범위·한계를 생략하고 결론을 넓게 일반화할 가능성이 약 5배 높았습니다. 정확성을 강조하는 지시를 주어도 주요 모델은 26%~73% 사례에서 과잉 일반화를 보였습니다.

### 사실 오류와 인용 왜곡

영국 BBC가 2025년 2월 발표한 연구는 ChatGPT, Microsoft Copilot, Google Gemini, Perplexity의 뉴스 요약·답변을 평가했습니다. 전체 답변의 51%에 중대한 문제가 있었습니다. BBC 기사를 인용한 답변의 19%는 수치·날짜 등 사실 오류를 포함했습니다. BBC 기사에서 가져왔다고 표시한 인용문의 13%는 원문이 바뀌었거나 원문에 없는 내용이었습니다. AI가 그럴듯한 오답을 만드는 원리는 [AI 환각이란?](/blog/ai-hallucination/)에서 더 자세히 볼 수 있습니다.

## 요약 결과를 믿기 전에 확인할 5가지 체크리스트

![요약문을 원문과 대조해 확인하는 사람](../../assets/posts/ai-document-summary-guide/ai-document-summary-guide-4.webp)
*요약문을 원문과 대조해 확인하는 사람 (AI 생성 이미지)*

### 1. 수치·날짜·단위를 원문과 대조하기

금액, 비율, 날짜, 단위(%, 억 원, 명)를 원문과 하나씩 맞춰 봅니다. 4단계에서 만든 수치 표를 쓰면 빠르게 확인할 수 있습니다.

### 2. 조건·예외·부정어가 빠지지 않았는지 확인하기

"일부 지역에서만", "단, ~인 경우 제외", "효과가 없었다" 같은 표현이 요약에서 사라지면 뜻이 정반대가 될 수 있습니다. 결론 문장 근처의 조건을 원문에서 다시 읽어 봅니다.

### 3. 페이지 번호나 원문 인용구로 출처 역추적하기

요약의 핵심 문장마다 근거가 되는 페이지와 원문 문장을 요청합니다. 인용구를 원문에서 검색해 실제로 있는지 확인합니다. Gemini Notebook을 쓴다면 인용 번호를 눌러 해당 구절을 바로 볼 수 있습니다.

### 4. 문서 중간 부분과 표·각주 따로 점검하기

중간 장, 표, 각주, 부록은 요약에서 빠지기 쉽습니다. "3장 내용만 다시 요약해 줘", "각주와 부록에 있는 단서 조항을 정리해 줘"처럼 따로 물어보고 전체 요약과 비교합니다.

### 5. 법률·의료·계약·투자 문서는 원문 확인과 전문가 검토 거치기

이 글은 AI 도구 활용에 대한 일반적인 안내이며 법률·의료·투자 분야의 전문가 자문이 아닙니다. 계약서, 진단서, 약관, 투자 설명서는 요약만 보고 판단하지 말고 원문을 직접 읽은 뒤 변호사, 의사, 세무사 같은 전문가에게 확인하세요. AI를 이런 분야에 쓸 때의 기준은 [AI에게 건강·법률 상담 받아도 될까?](/blog/ai-health-legal-advice-limits/)에 정리했습니다.

## 정리

- AI 문서 요약 도구마다 파일 크기, 페이지 수, 표·그래프 처리 기준이 다르므로 문서에 맞는 도구를 고릅니다.
- 긴 PDF와 보고서는 장 단위로 나눠 요약하고, 원문 인용과 페이지 번호를 함께 요청합니다.
- AI 요약은 중간 내용 누락, 조건을 지우는 과잉 일반화, 수치·인용 오류가 생길 수 있습니다.
- 업무나 중요한 결정에 쓰기 전에 수치, 조건, 출처, 중간 부분을 원문과 대조합니다.

## 참고 자료

- OpenAI Help Center, [File Uploads FAQ](https://help.openai.com/en/articles/8555545-file-uploads-faq)
- Claude Help Center, [Upload files to Claude](https://support.claude.com/en/articles/8241126-upload-files-to-claude)
- Claude Docs, [PDF support](https://platform.claude.com/docs/en/build-with-claude/pdf-support)
- Google Gemini Notebook(구 NotebookLM) 도움말, [Add or discover new sources](https://support.google.com/notebooklm/answer/16215270)
- Google Gemini Notebook(구 NotebookLM) 도움말, [Learn about NotebookLM](https://support.google.com/notebooklm/answer/16164461)
- Claude Docs, [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- OpenAI Platform Docs, [Prompt engineering](https://platform.openai.com/docs/guides/prompt-engineering)
- Nelson F. Liu 외, [Lost in the Middle: How Language Models Use Long Contexts](https://aclanthology.org/2024.tacl-1.9/), TACL, 2024년 2월
- Uwe Peters, Benjamin Chin-Yee, [Generalization bias in large language model summarization of scientific research](https://royalsocietypublishing.org/doi/10.1098/rsos.241776), Royal Society Open Science, 2025년 4월
- BBC, [BBC Research into AI Assistants](https://www.bbc.co.uk/aboutthebbc/documents/bbc-research-into-ai-assistants.pdf), 2025년 2월
