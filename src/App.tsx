import CalendarDayView, { type Event } from "./examples/CalendarDayView";

const TEST_DATA: Event[] = [
  {
    id: "1",
    title: "Morning coffee",
    description: "2 americanos",
    startTimeUTC: "2026-11-28T12:00:00.000Z",
    endTimeUTC: "2026-11-28T14:00:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "5",
    title: "Team standup",
    description: "Daily sync with the team",
    startTimeUTC: "2026-11-28T12:30:00.000Z",
    endTimeUTC: "2026-11-28T13:30:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "2",
    title: "leetcode",
    description:
      "Solve container with most water, trapping rain water and daily temperatures",
    startTimeUTC: "2026-11-28T15:00:00.000Z",
    endTimeUTC: "2026-11-28T16:00:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "3",
    title: "System design",
    description: "Design a calendar application like Google calendar.",
    startTimeUTC: "2026-11-28T16:00:00.000Z",
    endTimeUTC: "2026-11-28T17:00:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "4",
    title: "Afternoon workout",
    description: "Leg day at the gym",
    startTimeUTC: "2026-11-28T18:30:00.000Z",
    endTimeUTC: "2026-11-28T19:15:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
];

const App = () => <CalendarDayView data={TEST_DATA} />;

export default App;
