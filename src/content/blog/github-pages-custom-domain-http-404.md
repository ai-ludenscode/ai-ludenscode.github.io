---
title: 'GitHub Pages 개인 도메인에서 http만 404가 날 때 해결법'
description: 'GitHub Pages에 개인 도메인을 연결했는데 https는 열리고 http만 404가 나는 문제를 실제로 겪고 해결한 기록입니다. 확인 순서와 해결 방법, 함께 점검할 체크리스트를 정리했습니다.'
pubDate: '2026-12-19T18:10:00+09:00'
heroImage: '../../assets/heroes/github-pages-custom-domain-http-404-fix.png'
heroAlt: 'http만 404일 때: GitHub Pages 개인 도메인 문제 해결'
category: 'it-tech'
tags: ['GitHub Pages 404', 'GitHub Pages', '개인 도메인', 'HTTPS', 'GitHub Actions']
series: 'astro-blog'
draft: false
---

블로그 첫 배포를 마치고 개인 도메인까지 연결한 날이었습니다. `https://`로 들어가니 블로그가 잘 열렸고, 인증서도 30초 만에 발급되었습니다. 다 끝났다고 생각하고 마지막으로 `http://` 주소를 확인했는데, **GitHub의 404 페이지**가 떴습니다.

설정은 모두 맞았습니다. 그래서 시간이 지나면 해결되겠거니 하고 30초 간격으로 다시 확인했는데, 6분이 지나도 그대로였습니다. 이 글은 그때 무엇을 확인했고, 결국 어떻게 해결했는지에 대한 기록입니다.

GitHub Pages에 개인 도메인을 연결했는데, **`https://`로는 잘 열리는데 `http://`로 들어가면 GitHub 404 페이지가 나오는** 문제를 겪었습니다. HTTPS 강제(Enforce HTTPS)도 켰는데 `http`가 `https`로 넘어가지 않았습니다.

이 글은 그 문제를 확인하고 해결한 과정입니다.

## 상황

![404 페이지 앞에서 길을 잃은 사람](../../assets/posts/github-pages-custom-domain-http-404/github-pages-custom-domain-http-404-1.webp)
*404 페이지 앞에서 길을 잃은 사람 (AI 생성 이미지)*

- 블로그: Astro, **GitHub Actions 방식**으로 GitHub Pages 배포
- 도메인: 하위 도메인 `ai.ludenscode.com`, DNS는 CNAME으로 `조직이름.github.io`에 연결
- 작업 순서: **첫 배포 완료 → 그다음에 개인 도메인 등록 → 인증서 발급 → HTTPS 강제 켬**

결과는 이랬습니다.

| 주소 | 결과 |
|------|------|
| `https://ai.ludenscode.com/` | 200, 정상 |
| `https://조직이름.github.io/` | 301 → 개인 도메인으로 이동, 정상 |
| `http://ai.ludenscode.com/` | **404 (Server: GitHub.com)** |

## 확인 1: DNS는 정상인가

먼저 DNS가 GitHub로 제대로 연결되는지 확인했습니다.

![도메인 이름이 서버를 가리키는지 확인하는 장면](../../assets/posts/github-pages-custom-domain-http-404/github-pages-custom-domain-http-404-2.webp)
*도메인 이름이 서버를 가리키는지 확인하는 장면 (AI 생성 이미지)*

```powershell
Resolve-DnsName ai.ludenscode.com
```

`조직이름.github.io`를 가리키는 CNAME과, GitHub Pages의 IP(`185.199.108.153` ~ `185.199.111.153`)가 나왔습니다. 응답 헤더도 `Server: GitHub.com`이었으므로 **요청은 GitHub까지 도착하고 있었습니다.** DNS 문제가 아니었습니다.

## 확인 2: 인증서와 HTTPS 강제 설정

![서버 상태와 인증서를 점검하는 사람](../../assets/posts/github-pages-custom-domain-http-404/github-pages-custom-domain-http-404-3.webp)
*서버 상태와 인증서를 점검하는 사람 (AI 생성 이미지)*

```bash
gh api repos/조직이름/저장소이름/pages
```

- `cname`: 개인 도메인 등록됨
- `https_certificate.state`: `approved`
- `https_enforced`: `true`

설정도 모두 정상이었습니다.

## 확인 3: 캐시 문제인가

주소 뒤에 매번 다른 값을 붙여 캐시를 피해 다시 요청했습니다.

```powershell
curl.exe -sI "http://ai.ludenscode.com/?t=12345"
```

여전히 404였습니다. 30초 간격으로 **6분 동안** 확인했지만 바뀌지 않았습니다.

## 해결: 배포를 한 번 더 실행

의심한 부분은 **작업 순서**였습니다. 개인 도메인을 등록하기 **전에** 첫 배포가 끝났기 때문에, http 쪽 설정이 새 도메인을 반영하지 못한 것이 아닐까 생각했습니다.

![http를 https로 넘겨 문제를 해결하는 장면](../../assets/posts/github-pages-custom-domain-http-404/github-pages-custom-domain-http-404-4.webp)
*http를 https로 넘겨 문제를 해결하는 장면 (AI 생성 이미지)*

그래서 코드 변경 없이 배포 workflow를 수동으로 한 번 더 실행했습니다.

```bash
gh workflow run deploy.yml -R 조직이름/저장소이름
```

웹 화면에서는 **Actions → 해당 workflow → Run workflow**를 누르면 됩니다. workflow 파일에 `workflow_dispatch:`가 있어야 이 버튼이 보입니다.

배포가 끝나고 **약 20초 뒤** 다시 확인하자 바로 해결되었습니다.

```
HTTP/1.1 301 Moved Permanently
Location: https://ai.ludenscode.com/
```

> 정확한 내부 원인은 GitHub가 공개하지 않아 알 수 없습니다. 다만 **도메인을 등록한 뒤 재배포했더니 바로 해결되었다**는 것은 확실합니다. 같은 증상이라면 가장 먼저 시도해 볼 만한 방법입니다.

## 처음부터 피하려면: 작업 순서

1. 저장소 생성, Pages Source를 GitHub Actions로 설정
2. DNS CNAME 레코드 추가
3. **개인 도메인 등록**
4. 인증서 발급 확인 후 Enforce HTTPS 켜기
5. **그다음에 배포** (또는 3~4 뒤에 한 번 더 배포)

## 같은 증상일 때 체크리스트

| 점검 항목 | 확인 방법 |
|------|------|
| DNS가 GitHub를 가리키는가 | `Resolve-DnsName` 또는 `dig`로 CNAME 확인 |
| 응답이 GitHub에서 오는가 | 응답 헤더 `Server: GitHub.com` |
| 저장소에 도메인이 등록됐는가 | Settings → Pages → Custom domain |
| 인증서가 발급됐는가 | Pages 설정 화면 또는 API의 `https_certificate.state` |
| HTTPS 강제가 켜졌는가 | Enforce HTTPS 체크 |
| 도메인 등록 후 배포했는가 | **안 했다면 workflow 재실행** |
| 브라우저 캐시 | 시크릿 창이나 `curl`로 확인 |

## 정리

GitHub Pages 개인 도메인에서 `https`는 되는데 `http`만 404라면, DNS와 설정이 모두 정상인지 확인한 뒤 **배포 workflow를 한 번 더 실행**해 보세요. 이 블로그에서는 그것으로 바로 해결되었습니다.

이 블로그를 만든 전체 과정은 [Astro 블로그 만들고 GitHub Pages에 개인 도메인으로 배포하기](/blog/astro-blog-github-pages/)에 정리했습니다.
