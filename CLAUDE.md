# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

延心平台 (YanQing Platform) — a mental health service platform for 延庆区精神病医院 (Yanqing District Mental Health Hospital). A React 19 + TypeScript + Vite 8 + Tailwind CSS 3 single-page application with no backend yet.

## Commands

```bash
npm run dev       # Start dev server (Vite HMR)
npm run build     # TypeScript check + production build
npm run preview   # Preview production build locally
npm run lint      # ESLint
```

## Architecture

**No router**: navigation is done via `useState`-based tab switching (`activeTab`/`currentPage`). All pages are conditionally rendered in-place. URLs never change. This makes deep-linking and page refresh impossible — something to be aware of when adding features.

**No auth**: login screens are mock UIs that call `onLogin()` to flip `isLoggedIn` state in [App.tsx](src/App.tsx). No tokens, no session, no permission guards.

**All data is hardcoded mock arrays** inside each page component. There are no API calls, no data fetching, no persistence layer.

### The 4-port structure

[App.tsx](src/App.tsx) is the root. It manages:
- `loginRole` — which login form to show (doctor/grassroots/university/service)
- `isLoggedIn` — whether to show login or main content
- `currentRole` — which main page to render after login

Each "port" is a self-contained page component in `src/pages/`:

| Port | File | Users |
|------|------|-------|
| 医生管理端 | [DoctorManagement.tsx](src/pages/DoctorManagement.tsx) | Psychiatrists / hospital staff |
| 基层协同端 | [GrassrootsCoordination.tsx](src/pages/GrassrootsCoordination.tsx) | Community health workers / grid managers |
| 高校协作端 | [UniversityCollaboration.tsx](src/pages/UniversityCollaboration.tsx) | University student volunteers |
| 服务对象端 | [ServiceObject.tsx](src/pages/ServiceObject.tsx) | Patients / residents |

Each port page has its own sidebar navigation and multiple sub-tabs, all controlled by a local `activeTab` state variable. Every page file is 900–1100 lines — **no sub-components have been extracted**.

There are also 4 login pages, one per port:
- [DoctorLogin.tsx](src/pages/DoctorLogin.tsx)
- [GrassrootsLogin.tsx](src/pages/GrassrootsLogin.tsx)
- [UniversityLogin.tsx](src/pages/UniversityLogin.tsx)
- [ServiceLogin.tsx](src/pages/ServiceLogin.tsx)

These login pages share nearly identical logic but differ in gradient colors and copy text.

### Shared UI patterns

- **Toast notifications**: `SuccessToast` component is redefined in 3 of the 4 port files (DoctorManagement, GrassrootsCoordination, UniversityCollaboration). Consider extracting.
- **Sidebar + header layout**: DoctorManagement, GrassrootsCoordination, and UniversityCollaboration share the same sidebar/header/footer shell. ServiceObject uses a completely different mobile-app-like layout (no sidebar).
- **Icons**: exclusively from `lucide-react`
- **Colors**: primary theme color `#00B894` (teal/green), customized in [tailwind.config.js](tailwind.config.js) as `primary`, `secondary`, etc.

### Tailwind theme

Custom colors defined in [tailwind.config.js](tailwind.config.js):
- `primary`: `#00B894` (teal)
- `secondary`: `#0984E3` (blue)
- `accent`: `#F39C12` (amber)
- `danger`: `#E74C3C`
- `success`: `#27AE60`

## Known Issues

1. **Massive single-file components** — each port page is ~1000 lines. No component extraction means tight coupling and hard to maintain.
2. **No shared state** — data entered in one port is invisible to others. Even within the same file, state is all local.
3. **TypeScript gaps** — heavy use of `any`, incomplete interfaces.
4. **No real charts** — dashboard "charts" are empty placeholder divs.
5. **Mock data only** — all numbers, resident records, tasks, courses are hardcoded arrays in component files.
6. **No git repo** — the project is not under version control.
7. **Empty CSS files** — [App.css](src/App.css) is blank, component styles are all inline Tailwind classes.
