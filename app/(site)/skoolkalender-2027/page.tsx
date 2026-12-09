import CalendarPage from '../_planners/CalendarPage'
import { calendarMetadata } from '../_planners/metadata'

export const metadata = calendarMetadata('af')

export default function Page() {
  return <CalendarPage lang="af" />
}
