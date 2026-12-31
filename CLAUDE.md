# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 개요

"비트맥시"의 한 페이지 프로필 사이트 (한국어, 다크 모드 전용). `index.html`, `style.css`, `script.js`로 된 정적 사이트다.

## 실행

빌드, 린트, 테스트, 패키지 매니저가 없다. `index.html`을 브라우저로 열거나 VS Code Live Server(포트 5501, `.vscode/settings.json`)를 사용한다. 변경 확인은 브라우저에서 직접 한다. Tailwind와 글꼴을 CDN에서 받으므로 인터넷 연결이 필요하다.

## 구조

### 스타일이 나뉘는 위치

- Tailwind v4를 브라우저 빌드(`@tailwindcss/browser@4`)로 사용한다. `tailwind.config.js`는 없다.
- 테마 색과 글꼴(`bitcoin`, `ink`, `font-sans`)은 `index.html`의 `<style type="text/tailwindcss">` 안 `@theme`에 정의한다.
- 대부분의 스타일은 HTML의 유틸리티 클래스다. `style.css`에는 유틸리티로 쓰기 어려운 것(히어로 배경 `::before`, 스크롤 등장 효과)만 둔다. 일반 `<link>`로 불러오므로 Tailwind 지시문(`@apply` 등)은 동작하지 않는다.

### HTML · CSS · JS가 함께 동작하는 부분

- **스크롤 등장:** `script.js`가 `<html>`에 `js` 클래스를 붙이고, `.reveal` 섹션이 보이면 `is-visible`을 붙인다. 숨김 스타일은 `.js .reveal`에만 적용되므로 JS가 없거나 '동작 줄이기' 설정이면 내용이 그대로 보인다. 이 동작을 유지할 것.
- **메뉴:** 데스크톱 목록과 모바일 목록(`#mobile-menu`)이 `index.html`에 따로 있다. 메뉴 항목이나 GitHub 링크를 바꿀 때는 두 곳 모두 수정한다.
- **고정 헤더:** 헤더 높이 `h-16`에 맞춰 각 섹션에 `scroll-mt-16`을 준다.
- **이메일:** 주소는 `#email`의 `href`와 텍스트에 각각 적혀 있다. 복사 버튼은 텍스트를 읽으므로 둘을 같이 바꾼다.
