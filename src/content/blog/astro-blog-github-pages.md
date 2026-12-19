---
title: 'Astro 블로그 만들고 GitHub Pages에 개인 도메인으로 배포하기'
description: 'Astro 공식 블로그 템플릿으로 블로그를 만들고, GitHub Actions로 GitHub Pages에 자동 배포한 뒤 개인 도메인과 HTTPS까지 연결하는 과정을 실제 작업 순서대로 정리했습니다.'
pubDate: '2026-12-19T18:00:00+09:00'
heroImage: '../../assets/heroes/astro-blog-github-pages-custom-domain-deploy.png'
heroAlt: 'Astro + GitHub Pages: 블로그 만들고 개인 도메인 연결까지'
category: 'it-tech'
tags: ['Astro 블로그', 'GitHub Pages', '정적 사이트', '개인 도메인', 'GitHub Actions']
series: 'astro-blog'
draft: false
---

블로그를 어디에 올릴지 정할 때 고민은 길지 않았습니다. 서버 비용 없이, 글은 파일로 관리하고, 디자인과 SEO는 마음대로 바꿀 수 있는 곳. 그래서 Astro와 GitHub Pages를 골랐습니다.

막힌 곳은 의외로 첫 단계였습니다. GitHub Pages의 기본 주소인 `내계정.github.io`는 **이미 다른 용도로 쓰고 있었습니다.** 개인 계정에는 이 주소를 하나만 쓸 수 있어서, 블로그용으로 **GitHub 조직(Organization)을 새로 만들고** 그 조직의 주소에 개인 도메인을 연결했습니다. 같은 고민을 하는 분이 있다면, 조직을 하나 더 만드는 것이 가장 간단한 해결책입니다.

이 블로그(LudensCode AI)는 **Astro**로 만들고 **GitHub Pages**로 배포합니다. 서버 비용이 없고, 글은 Markdown 파일로 관리하며, `git push`만 하면 자동으로 배포됩니다.

이 글은 실제로 블로그를 만들면서 거친 과정을 순서대로 정리한 것입니다.

## 준비물

![새 웹사이트를 구성하는 사람](../../assets/posts/astro-blog-github-pages/astro-blog-github-pages-1.webp)
*새 웹사이트를 구성하는 사람 (AI 생성 이미지)*

- Node.js (이 블로그는 v24 사용)
- GitHub 계정과 `gh` CLI (선택, 명령줄로 저장소를 만들 때 편리)
- 개인 도메인 (선택, 없으면 `사용자명.github.io` 주소를 씁니다)

## 1. Astro 블로그 만들기

Astro 공식 블로그 템플릿으로 시작합니다.

![코드로 블로그를 만드는 개발자](../../assets/posts/astro-blog-github-pages/astro-blog-github-pages-2.webp)
*코드로 블로그를 만드는 개발자 (AI 생성 이미지)*

```bash
npm create astro@latest blog -- --template blog --install --no-git --skip-houston --yes
cd blog
npm run dev
```

`http://localhost:4321`에서 블로그가 열리면 성공입니다. 템플릿에는 글 목록, 글 페이지, RSS, 사이트맵이 이미 들어 있습니다.

> 실제로 이 명령을 실행했을 때 `blog` 폴더 외에 임의 이름의 폴더가 하나 더 생긴 적이 있습니다. 생성 후 폴더 목록을 한 번 확인해 보세요.

### 글은 어디에 쓰나

```
src/content/blog/글-주소.md
```

파일 이름이 곧 글 주소(`/blog/글-주소/`)가 됩니다. 글 위쪽의 frontmatter에 제목, 설명, 날짜 등을 적습니다.

```yaml
---
title: '글 제목'
description: '검색 결과에 나올 요약'
pubDate: '2026-12-19'
heroImage: '../../assets/대표이미지.png'
---
```

## 2. 사이트 주소 설정

`astro.config.mjs`에 블로그 주소를 적습니다. 사이트맵, RSS, 공유 미리보기 주소가 모두 이 값을 기준으로 만들어집니다.

```js
export default defineConfig({
	site: 'https://ai.ludenscode.com',
	// ...
});
```

