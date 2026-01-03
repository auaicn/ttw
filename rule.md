# 프로젝트 규칙

## Conventional Commit 규칙

모든 커밋은 다음 형식을 따릅니다:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type
- `feat`: 새로운 기능 추가
- `fix`: 버그 수정
- `docs`: 문서 변경
- `style`: 코드 포맷팅, 세미콜론 누락 등 (코드 변경 없음)
- `refactor`: 코드 리팩토링
- `test`: 테스트 코드 추가/수정
- `chore`: 빌드 작업, 패키지 매니저 설정 등

### 예시
```
feat(workout): add workout tracking input form
fix(storage): resolve localStorage parsing error
docs(readme): update installation instructions
```

## 개발 규칙

1. 작업 단위마다 커밋 생성
2. Tailwind CSS 사용
3. TypeScript 사용
4. Next.js App Router 사용

## 컴포넌트 규칙

### 3회 이상 반복되는 코드는 무조건 컴포넌트화

동일하거나 유사한 코드가 3번 이상 반복되면 반드시 별도 컴포넌트로 분리합니다.

**예시:**
- ❌ 나쁜 예: 버튼 스타일을 여러 곳에 복사-붙여넣기
- ✅ 좋은 예: `Button` 컴포넌트로 분리

### 컴포넌트 분리 기준

1. **UI 요소 반복**: 같은 디자인/구조가 3번 이상 사용
   - 예: 버튼, 카드, 뱃지, 입력 필드 등

2. **로직 반복**: 같은 기능이 여러 곳에서 필요
   - 예: 날짜 포맷팅, 데이터 변환 등

3. **재사용 가능성**: 향후 다른 곳에서도 사용 가능성이 있는 경우

### 컴포넌트 위치

```
components/
├── Header.tsx          # 레이아웃 컴포넌트
├── Calendar.tsx        # 기능별 컴포넌트
├── WorkoutCard.tsx     # 재사용 가능한 UI 컴포넌트
├── SetBadge.tsx        # 작은 UI 컴포넌트
└── ExerciseButton.tsx  # 작은 UI 컴포넌트
```

### 컴포넌트 네이밍

- PascalCase 사용
- 명확하고 설명적인 이름
- 예: `SetBadge`, `WorkoutCard`, `ExerciseButton`
