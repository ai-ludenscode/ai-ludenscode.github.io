---
title: 'CSV 한글 깨짐 이유와 해결법: 엑셀에서 공공데이터 여는 법'
description: '공공데이터 파일을 엑셀에서 열 때 생기는 CSV 한글 깨짐 이유를 CP949, UTF-8, BOM의 차이로 설명하고, 엑셀·메모장·파이썬 pandas·AI로 해결하는 방법을 단계별로 정리합니다.'
pubDate: '2027-01-05T09:10:00+09:00'
heroImage: '../../assets/heroes/csv-korean-broken.png'
heroAlt: '깨진 글자가 보이는 CSV 문서가 화살표를 거쳐 한글이 제대로 보이는 문서로 바뀌는 그림과 CSV 한글 깨짐 해결법 제목'
category: 'it-tech'
tags: ['CSV 한글 깨짐', 'CSV 인코딩', 'CP949', 'UTF-8', '공공데이터', '엑셀']
draft: false
---

공공데이터포털에서 CSV 파일을 내려받아 엑셀에서 더블 클릭했는데 한글이 알아볼 수 없는 글자로 바뀌어 있을 때가 있습니다. 같은 파일을 파이썬으로 읽으면 이번에는 오류가 나기도 합니다. 파일이 망가진 것처럼 보이지만, 대부분은 파일을 읽는 방식이 맞지 않아서 생기는 **CSV 한글 깨짐** 문제입니다.

이 문제의 원인은 **인코딩**(encoding)입니다. 인코딩은 글자를 컴퓨터가 저장하는 숫자(바이트)로 바꾸는 규칙입니다. 저장할 때 쓴 규칙과 읽을 때 쓴 규칙이 다르면 한글이 깨집니다.

이 글에서는 CSV 한글 깨짐이 왜 생기는지 CP949, UTF-8, BOM의 차이로 설명합니다. 그리고 Windows 엑셀, 메모장, 파이썬 pandas, AI 도구를 써서 깨짐 없이 파일을 열고 저장하는 방법을 단계별로 정리합니다.

## CSV 한글 깨짐은 왜 생길까? CP949, UTF-8, BOM의 차이

![깨진 표 앞에서 맞는 열쇠를 고민하는 사람](../../assets/posts/fix-csv-korean-encoding-excel/fix-csv-korean-encoding-excel-1.webp)
*깨진 표 앞에서 맞는 열쇠를 고민하는 사람 (AI 생성 이미지)*

### CSV 파일에는 인코딩 이름표가 없다

CSV는 쉼표로 값을 나눈 단순한 텍스트 파일입니다. IETF가 2005년 10월 발표한 CSV 형식 명세 RFC 4180은 CSV의 일반적인 문자셋을 US-ASCII로 적고 있습니다. 그리고 파일 안에 "이 파일은 어떤 인코딩으로 저장했다"고 적는 별도의 규격이 없습니다.

그래서 프로그램은 파일을 열 때 인코딩을 짐작해야 합니다. 짐작이 틀리면 한글이 깨집니다.

### CP949와 UTF-8, 그리고 BOM의 역할

한글 파일에서 주로 만나는 인코딩은 두 가지입니다.

| 구분 | CP949 | UTF-8 |
|---|---|---|
| 다른 이름 | 코드 페이지 949, MS949, 확장 완성형 | 코드 페이지 65001 |
| 표현 범위 | 한국어 중심, 현대 한글 11,172자 | 전 세계 대부분의 문자 |
| 주로 쓰는 곳 | 예전부터 쓰던 한국어 Windows 프로그램 | 웹, 최신 프로그램, 파이썬 |

Microsoft의 Windows 코드 페이지 목록에서 949는 한국어 통합형 한글 코드를, 65001은 유니코드 UTF-8을 뜻합니다. 예전 한국어 표준(KS X 1001 기반 EUC-KR)은 자주 쓰는 한글 2,350자만 표현할 수 있었습니다. Microsoft의 CP949는 이를 넓혀 현대 한글 11,172자를 모두 표현합니다.

