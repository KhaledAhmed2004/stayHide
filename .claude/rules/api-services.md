---
paths:
  - "frontend/src/services/**/*"
  - "frontend/src/types/**/*"
  - "frontend/src/constants/**/*"
---

# API & Data Layer Rules

## API Calls
- ALWAYS use: `import { api } from "@/services/api"`
- Pattern: `api.get<ApiResponse<T>>("/endpoint")`
- Backend alag repo — shudhu `NEXT_PUBLIC_API_URL` diye connect
- Error handling: try/catch + Toast (Sonner) for user feedback

## Types
- Location: `frontend/src/types/index.ts`
- ApiResponse<T> wrapper use koro
- Strict TypeScript — no `any`

## Constants
- Location: `frontend/src/constants/index.ts`
- No hardcoded strings — shob constant e define koro
- API endpoints, status values, labels — shob
