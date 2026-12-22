---
title: 'AI 데이터 분석 사용법: 코딩 몰라도 CSV 분석부터 차트까지'
description: 'AI 데이터 분석을 처음 하는 비개발자를 위한 안내입니다. CSV 파일 점검, 단계별 질문 예시, pandas·matplotlib 코드에서 볼 곳, 목적에 맞는 차트 고르기, 결과 검증 방법을 순서대로 정리합니다.'
pubDate: '2027-01-11T09:10:00+09:00'
heroImage: '../../assets/heroes/ai-data-analysis.png'
heroAlt: 'AI 데이터 분석 사용법 제목과 CSV 표, AI 말풍선, 막대 차트, 체크 표시를 그린 대표 이미지'
category: 'ai-workflow'
tags: ['AI 데이터 분석', 'CSV 분석', 'pandas', 'matplotlib', 'AI 차트']
draft: false
---

매출 내역이나 설문 결과를 CSV 파일로 받았는데 어디서부터 봐야 할지 막막할 때가 있습니다. 엑셀 함수는 헷갈리고, 파이썬은 배운 적이 없습니다. 이럴 때 AI 데이터 분석을 쓰면 우리말로 질문해서 표와 차트를 얻을 수 있습니다.

**AI 데이터 분석**은 AI에게 데이터 파일을 주고 말로 요청해 정리, 계산, 차트 작성을 맡기는 작업입니다. 코드는 AI가 쓰지만, 무엇을 물을지 정하고 결과가 맞는지 확인하는 일은 사람이 해야 합니다.

이 글에서는 CSV 파일 점검, 질문하는 법, 코드에서 볼 곳, 차트 고르기, 결과 검증을 순서대로 설명합니다. 코딩을 몰라도 따라 할 수 있도록 질문 예시를 함께 담았습니다.

## AI 데이터 분석, 코딩 없이 어떻게 작동할까

CSV는 값을 쉼표로 구분해 저장한 표 형식의 텍스트 파일입니다. AI가 이런 표를 글처럼 읽고 답하면 계산이 틀릴 수 있습니다. 그래서 데이터 분석 기능은 AI가 파이썬(Python) 코드를 쓰고, 그 코드를 실행해 계산하는 방식으로 작동합니다.

이때 자주 쓰이는 도구가 두 가지입니다.

- **pandas**: 표 데이터를 불러와 거르고, 묶고, 요약하는 파이썬 라이브러리(기능 모음)입니다.
- **matplotlib**: 계산한 값을 차트로 그리는 파이썬 라이브러리입니다.

### 웹 도구와 로컬 도구 비교

2026년 12월 기준 OpenAI와 Anthropic의 공식 문서에 나온 내용을 정리하면 다음과 같습니다.

| 도구 | 작동 방식 | 파일 용량 기준 | 어울리는 상황 |
|---|---|---|---|
| ChatGPT | 파일을 올리면 파이썬 환경에서 분석 | CSV·스프레드시트는 파일당 약 50MB | 설치 없이 바로 시작할 때 |
| Claude | 코드 실행 기능을 켜면 샌드박스(격리된 실행 공간)에서 분석 | 파일당 30MB | 차트나 수정된 표를 파일로 받을 때 |
| Claude Code | 내 컴퓨터 폴더의 파일을 읽고 스크립트를 작성·실행 | 올리지 않고 폴더에서 바로 읽음 | 같은 분석을 여러 파일에 반복할 때 |

처음이라면 웹에서 쓰는 ChatGPT나 Claude가 편합니다. Claude Code는 터미널, 코드 편집기, 데스크톱 앱에서 쓰는 코딩 도구입니다. 분석을 반복할 일이 생겼을 때 고려해도 늦지 않습니다.

ChatGPT 데이터 분석은 `.csv`, `.xls`, `.xlsx` 외에 `.json`, `.txt`, PDF도 지원합니다. 표에 적은 ChatGPT의 용량 기준은 행 구조에 따라 달라질 수 있습니다. 파일이 너무 크면 필요한 기간과 열만 남겨 줄이면 됩니다. 기능과 한도는 바뀔 수 있으니 쓰기 전에 공식 도움말을 확인하는 것이 좋습니다.

## 분석 전에 CSV 데이터부터 확인하기