**BOM**(Byte Order Mark, 바이트 순서 표시)은 UTF-8 파일 맨 앞에 붙는 3바이트 표시(`EF BB BF`)입니다. 유니코드 표준 FAQ는 UTF-8의 BOM이 "이 파일은 UTF-8"이라고 알려 주는 선택적 서명 역할을 한다고 설명합니다. 유니코드 표준은 BOM을 허용하지만 필수나 권장 사항으로 두지는 않습니다. 그래서 BOM이 있는 UTF-8 파일과 없는 UTF-8 파일이 모두 있습니다.

### 엑셀과 파이썬에서 깨지는 방향이 반대인 이유

Microsoft 지원 문서에 따르면 엑셀은 BOM이 있는 UTF-8 CSV는 바로 열어도 제대로 읽습니다. 하지만 BOM이 없는 UTF-8 CSV는 더블 클릭하면 시스템 기본 인코딩으로 읽기 때문에 글자가 깨집니다. 한국어 Windows의 기본 인코딩은 보통 CP949입니다.

반대로 파이썬 pandas의 `read_csv()`는 기본값이 `utf-8`입니다. 그래서 CP949로 저장된 파일을 그냥 읽으면 오류가 납니다.

| 파일 인코딩 | 엑셀에서 더블 클릭 | pandas 기본 설정으로 읽기 |
|---|---|---|
| CP949 | 정상 | 오류 |
| UTF-8 (BOM 없음) | 깨짐 | 정상 |
| UTF-8 (BOM 있음) | 정상 | 읽힘 (`utf-8-sig` 지정 권장) |

같은 파일이 엑셀에서는 잘 열리고 파이썬에서는 안 열리는 이유가 여기에 있습니다.

## Windows 엑셀 '데이터 가져오기'로 깨짐 없이 여는 법

![미리 보기로 표를 바로잡는 사람](../../assets/posts/fix-csv-korean-encoding-excel/fix-csv-korean-encoding-excel-2.webp)
*미리 보기로 표를 바로잡는 사람 (AI 생성 이미지)*

### [데이터] 탭 '텍스트/CSV에서'로 인코딩 지정해 불러오기

더블 클릭 대신 엑셀의 가져오기 기능을 쓰면 인코딩을 직접 고를 수 있습니다. Microsoft 지원 문서가 안내하는 순서는 다음과 같습니다.

1. 엑셀에서 빈 통합 문서를 엽니다.
2. [데이터] 탭에서 [데이터 가져오기] > [파일에서] > [텍스트/CSV에서]를 누릅니다.
3. CSV 파일을 고르고 [가져오기]를 누릅니다.
4. 미리 보기 창의 [파일 원본]에서 `65001: 유니코드(UTF-8)`를 고릅니다.
5. 미리 보기에서 한글이 제대로 보이면 [로드]를 누릅니다.

UTF-8로 골랐는데도 깨진다면 [파일 원본]을 `949: 한국어`로 바꿔 봅니다. 미리 보기에서 바로 결과를 확인할 수 있어서 둘 중 맞는 쪽을 쉽게 찾을 수 있습니다.

### 작업한 표를 엑셀에서 UTF-8 CSV로 다시 저장하기

Microsoft 지원 문서에 따르면 [파일] > [다른 이름으로 저장]에서 파일 형식을 `CSV UTF-8(쉼표로 분리)(*.csv)`로 고르면 UTF-8 CSV로 저장할 수 있습니다.

저장 전에 알아 둘 점이 있습니다.

- CSV로 저장하면 지금 보고 있는 시트 하나만 저장됩니다.
- 글꼴, 색 같은 서식과 수식은 남지 않습니다.
- 서식과 수식을 지키려면 `.xlsx` 파일도 따로 저장해 둡니다.
- 한글이 깨진 화면 그대로 저장하지 않습니다. 먼저 위 방법으로 제대로 연 뒤 저장합니다.

## Windows 메모장으로 인코딩을 바꿔 저장하는 법

엑셀에서 더블 클릭만으로 열리게 하고 싶다면 파일 자체를 BOM이 있는 UTF-8로 바꾸면 됩니다. Windows 기본 메모장으로도 할 수 있습니다.

### 메모장 상태 표시줄에서 현재 인코딩 확인하기

Microsoft는 2018년 12월 10일 발표한 Windows 10 Insider Preview Build 18298부터 메모장 하단 상태 표시줄에 현재 문서의 인코딩을 보여 주도록 바꾸었습니다. 이 기능은 이후 Windows 10 버전 1903에 정식으로 들어갔습니다.

