# 📚 독서 리뷰 SPA

읽은 책의 리뷰를 등록·조회·수정·삭제하는 React 웹 서비스를 만들었습니다.

- **배포 URL**: https://book-review-nu-rouge.vercel.app
- **GitHub**: https://github.com/jisookkim0809/book-review

## 작업한 내용

- Vite로 React 프로젝트를 만들고 라우트 5개와 Not Found 화면을 구성했습니다.
- Supabase에 `reviews` 표를 만들고 원격 CRUD를 연동했습니다.
- 재사용 컴포넌트 11개와 커스텀 훅 2개로 화면과 데이터를 분리했습니다.
- 폼 검증, 에러 표시, 제출 중 상태를 구현했습니다.
- 로딩·에러·빈 상태를 한 가지 방식으로 처리했습니다.
- GitHub에 코드를 올리고 Vercel에 배포했습니다.

## Supabase를 선택한 이유와 어려웠던 점

**선택한 이유**

- 책 리뷰는 항목(제목, 저자, 별점, 감상)이 정해져 있어 표 형태의 DB가 잘 맞았습니다.
- 서버를 직접 만들지 않고 `supabase-js`로 CRUD를 할 수 있었습니다.
- 무료 요금제로 학습용 서비스를 만들 수 있었습니다.

**어려웠던 점과 해결**

| 어려웠던 점 | 해결 |
| --- | --- |
| 연결 안내 화면이 Next.js 기준이라 환경변수 이름이 달랐습니다. | Vite에서 읽을 수 있는 `VITE_`로 시작하는 이름으로 설정했습니다. |
| 새 표는 권한을 주지 않으면 API로 접근하지 못할 수 있었습니다. | `schema.sql`에 RLS 정책과 `GRANT` 문을 함께 작성했습니다. |
| 로컬의 `.env.local`은 GitHub와 배포 서버에 올라가지 않습니다. | Vercel의 Environment Variables에 값을 따로 등록했습니다. |

## 배포 환경 CRUD 동작 확인

https://book-review-nu-rouge.vercel.app 에서 확인한 화면입니다.

### 1. 등록

![등록 성공](docs/create.png)

### 2. 수정

![수정 성공](docs/update.png)

### 3. 삭제

![삭제 성공](docs/delete.png)

## 기술 스택

React 19, React Router 8, Supabase, Vite, CSS, Vercel

## 실행 방법

Node.js 22.22 이상에서 실행하도록 구성했습니다.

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

- **컴포넌트를 나눈 기준**: 여러 곳에서 쓰거나 역할이 다르면 나눴습니다. 페이지에는 데이터를, 컴포넌트에는 화면 표시를 맡겼습니다.
- **props와 state**: 부모가 내려주는 읽기 전용 값은 props로, 컴포넌트가 스스로 바꾸는 값은 state로 구분했습니다.
- **상태의 위치**: 값을 쓰는 가장 가까운 곳에 두었습니다. 폼 입력값은 `ItemForm`, 검색어와 필터는 `ItemsPage`에 두었습니다. 목록은 `ItemList`로 내려주고(하향), 폼 입력값은 `onSubmit`으로 올려주도록(상향) 만들었습니다.
- **useEffect**: 화면이 처음 그려진 뒤와 의존성(`id`, `retry`)이 바뀔 때 데이터를 요청하도록 했습니다. 화면을 벗어난 뒤 도착한 응답은 무시하게 처리했습니다.
- **비동기 상태**: 로딩 → 에러 → 빈 상태 → 정상 순서로 화면을 고르게 했습니다.
- **한 기능의 흐름(등록)**: 다음 순서로 연결했습니다. `/items/new` → `ItemNewPage` → `ItemForm` 입력(state 변경) → 검증 → `createItem` → 상세 화면 이동 → 알림 표시
- **상태 변경이 화면을 바꾸는 곳**: 다음 네 곳을 구현했습니다. 검색·필터 → 목록, 감상 입력 → 글자 수, 저장 성공 → 알림, 삭제 클릭 → 버튼 "삭제 중..."

## 참고

학습용으로 로그인 없이 만들었습니다. 그래서 누구나 수정·삭제할 수 있으니 개인정보는 입력하지 않습니다.
<<<<<<< HEAD

=======
>>>>>>> 05d5871 (add CRUD screenshots and Supabase notes)