표가 어지러우면 AI가 열의 뜻을 잘못 짐작할 수 있습니다. 올리기 전에 파일을 한 번 열어 보면 이런 오류를 줄일 수 있습니다.

![표의 빈 행과 개인정보를 정리하는 사람](../../assets/posts/ai-data-analysis-csv-charts-guide/ai-data-analysis-csv-charts-guide-1.webp)
*표의 빈 행과 개인정보를 정리하는 사람 (AI 생성 이미지)*

### AI가 잘 읽는 표 구조 점검하기

OpenAI 도움말은 첫 행에 명확한 열 이름을 두고, 한 행에 기록 하나만 넣으라고 권합니다. 빈 행을 넣거나 한 시트에 여러 표를 섞는 것은 피하라고 안내합니다.

| 점검할 것 | 고치기 전 | 고친 후 |
|---|---|---|
| 열 이름 | `값1`, `값2` | `주문일`, `매출액` |
| 한 행의 내용 | 한 칸에 주문 두 건 | 주문 한 건에 한 행 |
| 빈 행 | 월마다 빈 줄로 구분 | 빈 줄 삭제 |
| 합계 행 | 표 중간에 `소계` 포함 | 소계 행 삭제 |

소계 행은 특히 조심해야 합니다. 그대로 두면 합계를 낼 때 같은 금액이 두 번 더해질 수 있습니다.

### 업로드 전 개인정보 제거와 한글 인코딩 확인하기

이름, 전화번호, 이메일, 주소처럼 분석에 필요 없는 열은 올리기 전에 지웁니다. 사람을 구분해야 한다면 이름 대신 `고객001` 같은 번호로 바꿉니다. 회사 자료라면 외부 AI 도구에 올려도 되는지 사내 규정부터 확인합니다. 자세한 기준은 [AI에 입력하면 안 되는 정보 7가지](/blog/ai-input-privacy-rules/)에 정리했습니다.

한글이 깨져 보인다면 인코딩(문자를 저장하는 방식)을 의심해 볼 수 있습니다. 한글 CSV는 UTF-8이나 CP949로 저장된 경우가 많습니다. AI에게 "한글이 깨집니다. UTF-8과 CP949로 각각 읽어 보고 맞는 쪽을 쓰세요"라고 요청하면 됩니다.

## AI에게 질문하는 법과 pandas·matplotlib 코드 받기

"이 파일 분석해 줘"라고만 하면 AI가 목적을 짐작해서 답합니다. 질문에 목적, 열 이름, 조건, 원하는 결과 형식을 넣으면 답이 구체적으로 나옵니다. 질문을 구성하는 기본 방법은 [좋은 프롬프트의 4요소](/blog/prompt-four-elements/)에서 확인할 수 있습니다.

![AI 로봇에게 세 단계로 나눠 질문하는 사람](../../assets/posts/ai-data-analysis-csv-charts-guide/ai-data-analysis-csv-charts-guide-2.webp)
*AI 로봇에게 세 단계로 나눠 질문하는 사람 (AI 생성 이미지)*

### 탐색·집계·시각화 3단계 질문 예시

한 번에 모두 시키지 않고 세 단계로 나누면 어디서 틀렸는지 찾기 쉽습니다. 아래는 가상의 매출 파일을 기준으로 만든 예시입니다.

**1단계: 탐색**

```text
첨부한 CSV의 행 수, 열 이름, 열마다 빈 값의 개수를 알려 주세요.
중복된 행과 이상해 보이는 값도 찾아 주세요.
아직 데이터를 고치거나 분석하지 마세요.
```

**2단계: 집계**

```text
2026년 주문만 골라 '지역'별 '매출액' 합계와 주문 건수를 구해 주세요.
매출액이 빈 행은 제외하고, 몇 행을 제외했는지 알려 주세요.
파이썬 코드를 실행해서 계산하고, 사용한 코드도 보여 주세요.
```

**3단계: 시각화**

```text
위 결과를 막대그래프로 그려 주세요.
매출액이 큰 지역부터 정렬하고, 세로축은 0에서 시작하세요.
제목은 '2026년 지역별 매출', 세로축 단위는 '원'으로 적어 주세요.
```

### 코드에서 비개발자가 볼 핵심 요소와 한글 깨짐 해결

