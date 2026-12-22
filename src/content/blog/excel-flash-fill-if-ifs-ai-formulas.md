---
title: '엑셀 빠른 채우기 사용법: Ctrl+E·IF 함수·AI 수식 검증'
description: '엑셀 빠른 채우기(Ctrl+E)로 데이터를 나누고 합치는 법, IF 함수와 IFS 함수로 조건을 분류하는 법, AI에게 엑셀 수식을 정확히 묻고 검증하는 법을 카페 매출 예시로 정리합니다.'
pubDate: '2027-01-06T09:10:00+09:00'
heroImage: '../../assets/heroes/excel-flash-fill.png'
heroAlt: '엑셀 표의 B열이 자동으로 채워지는 그림과 Ctrl+E 키, 엑셀 빠른 채우기 제목이 담긴 이미지'
category: 'ai-workflow'
tags: ['엑셀 빠른 채우기', 'Ctrl+E', 'IF 함수', 'IFS 함수', '엑셀 수식 AI']
draft: false
---

매출 표를 정리하다 보면 한 칸에 섞여 있는 글자를 나누거나, 금액에 따라 등급을 붙여야 할 때가 많습니다. 한 줄씩 손으로 고치면 시간이 오래 걸리고 실수도 생깁니다. 엑셀 빠른 채우기와 조건 함수를 익혀 두면 이런 작업에 드는 시간과 실수를 줄일 수 있습니다. AI에게 수식을 물어보면 빠르지만, 받은 수식이 내 표에서 제대로 돌아가지 않을 때도 있습니다.

이럴 때 먼저 써 볼 기능이 **엑셀 빠른 채우기**입니다. 엑셀 빠른 채우기(Flash Fill)는 옆 열에 입력한 예시를 보고 규칙을 알아내서 나머지 칸을 자동으로 채워 주는 기능입니다. 단축키는 Ctrl+E입니다.

이 글에서는 카페 매출 데이터를 예로 들어 세 가지를 설명합니다. 빠른 채우기로 글자를 나누고 합치는 법, IF 함수와 IFS 함수로 조건별 분류를 만드는 법, AI에게 엑셀 수식을 정확히 묻고 받은 수식을 검증하는 법입니다.

## 엑셀 빠른 채우기(Ctrl+E)로 카페 매출 데이터 나누고 합치기

Microsoft 공식 문서에 따르면 빠른 채우기는 Excel 2013 이상에서 쓸 수 있습니다. 글자 나누기, 합치기, 서식 바꾸기에 쓰입니다. 실행 방법은 세 가지입니다.

![빠른 채우기로 표를 자동 완성하는 사람](../../assets/posts/excel-flash-fill-if-ifs-ai-formulas/excel-flash-fill-if-ifs-ai-formulas-1.webp)
*빠른 채우기로 표를 자동 완성하는 사람 (AI 생성 이미지)*

- Windows: Ctrl+E
- Mac: Control+E
- 리본 메뉴: `데이터` 탭에서 `빠른 채우기`

### 메뉴·옵션 분리와 주문 코드 결합 단계별 예시

아래와 같은 카페 매출 표가 있다고 가정합니다. A열 주문 내역에 메뉴, 온도, 크기가 하이픈으로 붙어 있습니다.

| A열 주문 내역 | B열 지점 | C열 메뉴 | D열 온도 | E열 주문 코드 |
|---|---|---|---|---|
| 아메리카노-ICE-L | 강남 | 아메리카노 | ICE | 강남_아메리카노 |
| 카페라테-HOT-R | 홍대 | (자동) | (자동) | (자동) |
| 바닐라라테-ICE-R | 강남 | (자동) | (자동) | (자동) |

메뉴 이름만 따로 빼는 순서는 다음과 같습니다.

1. C2 셀에 첫 행의 메뉴 이름인 `아메리카노`를 직접 입력합니다.
2. C3 셀로 이동해 Ctrl+E를 누릅니다.
3. 나머지 행에 `카페라테`, `바닐라라테`가 채워졌는지 확인합니다.

온도도 같은 방법으로 D2에 `ICE`를 입력하고 D3에서 Ctrl+E를 누르면 됩니다. 합치기도 가능합니다. E2에 `강남_아메리카노`처럼 지점과 메뉴를 이은 예시를 하나 입력하고 Ctrl+E를 누르면 나머지 행도 같은 형태로 채워집니다.

### 빠른 채우기가 안 될 때 점검할 설정과 정적 값의 한계

미리 보기가 자동으로 뜨지 않으면 설정을 확인합니다. `파일 > 옵션 > 고급 > 편집 옵션`에서 `자동 빠른 채우기`에 체크가 되어 있어야 합니다.

