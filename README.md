# bae-easy.github.io

풀스택 개발자 **배희지**의 포트폴리오 사이트입니다.

**🔗 https://bae-easy.github.io**

<br>

## 🧭 구성

| 섹션 | 내용 |
|---|---|
| Hero | 소개, 연락처, GitHub · 블로그 링크 |
| Skills | 분야별 기술 스택 |
| Projects | 실무 · 교육과정 · 개인 · 학부 프로젝트 (PMart 메인) |
| Experience | 경력 · 교육 · 자격증 · 수상 |
| Blog | 기술 블로그 [點點](https://waydd.tistory.com) |

## 🛠️ 기술 스택

- **Framework** Next.js 16 (App Router) · React 19 · TypeScript
- **Style** Tailwind CSS v4 · framer-motion
- **Deploy** GitHub Actions → GitHub Pages (정적 export)

## 📁 폴더 구조

```
src/
├─ app/            # layout, page, globals.css
├─ components/     # Nav, Hero, Skills, Projects, Experience, Blog, Footer ...
└─ data/
   └─ portfolio.ts # 사이트에 보이는 모든 내용
.github/workflows/
└─ deploy-pages.yml
```

## ✏️ 내용 수정

글, 프로젝트, 경력, 링크는 모두 `src/data/portfolio.ts` 한 파일에 있습니다.
이 파일만 고쳐서 `main`에 push하면 자동으로 다시 배포됩니다.

## 💻 로컬 실행

```bash
npm install
npm run dev      # http://localhost:3000
```

## 🚀 배포

`main` 브랜치에 push하면 GitHub Actions(`deploy-pages.yml`)가 정적 사이트로 빌드해 GitHub Pages에 올립니다.

```bash
# 배포와 같은 방식으로 로컬 빌드 (결과: out/)
STATIC_EXPORT=true npm run build
```

<br>

© 2026 Bae Hee Ji
