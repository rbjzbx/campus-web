import { http } from '../http'
import type { GradeListVO } from '../types'

export async function listGrades(term: string) {
  return http.get<GradeListVO>('/svc/grade/list', { params: { term } })
}