코드를 모두 이해할 필요는 없습니다. 아래 코드는 지역별 매출액 합계와 차트만 단순화해 보여 주는 예시입니다. 2단계에서 요청한 주문 건수와 제외한 행 수를 구하는 부분은 넣지 않았습니다. `#` 뒤의 설명이 붙은 줄만 봐도 분석 조건을 확인할 수 있습니다.

```python
import pandas as pd
import matplotlib.pyplot as plt

plt.rcParams['font.family'] = 'Malgun Gothic'  # 한글 글꼴
plt.rcParams['axes.unicode_minus'] = False     # 마이너스 기호

df = pd.read_csv('sales.csv', encoding='cp949',
                 parse_dates=['주문일'])        # 파일, 인코딩, 날짜
df = df[df['주문일'].dt.year == 2026]           # 기간 조건
df = df.dropna(subset=['매출액'])               # 빈 값 제외
result = df.groupby('지역')['매출액'].sum()     # 지역별 합계
result = result.sort_values(ascending=False)    # 큰 순서로 정렬

ax = result.plot(kind='bar')                    # 막대그래프
ax.set_title('2026년 지역별 매출')
ax.set_ylabel('매출액(원)')
plt.tight_layout()
plt.savefig('chart.png')
```

`sum()`은 합계, `mean()`은 평균입니다. 평균을 물었는데 코드에 `sum()`이 있다면 다시 요청해야 합니다.

차트의 한글이 네모로 나오는 것은 글꼴 문제입니다. matplotlib의 기본 글꼴에는 한글이 들어 있지 않습니다. 코드가 실행되는 환경에 설치된 한글 글꼴을 `font.family`에 지정하면 해결됩니다. 예시의 `Malgun Gothic`은 윈도우의 맑은 고딕이므로, 다른 환경에서는 그곳에 있는 글꼴 이름으로 바꿉니다.

글꼴을 바꾼 뒤 음수 기호가 깨지면 `axes.unicode_minus`를 `False`로 설정합니다. AI에게 "한글과 마이너스 기호가 깨지지 않게 글꼴을 설정해 주세요"라고 말해도 됩니다.

## 데이터 목적에 맞는 AI 차트 고르기

차트는 모양보다 전하려는 내용을 먼저 정하고 고릅니다. 영국 경제지 파이낸셜 타임스(Financial Times)의 차트 안내서 Visual Vocabulary도 시간 변화, 순위, 분포처럼 데이터에서 보여 줄 관계를 9가지로 나눕니다.

![여러 차트 중 알맞은 것을 고르는 사람](../../assets/posts/ai-data-analysis-csv-charts-guide/ai-data-analysis-csv-charts-guide-3.webp)
*여러 차트 중 알맞은 것을 고르는 사람 (AI 생성 이미지)*

### 변화·비교·분포·관계·비율별 차트 선택표

일반적인 업무와 과제에는 다음 다섯 가지로 시작하면 충분합니다.

| 보여 줄 내용 | 질문 예시 | 어울리는 차트 | matplotlib 이름 |
|---|---|---|---|
| 변화 | 매출이 달마다 어떻게 바뀌었나 | 꺾은선 그래프 | `plot` |
| 비교 | 어느 지역의 매출이 큰가 | 막대그래프 | `bar` |
| 분포 | 주문 금액이 어디에 몰려 있나 | 히스토그램, 상자 그림 | `hist`, `boxplot` |
| 관계 | 광고비와 매출이 함께 움직이나 | 산점도 | `scatter` |
| 비율 | 전체에서 각 항목의 몫은 얼마인가 | 원형 차트 | `pie` |

원형 차트는 항목이 많으면 조각의 크기를 비교하기 어렵습니다. 그럴 때는 비율을 막대그래프로 그리는 편이 읽기 쉽습니다.

### 차트를 요청할 때 함께 적어야 할 4가지 기준

1. **축**: 가로축과 세로축에 놓을 열을 적습니다. 막대그래프의 세로축은 0에서 시작하게 합니다.
2. **단위**: 원, 만 원, 명, % 중 무엇인지 적습니다.
3. **제목**: 기간과 대상이 드러나게 씁니다.
4. **정렬 순서**: 날짜는 시간순으로, 항목 비교는 큰 값부터 놓는 식으로 정합니다.

## AI 분석 결과와 차트, 그대로 쓰기 전에 검증하기

