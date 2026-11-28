import CalendarDayView, { type CalendarDay } from "./examples/CalendarDayView";

const TEST_DATA: CalendarDay[] = [
  {
    id: "1",
    title: "Morning coffee",
    description: "2 americanos",
    startTimeUTC: "2026-11-28T07:00:00.000Z",
    endTimeUTC: "2026-11-28T09:00:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "2",
    title: "leetcode",
    description:
      "Solve container with most water, trapping rain water and daily temperatures",
    startTimeUTC: "2026-11-28T10:00:00.000Z",
    endTimeUTC: "2026-11-28T11:00:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "3",
    title: "System design",
    description: "Design a calendar application like Google calendar.",
    startTimeUTC: "2026-11-28T11:00:00.000Z",
    endTimeUTC: "2026-11-28T12:00:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
];

const App = () => <CalendarDayView data={TEST_DATA} />;

export default App;