설정이 켜져 있는데도 결과가 이상하다면 다음을 점검합니다.

- 데이터 형태가 행마다 들쭉날쭉한지 확인합니다.
- 옆에 숨겨진 열이나 행이 있는지 확인합니다.
- 예시를 2~3개 더 입력해서 규칙을 분명히 알려 줍니다.

빠른 채우기는 수식이 아니라 값을 채워 넣습니다. 그래서 A열 원본을 고쳐도 C열 결과는 저절로 바뀌지 않습니다. 원본이 자주 바뀌는 표라면 다시 Ctrl+E를 누르거나 수식을 쓰는 편이 낫습니다.

## IF 함수 기본부터 중첩 IF·IFS 함수까지 한눈에 익히기

빠른 채우기가 글자를 다루는 기능이라면, **IF 함수**는 조건에 따라 다른 값을 보여 주는 함수입니다. 일매출이 목표를 넘었는지 판정하거나 등급을 매길 때 씁니다.

![조건에 따라 매출을 등급별로 나누는 사람](../../assets/posts/excel-flash-fill-if-ifs-ai-formulas/excel-flash-fill-if-ifs-ai-formulas-2.webp)
*조건에 따라 매출을 등급별로 나누는 사람 (AI 생성 이미지)*

### IF 함수 기본 문법으로 일매출 목표 달성 판정하기

Microsoft 문서에 나온 IF 함수의 구조는 `=IF(조건, 참일 때 값, [거짓일 때 값])`입니다. B열에 일매출이 있고, 50만 원 이상이면 "달성"을 표시한다면 다음과 같이 씁니다.

`=IF(B2>=500000,"달성","미달")`

세 번째 값은 생략할 수 있습니다. 생략한 상태에서 조건이 거짓이면 셀에 FALSE가 표시됩니다.

### 조건이 3개 이상일 때: 중첩 IF와 IFS 함수 비교

일매출을 80만 원 이상은 A, 50만 원 이상은 B, 나머지는 C로 나누려면 IF 안에 IF를 넣는 중첩 IF를 씁니다.

`=IF(B2>=800000,"A",IF(B2>=500000,"B","C"))`

중첩 IF는 왼쪽부터 차례로 조건을 검사하고, 처음으로 참이 되는 조건에서 멈춥니다. 그래서 조건 순서가 중요합니다. 50만 원 조건을 앞에 두면 90만 원 매출도 B로 분류됩니다.

현재 엑셀(.xlsx 형식)은 함수를 64단계까지 겹쳐 쓸 수 있습니다. 하지만 Microsoft는 중첩이 많아지면 읽기, 오류 찾기, 고치기가 어려워진다고 안내합니다. 대안으로 IFS 함수나 VLOOKUP·XLOOKUP을 이용한 조회 표를 권합니다.

같은 분류를 **IFS 함수**로 쓰면 괄호가 줄어듭니다.

`=IFS(B2>=800000,"A",B2>=500000,"B",TRUE,"C")`

| 구분 | 중첩 IF | IFS 함수 |
|---|---|---|
| 쓰는 방식 | IF 안에 IF를 넣음 | 조건과 결과를 차례로 나열 |
| 읽기 | 괄호가 많아 헷갈리기 쉬움 | 비교적 읽기 쉬움 |
| 지원 버전 | 모든 버전 | Excel 2019 이상, Microsoft 365, 웹용 Excel |
| 나머지 처리 | 마지막 거짓 값으로 지정 | TRUE와 기본값을 마지막에 넣음 |

### IFS 함수의 기본값(TRUE) 처리와 엑셀 버전 호환성 주의점

IFS 함수는 조건과 결과 쌍을 최대 127개까지 넣을 수 있습니다. 맞는 조건이 하나도 없으면 #N/A 오류가 납니다. 그래서 위 예시처럼 마지막 조건 자리에 TRUE를 넣고 "그 외"에 해당하는 값을 적어 둡니다.

버전도 확인해야 합니다. IFS 함수는 Excel 2016 이하에서는 쓸 수 없습니다. 파일을 받는 사람이 예전 버전을 쓴다면 중첩 IF가 더 안전합니다.

## AI(Claude·ChatGPT)에게 엑셀 수식을 정확히 물어보는 법

엑셀 수식을 AI에게 물을 때 "등급 나누는 수식 알려 줘"처럼 짧게 물으면 AI는 표 구조를 추측해서 답합니다. 추측이 틀리면 수식도 맞지 않습니다.