- **개인 도메인**이나 `사용자명.github.io` 저장소를 쓰면 `base` 설정이 필요 없습니다.
- 일반 저장소(`사용자명.github.io/저장소이름/`)로 배포하면 `base: '/저장소이름'`을 추가해야 합니다.

## 3. GitHub Actions 배포 설정

`.github/workflows/deploy.yml`을 만듭니다. `main` 브랜치에 push할 때마다 빌드하고 배포합니다.

![글 작성, 빌드, 배포로 이어지는 흐름](../../assets/posts/astro-blog-github-pages/astro-blog-github-pages-3.webp)
*글 작성, 빌드, 배포로 이어지는 흐름 (AI 생성 이미지)*

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: withastro/action@v6
        with:
          node-version: 24

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v5
```

**Action 버전은 꼭 확인하세요.** 이 글을 쓴 2026년 12월 기준 최신 메이저 버전입니다. 버전 번호를 기억에 의존하지 말고, 각 Action 저장소의 Releases에서 최신 버전을 확인하는 것이 안전합니다.

## 4. 저장소 만들고 Pages 켜기

```bash
gh repo create 조직이름/저장소이름 --public
gh api -X POST repos/조직이름/저장소이름/pages -f build_type=workflow
```

웹 화면에서 한다면 **Settings → Pages → Source를 GitHub Actions로** 선택하면 됩니다.

> 무료 계정에서는 **공개 저장소**만 GitHub Pages를 쓸 수 있습니다.

그다음 push하면 Actions가 실행됩니다.

```bash
git remote add origin https://github.com/조직이름/저장소이름.git
git push -u origin main
```

이 블로그는 빌드 19초, 배포 7초로 30초가 안 되어 끝났습니다.

## 5. 개인 도메인 연결

### DNS 설정 (도메인 관리 업체에서)

하위 도메인을 쓴다면 CNAME 레코드 하나면 됩니다.

| 호스트 | 타입 | 값 |
|------|------|------|
| `ai` | CNAME | `조직이름.github.io` |

### GitHub에 도메인 등록

**Settings → Pages → Custom domain**에 도메인을 입력합니다. 명령줄로는 이렇게 합니다.

```bash
gh api -X PUT repos/조직이름/저장소이름/pages -f cname=ai.ludenscode.com
```

GitHub Actions로 배포하는 방식에서는 **저장소 설정에 도메인을 등록하는 것이 기준**입니다. `public/CNAME` 파일만 넣어서는 충분하지 않습니다.

### HTTPS

도메인을 등록하면 GitHub가 Let's Encrypt 인증서를 자동으로 발급합니다. 이 블로그는 **약 30초** 만에 발급되었습니다. 발급되면 **Enforce HTTPS**를 켜서 `http://` 접속을 `https://`로 넘깁니다.

```bash
gh api -X PUT repos/조직이름/저장소이름/pages -f cname=ai.ludenscode.com -F https_enforced=true
```

## 6. 확인

![배포된 블로그를 확인하는 사람](../../assets/posts/astro-blog-github-pages/astro-blog-github-pages-4.webp)
*배포된 블로그를 확인하는 사람 (AI 생성 이미지)*

- `https://내도메인/` 접속
- `https://사용자명.github.io/`가 개인 도메인으로 자동 이동하는지
- `http://`가 `https://`로 자동 이동하는지

마지막 항목에서 실제로 문제가 있었습니다. `https`는 잘 되는데 `http`만 404가 났습니다. 원인과 해결 과정은 [GitHub Pages 개인 도메인에서 http만 404가 날 때 해결법](/blog/github-pages-custom-domain-http-404/)에 따로 정리했습니다.

## 정리

| 단계 | 핵심 |
|------|------|
| 블로그 생성 | `npm create astro@latest -- --template blog` |
| 주소 설정 | `astro.config.mjs`의 `site` |
| 자동 배포 | `withastro/action` + `actions/deploy-pages` |
| Pages 설정 | Source를 GitHub Actions로 |
| 도메인 | DNS CNAME + 저장소 Pages 설정에 도메인 등록 |
| HTTPS | 인증서 자동 발급 후 Enforce HTTPS |

처음 한 번만 설정해 두면, 그다음부터는 Markdown 글을 쓰고 `git push`하는 것이 전부입니다.
