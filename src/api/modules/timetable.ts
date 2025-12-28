import { http } from '../http'

// 文档未给出详细字段，这里先用 unknown/any，后续可按实际返回补全类型
export type TimetableItem = Record<string, any>

export async function getWeekTimetable(week: number) {
  return http.get<TimetableItem[]>(`/svc/timetable/week/${week}`)
}