![AI에게 표 구조를 자세히 설명하는 사람](../../assets/posts/excel-flash-fill-if-ifs-ai-formulas/excel-flash-fill-if-ifs-ai-formulas-3.webp)
*AI에게 표 구조를 자세히 설명하는 사람 (AI 생성 이미지)*

Anthropic의 Claude 프롬프트 가이드는 AI를 맥락을 모르는 신입 사원처럼 대하라고 권합니다. 목표, 맥락, 원하는 출력 형식을 분명하게 말하고, 지시와 데이터를 XML 태그 같은 구분 기호로 나누라고 안내합니다. OpenAI의 프롬프트 가이드도 AI가 의도를 짐작하지 않도록 구체적인 지시와 예시를 주고, 지시와 데이터를 구분 기호로 나누라고 설명합니다. 질문의 기본 틀은 [좋은 프롬프트의 4요소](/blog/prompt-four-elements/) 글에서 더 자세히 볼 수 있습니다.

### 정확한 수식을 받기 위해 질문에 꼭 넣어야 할 5가지 정보

1. **열 구조**: 어느 열에 어떤 데이터가 있는지 적습니다.
2. **샘플 행**: 실제와 같은 형태의 예시 2~3줄을 붙입니다.
3. **엑셀 버전**: Excel 2016인지 Microsoft 365인지 밝힙니다. IFS 함수처럼 버전에 따라 못 쓰는 함수가 있습니다.
4. **예외 조건**: 빈 셀, 기준값과 딱 같은 값을 어떻게 처리할지 적습니다.
5. **원하는 결과**: 어느 셀에 어떤 값이 나와야 하는지 적습니다.

### 카페 매출 데이터 프롬프트 예시: 모호한 질문 vs 정확한 질문

모호한 질문은 이렇습니다.

> 매출 등급 나누는 엑셀 수식 알려 줘.

정확한 질문은 이렇습니다.

```
엑셀 수식을 하나 만들어 줘.

<표 구조>
A열: 날짜, B열: 일매출(숫자, 원 단위), C열: 등급(수식을 넣을 열)
</표 구조>

<샘플 데이터>
2027-01-02, 850000
2027-01-03, 500000
2027-01-04, (빈 셀)
</샘플 데이터>

<조건>
- 80만 원 이상은 A, 50만 원 이상은 B, 나머지는 C
- 정확히 50만 원은 B
- B열이 빈 셀이면 C열도 비워 둠
- 엑셀 버전은 Excel 2016 (IFS 함수 사용 불가)
</조건>

C2 셀에 넣을 수식 하나와, 각 부분이 하는 일을 짧게 설명해 줘.
```

예시를 함께 주는 방법은 [프롬프트 기법 정리](/blog/prompt-techniques-zero-few-shot-cot-json/) 글의 Few-shot 설명도 참고할 수 있습니다.

### 실제 매출·고객 데이터를 AI에 넣기 전 주의할 보안 원칙

수식을 받는 데는 실제 데이터가 필요하지 않습니다. 형태만 같으면 됩니다.

- 고객 이름, 전화번호, 카드 정보는 넣지 않습니다.
- 금액과 날짜는 비슷한 형태의 가짜 값으로 바꿉니다.
- 회사 매출 자료라면 사내 AI 사용 규칙을 먼저 확인합니다.

자세한 기준은 [AI에 입력하면 안 되는 정보 7가지](/blog/ai-input-privacy-rules/) 글에 정리되어 있습니다.

## AI가 만든 엑셀 수식, 그대로 쓰지 않고 검증하는 3단계

AI는 그럴듯하지만 틀린 답을 내놓을 수 있습니다. 이를 **환각**이라고 합니다. 내 엑셀 버전에서 쓸 수 없는 함수를 알려 주기도 합니다. 받은 수식은 아래 순서로 확인합니다. 환각에 대한 설명은 [AI 환각이란?](/blog/ai-hallucination/) 글에서 확인할 수 있습니다.

![AI가 준 수식을 단계별로 검증하는 사람](../../assets/posts/excel-flash-fill-if-ifs-ai-formulas/excel-flash-fill-if-ifs-ai-formulas-4.webp)
*AI가 준 수식을 단계별로 검증하는 사람 (AI 생성 이미지)*

### 자주 나타나는 수식 오류(#NAME?, #N/A, 괄호·구분자) 확인하기