1. CSV 파일을 복사해 원본을 따로 보관합니다.
2. 복사본에서 마우스 오른쪽 버튼을 누르고 [연결 프로그램] > [메모장]을 고릅니다.
3. 창 오른쪽 아래 상태 표시줄에서 인코딩 이름을 확인합니다.

상태 표시줄이 안 보이면 [보기] 메뉴에서 [상태 표시줄]을 켭니다.

### BOM이 있는 UTF-8로 다시 저장하기

1. 메모장에서 한글이 제대로 보이는지 먼저 확인합니다.
2. [파일] > [다른 이름으로 저장]을 누릅니다.
3. 아래쪽 [인코딩] 목록에서 BOM이 있는 UTF-8(영문 표시는 `UTF-8 with BOM`)을 고릅니다.
4. 파일 이름 끝이 `.csv`인지 확인하고 저장합니다.

같은 발표에서 Microsoft는 메모장의 새 파일 기본 인코딩을 BOM 없는 UTF-8로 바꾸었다고 밝혔습니다. 그래서 목록에서 그냥 `UTF-8`을 고르면 BOM이 붙지 않습니다. 이 경우 엑셀에서 더블 클릭하면 다시 깨질 수 있으니 BOM이 있는 쪽을 골라야 합니다. 메뉴 이름은 Windows 버전에 따라 조금 다를 수 있습니다.

## 파이썬 pandas encoding 옵션으로 읽고 저장하기

![코드로 파일을 읽어 표를 정리하는 개발자](../../assets/posts/fix-csv-korean-encoding-excel/fix-csv-korean-encoding-excel-3.webp)
*코드로 파일을 읽어 표를 정리하는 개발자 (AI 생성 이미지)*

### 공공데이터 CSV 읽을 때 cp949·euc-kr·utf-8-sig 선택 기준

pandas 공식 문서에 따르면 `read_csv()`의 `encoding` 기본값은 `utf-8`입니다. CP949로 저장된 파일을 그냥 읽으면 `UnicodeDecodeError: 'utf-8' codec can't decode byte ...` 같은 오류가 납니다. 이때는 `encoding`에 파이썬 코덱 이름을 넣습니다.

```python
import pandas as pd

# CP949(한국어 Windows 방식)로 저장된 파일
df = pd.read_csv("data.csv", encoding="cp949")

# BOM이 있는 UTF-8 파일
df = pd.read_csv("data.csv", encoding="utf-8-sig")
```

고르는 기준은 다음과 같습니다.

- 기본값으로 오류가 나면 `cp949`를 먼저 시도합니다.
- `euc-kr`보다 `cp949`가 안전합니다. EUC-KR은 원래 한글 2,350자만 표현하므로 일부 글자에서 오류가 날 수 있습니다.
- 첫 번째 열 이름 앞에 이상한 문자가 붙으면 `utf-8-sig`를 씁니다. 파이썬 공식 문서에 따르면 이 코덱은 파일 앞의 BOM을 자동으로 건너뜁니다.

pandas 1.3.0부터는 `encoding_errors` 옵션도 쓸 수 있습니다. `"replace"`나 `"ignore"`를 주면 읽을 수 없는 글자를 바꾸거나 버리고 계속 읽습니다. 다만 그 글자는 사라지므로 인코딩을 맞추는 방법이 먼저입니다.

### 엑셀에서도 안 깨지게 to_csv로 저장하는 방법

`to_csv()`도 기본 인코딩이 `utf-8`이며 BOM을 붙이지 않습니다. 그래서 그대로 저장한 파일을 엑셀에서 더블 클릭하면 한글이 깨질 수 있습니다. `utf-8-sig`를 지정하면 파일 맨 앞에 BOM이 들어갑니다.

```python
df.to_csv("result.csv", index=False, encoding="utf-8-sig")
```

`index=False`는 pandas가 붙이는 번호 열을 빼는 옵션입니다.

## AI에게 CSV 인코딩 확인과 변환 코드 맡기기

![민감한 정보를 가리고 AI에 묻는 사람](../../assets/posts/fix-csv-korean-encoding-excel/fix-csv-korean-encoding-excel-4.webp)
*민감한 정보를 가리고 AI에 묻는 사람 (AI 생성 이미지)*

### 오류 메시지나 인코딩 확인을 AI에게 요청하는 프롬프트 예시

