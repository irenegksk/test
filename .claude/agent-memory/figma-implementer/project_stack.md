---
name: Project Stack & Import Conventions
description: Storybook import source, pre-existing type errors in test files
type: project
---

Meta/StoryObj는 `@storybook/react`에서 import해야 함 (`@storybook/react-vite`는 이 두 타입을 export하지 않음).

**Why:** `@storybook/react-vite` package의 `index.d.ts`는 프레임워크 설정 타입만 export하고 Meta/StoryObj를 포함하지 않음. 기존 Button/Card/Logo 파일들도 동일한 이유로 `@storybook/react-vite` import 에러를 가지고 있었으나, `@storybook/react`로 바꾸면 해결됨.

**How to apply:** 모든 `.stories.tsx` 파일에서 `import type { Meta, StoryObj } from "@storybook/react"` 사용.

---

`vitest`와 `@testing-library/react` 모듈 타입 선언 에러는 pre-existing 환경 문제임.

**Why:** `vitest` 패키지가 설치되어 있지 않고 (`node_modules/vitest` 없음), `@testing-library/react`는 설치되어 있으나 `tsconfig.app.json`이 test 파일을 포함하고 있어 빌드 타입 체크 시 에러가 남. 기존 Button/Card/Logo 테스트 파일들도 동일한 에러를 가지고 있음 — 프로젝트 전체에 걸친 known issue.

**How to apply:** test 파일의 vitest/testing-library import 에러는 수정 불가한 환경 문제로 무시. `npx tsc --noEmit`으로 체크 시 Icon 관련 에러 없으면 통과 처리.
