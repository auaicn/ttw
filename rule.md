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