인코딩이 헷갈리면 ChatGPT, Claude, Gemini 같은 AI에게 오류 해석과 코드 작성을 맡길 수 있습니다. 상황을 구체적으로 적을수록 답이 정확해집니다. 프롬프트를 쓰는 기본 요령은 [좋은 프롬프트의 4요소](/blog/prompt-four-elements/)에 정리해 두었습니다.

오류 메시지를 해석하게 할 때의 예시입니다.

> 공공데이터포털에서 받은 CSV를 pandas `read_csv()`로 읽었더니 아래 오류가 났습니다. 원인을 초보자도 알 수 있게 설명하고, 고친 코드를 알려 주세요. (오류 메시지 붙여 넣기)

변환 코드를 받을 때의 예시입니다.

> 폴더 안의 CSV 파일을 모두 읽어서, 먼저 utf-8-sig로 읽기를 시도하고 오류가 나면 cp949로 읽은 뒤, 원본을 덮어쓰지 않고 별도 폴더에 utf-8-sig로 다시 저장하는 파이썬 코드를 써 주세요. 각 파일을 어떤 인코딩으로 읽었는지 화면에 출력해 주세요.

AI가 알려 준 원인이나 코드가 틀릴 수도 있습니다. 결과 파일을 직접 열어 한글이 제대로 보이는지 꼭 확인합니다. AI 답을 검증하는 방법은 [AI 환각이란?](/blog/ai-hallucination/) 글을 참고합니다.

### CSV 파일을 AI에 올리기 전 확인할 개인정보·보안 주의사항

인코딩 문제를 풀 때 파일 전체를 올릴 필요는 없습니다. 오류 메시지와 열 이름 정도면 대부분 충분합니다.

- 이름, 전화번호, 주소 같은 개인정보가 담긴 파일은 올리지 않습니다.
- 회사 내부 자료는 회사의 AI 사용 규칙을 먼저 확인합니다.
- 내용을 보여 줘야 한다면 몇 줄만 골라 민감한 값을 지우고 붙여 넣습니다.

어떤 정보를 입력하면 안 되는지는 [AI에 입력하면 안 되는 정보 7가지](/blog/ai-input-privacy-rules/)에 자세히 정리했습니다.

## 정리

- CSV 파일에는 인코딩 정보가 없어서, 저장 방식(CP949 또는 UTF-8)과 읽는 방식이 다르면 한글이 깨집니다.
- 엑셀에서는 [데이터] > [텍스트/CSV에서]로 열고 [파일 원본]을 `65001` 또는 `949`로 고릅니다.
- 더블 클릭으로 열리게 하려면 메모장에서 BOM이 있는 UTF-8로 다시 저장합니다.
- 파이썬에서는 `encoding="cp949"`로 읽고, 엑셀용으로는 `encoding="utf-8-sig"`로 저장합니다.

## 참고 자료

- Microsoft Support, [Opening CSV UTF-8 files correctly in Excel](https://support.microsoft.com/en-us/office/opening-csv-utf-8-files-correctly-in-excel-8a935af5-3416-4edd-ba7e-3dfd2bc4a032)
- Microsoft Support, [Save a workbook to text format (.txt or .csv)](https://support.microsoft.com/en-us/office/save-a-workbook-to-text-format-txt-or-csv-3e9a9d6c-70da-4255-aa28-fcacf1f081e6)
- Microsoft Learn, [Code Page Identifiers](https://learn.microsoft.com/en-us/windows/win32/intl/code-page-identifiers)
- Windows Insider Blog, [Announcing Windows 10 Insider Preview Build 18298](https://blogs.windows.com/windows-insider/2018/12/10/announcing-windows-10-insider-preview-build-18298/) (2018년 12월 10일)
- Unicode Consortium, [FAQ: UTF-8, UTF-16, UTF-32 & BOM](https://www.unicode.org/faq/utf_bom.html)
- IETF, [RFC 4180: Common Format and MIME Type for Comma-Separated Values (CSV) Files](https://datatracker.ietf.org/doc/rfc4180/) (2005년 10월)
- pandas Documentation, [pandas.read_csv](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html)
- pandas Documentation, [pandas.DataFrame.to_csv](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_csv.html)
- Python Documentation, [codecs: Standard Encodings](https://docs.python.org/3/library/codecs.html#standard-encodings)