코드를 실행해 얻은 숫자도 틀릴 수 있습니다. 조건을 잘못 걸면 계산은 맞아도 답은 틀립니다. 결과를 설명하는 문장에 데이터에 없는 이유가 섞이기도 합니다. 이런 오답이 생기는 원리는 [AI 환각이란?](/blog/ai-hallucination/)에서 다룹니다.

![차트와 원본 표를 돋보기로 대조하는 사람](../../assets/posts/ai-data-analysis-csv-charts-guide/ai-data-analysis-csv-charts-guide-4.webp)
*차트와 원본 표를 돋보기로 대조하는 사람 (AI 생성 이미지)*

### 생성된 파이썬 코드와 원본 수치 대조하기

OpenAI도 분석 결과를 그대로 믿지 말고 생성된 코드와 가정을 확인하라고 안내합니다. 다음 순서로 대조해 볼 수 있습니다.

1. 원본 파일의 행 수와 AI가 읽은 행 수가 같은지 봅니다.
2. 기간과 지역 등 필터 조건이 요청과 같은지 봅니다.
3. 빈 값을 제외했는지, 0으로 채웠는지 확인합니다. 어느 쪽인지에 따라 평균이 달라집니다.
4. 지역 하나를 골라 엑셀에서 직접 합계를 내고 AI의 결과와 비교합니다.

코드를 읽기 어렵다면 이렇게 물어보면 됩니다.

```text
이 코드가 제외한 행, 빈 값을 처리한 방법, 스스로 가정한 내용을
코딩을 모르는 사람도 알 수 있게 목록으로 설명해 주세요.
```

이 설명도 AI가 쓴 것이므로, 4번의 직접 계산은 빼놓지 않는 것이 좋습니다.

### 해석 오류를 걸러내는 5가지 검증 체크리스트

- [ ] **표본 수**: 항목마다 데이터가 충분한지 확인합니다. 응답자 3명의 평균과 300명의 평균은 무게가 다릅니다.
- [ ] **이상치**: 유난히 크거나 작은 값 하나가 평균을 끌어당기지 않았는지 확인합니다. 중앙값도 함께 요청해 봅니다.
- [ ] **상관과 인과**: 함께 움직인다는 사실만으로 원인이라고 쓰지 않았는지 확인합니다. 광고비와 매출이 같이 늘었어도 계절의 영향일 수 있습니다.
- [ ] **비교 기준**: 기간과 단위가 같은 값끼리 비교했는지 확인합니다. 한 달 치와 보름 치를 나란히 놓으면 안 됩니다.
- [ ] **근거**: 설명 문장마다 뒷받침하는 숫자가 데이터에 있는지 확인합니다. 없으면 지우거나 추측이라고 밝힙니다.

## 정리

- AI 데이터 분석은 AI가 파이썬 코드를 실행해 CSV를 계산하는 방식이며, 처음에는 ChatGPT나 Claude 웹에서 시작하면 편합니다.
- 파일을 올리기 전에 열 이름, 빈 행, 소계 행, 인코딩을 점검하고 개인정보를 지웁니다.
- 질문은 탐색, 집계, 시각화로 나누고, 차트는 전하려는 내용에 맞춰 고릅니다.
- 결과를 쓰기 전에 행 수와 조건을 확인하고, 숫자 하나는 직접 계산해 원본과 대조합니다.

## 참고 자료

- OpenAI Help Center, [Data analysis with ChatGPT](https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt)
- OpenAI Help Center, [File Uploads FAQ](https://help.openai.com/en/articles/8555545-file-uploads-faq)
- Anthropic Support, [Create and edit files with Claude](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude)
- Anthropic, [Claude Code Overview](https://code.claude.com/docs/en/overview)
- pandas, [Getting Started Tutorials](https://pandas.pydata.org/docs/getting_started/intro_tutorials/)
- pandas, [pandas.read_csv](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html)
- Matplotlib, [Plot types](https://matplotlib.org/stable/plot_types/index.html)
- Matplotlib, [Text properties and layout](https://matplotlib.org/stable/users/explain/text/text_props.html)
- Matplotlib, [Unicode minus](https://matplotlib.org/stable/gallery/text_labels_and_annotations/unicode_minus.html)
- Financial Times, [Visual Vocabulary (chart-doctor)](https://github.com/Financial-Times/chart-doctor)
