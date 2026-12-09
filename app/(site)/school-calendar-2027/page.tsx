import CalendarPage from '../_planners/CalendarPage'
import { calendarMetadata } from '../_planners/metadata'

export const metadata = calendarMetadata('en')

export default function Page() {
  return <CalendarPage lang="en" />
}
