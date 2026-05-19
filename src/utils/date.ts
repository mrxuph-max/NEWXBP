import dayjs from 'dayjs'

const WEEK_NAMES = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']

export function formatDateTime(date: Date): { timeText: string; week: string } {
  const d = dayjs(date)
  return {
    timeText: d.format('YYYY-MM-DD HH:mm:ss'),
    week: WEEK_NAMES[d.day()],
  }
}

export function formatDate(date: Date): string {
  return dayjs(date).format('YYYY-MM-DD')
}

export function formatDateTimeFull(date: Date): string {
  return dayjs(date).format('YYYY-MM-DD HH:mm:ss')
}