| 오류 | 주요 원인 | 확인할 점 |
|---|---|---|
| #NAME? | 함수 이름 오타, 글자에 큰따옴표 누락, 범위에 콜론 누락, 내 버전에 없는 함수 | Excel 2016에서 IFS를 썼는지 확인 |
| #N/A | IFS 함수에서 맞는 조건이 없음 | 마지막에 TRUE와 기본값이 있는지 확인 |
| 수식이 입력되지 않음 | 괄호 짝이 맞지 않음, 지역 설정에 따라 쉼표 대신 세미콜론을 써야 함 | 괄호 개수와 구분 기호 확인 |

### 수식 계산(Evaluate Formula)과 F9 키로 단계별 점검하기

Windows용 Excel에서는 `수식` 탭의 `수식 분석` 그룹에서 `수식 계산`을 누르면 대화 상자가 열립니다. Mac용 Excel에서는 버전에 따라 이 기능이 없을 수 있으므로, 이때는 아래의 F9 부분 계산을 활용합니다. 밑줄이 그어진 부분부터 `계산` 버튼을 누를 때마다 중간 결과가 한 단계씩 보입니다. 다른 셀을 참조하는 부분은 `한 단계씩 코드 실행`으로 그 셀의 수식 안까지 들어가 볼 수 있습니다.

더 빠른 방법도 있습니다. 수식 입력줄에서 `B2>=800000` 같은 일부분을 드래그하고 F9 키를 누르면 그 부분의 계산 결과가 바로 보입니다. 확인한 뒤에는 Esc 키를 눌러 원래 수식으로 돌아갑니다.

그 밖에 `오류 검사`, `참조되는 셀 추적`, `수식 표시`(``Ctrl+` ``) 기능으로 수식이 엉뚱한 셀을 가리키지 않는지 확인할 수 있습니다.

### 경계값·빈 셀·예외 데이터로 숨은 논리 오류 걸러내기

오류 표시가 없어도 결과가 틀릴 수 있습니다. 테스트용 값을 몇 개 넣어 확인합니다.

- 기준값과 딱 같은 값: 800000, 500000
- 기준보다 1 작은 값: 799999, 499999
- 빈 셀
- 숫자 대신 글자가 들어간 셀

각 값에서 원하는 등급이 나오는지 표로 확인하면 조건 순서나 부등호 실수를 찾을 수 있습니다.

## 정리

- 글자를 나누거나 합칠 때는 엑셀 빠른 채우기(Ctrl+E)를 쓰고, 원본이 바뀌면 다시 실행합니다.
- 조건이 2개면 IF 함수, 3개 이상이면 Excel 2019 이상에서 IFS 함수를 쓰고 마지막에 TRUE 기본값을 넣습니다.
- AI에게는 열 구조, 샘플 행, 엑셀 버전, 예외 조건, 원하는 결과를 구분해서 알려 주고 실제 개인정보는 넣지 않습니다.
- 받은 수식은 오류 코드, 수식 계산·F9, 경계값 테스트로 확인한 뒤 씁니다.

## 참고 자료

- [Using Flash Fill in Excel — Microsoft Support](https://support.microsoft.com/en-us/office/using-flash-fill-in-excel-3f9bcf1e-db93-4890-94a0-1578341f73f7)
- [IF function — Microsoft Support](https://support.microsoft.com/en-us/office/if-function-69aed7c9-4e8a-4755-a9bc-aa8bbff73be2)
- [IF function – nested formulas and avoiding pitfalls — Microsoft Support](https://support.microsoft.com/en-us/office/if-function-nested-formulas-and-avoiding-pitfalls-0b22ff44-f149-44ba-aeb5-4ef99da241c8)
- [IFS function — Microsoft Support](https://support.microsoft.com/en-us/office/ifs-function-36329a26-37b2-467c-972b-4a39bd951d45)
- [Excel specifications and limits — Microsoft Support](https://support.microsoft.com/en-us/office/excel-specifications-and-limits-1672b34d-7043-467e-8e27-269d656771c3)
- [How to correct a #NAME? error — Microsoft Support](https://support.microsoft.com/en-us/office/how-to-correct-a-name-error-b6d54e31-a743-4d7d-9b61-40002a7b4286)
- [Evaluate a nested formula one step at a time — Microsoft Support](https://support.microsoft.com/en-us/office/evaluate-a-nested-formula-one-step-at-a-time-59a201ae-d1dc-4b15-8586-a70aa409b8a7)
- [How to avoid broken formulas — Microsoft Support](https://support.microsoft.com/en-us/office/how-to-avoid-broken-formulas-8309381d-33e8-42f6-b889-84ef6df1d586)
- [Prompting best practices — Anthropic Claude Docs](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Prompt engineering — OpenAI API Documentation](https://platform.openai.com/docs/guides/prompt-engineering)
