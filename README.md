# 📚 독서 리뷰 SPA

읽은 책의 리뷰를 등록·조회·수정·삭제하는 React 웹 서비스입니다.

- **배포 URL**: https://book-review-nu-rouge.vercel.app
- **GitHub**: https://github.com/jisookkim0809/book-review

## 기술 스택

React 19, React Router 8, Supabase, Vite, CSS, Vercel

## 실행 방법

Node.js 22.22 이상이 필요합니다.

1. Supabase SQL Editor에서 `supabase/schema.sql`을 실행합니다.
2. `.env.example`을 복사해 `.env.local`을 만들고 값을 입력합니다.
3. 아래 명령을 실행합니다.

```bash
npm install
npm run dev
```

## 화면(라우트)

| 주소 | 화면 |
| --- | --- |
| `/` | 홈 (최근 리뷰 3개) |
| `/items` | 목록 (제목 검색, 별점 필터) |
| `/items/new` | 등록 |
| `/items/:id` | 상세, 삭제 |
| `/items/:id/edit` | 수정 |
| 그 밖의 주소 | Not Found |

## 폴더 구조

```text
src/
  pages/       라우트 단위 화면
  components/  재사용 컴포넌트
  hooks/       커스텀 훅 (useItems, useItemDetail)
  lib/         Supabase 연결, 데이터 함수, 입력 검증
```

## 평가 확인 포인트

| 요구사항 | 확인 위치 |
| --- | --- |
| 라우팅, 공통 헤더 | `App.jsx`, `components/Layout.jsx` |
| 재사용 컴포넌트 11개 | `Button`, `Input`, `TextArea`, `RatingSelect`, `Card`, `Loading`, `ErrorState`, `EmptyState`, `StateView`, `ItemList`, `ItemForm` |
| 로딩·에러·빈 상태 통일 | `components/StateView.jsx` |
| 커스텀 훅 | `hooks/useItems.js`, `hooks/useItemDetail.js` |
| 원격 CRUD | `lib/itemsApi.js` |
| 폼 검증, 제출 중 상태 | `lib/validate.js`, `components/ItemForm.jsx` |

## 설계 설명

- **컴포넌트를 나눈 기준**: 여러 곳에서 쓰거나 역할이 다르면 나눴습니다. 페이지는 데이터를, 컴포넌트는 화면 표시를 맡습니다.
- **props와 state**: props는 부모가 내려주는 읽기 전용 값이고, state는 컴포넌트가 스스로 바꾸는 값입니다.
- **상태의 위치**: 값을 쓰는 가장 가까운 곳에 두었습니다. 폼 입력값은 `ItemForm`, 검색어와 필터는 `ItemsPage`에 있습니다. 목록은 `ItemList`로 내려주고(하향), 폼 입력값은 `onSubmit`으로 올려줍니다(상향).
- **useEffect**: 화면이 처음 그려진 뒤와 의존성(`id`, `retry`)이 바뀔 때 데이터를 요청합니다. 화면을 벗어난 뒤 도착한 응답은 무시합니다.
- **비동기 상태**: 로딩 → 에러 → 빈 상태 → 정상 순서로 화면을 고릅니다.
- **한 기능의 흐름(등록)**: `/items/new` → `ItemNewPage` → `ItemForm` 입력(state 변경) → 검증 → `createItem` → 상세 화면 이동 → 알림 표시
- **상태 변경이 화면을 바꾸는 곳**: 검색·필터 → 목록, 감상 입력 → 글자 수, 저장 성공 → 알림, 삭제 클릭 → 버튼 "삭제 중..."

## 참고

학습용이라 로그인이 없어 누구나 수정·삭제할 수 있습니다. 개인정보는 입력하지 마세요.
