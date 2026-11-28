import CalendarDayView, { type Event } from "./examples/CalendarDayView";

// Times are in UTC; the calendar renders them in local time (EST, UTC-5),
// so each event lands at the local hour shown in its comment.
const TEST_DATA: Event[] = [
  // --- Morning: 2 overlapping events ---
  {
    id: "1",
    title: "Morning coffee & email",
    description: "Triage inbox and plan the day over 2 americanos",
    startTimeUTC: "2026-11-28T12:00:00.000Z", // 7:00–8:00am
    endTimeUTC: "2026-11-28T13:00:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "2",
    title: "Review open PRs",
    description: "Review teammates' pull requests before standup",
    startTimeUTC: "2026-11-28T12:30:00.000Z", // 7:30–8:30am
    endTimeUTC: "2026-11-28T13:30:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  // --- Mid-morning: 3 overlapping events ---
  {
    id: "3",
    title: "Daily standup",
    description: "Async blockers and sprint progress with the team",
    startTimeUTC: "2026-11-28T14:00:00.000Z", // 9:00–9:30am
    endTimeUTC: "2026-11-28T14:30:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "4",
    title: "Sprint planning",
    description: "Groom the backlog and commit to this sprint's work",
    startTimeUTC: "2026-11-28T14:00:00.000Z", // 9:00–10:30am
    endTimeUTC: "2026-11-28T15:30:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "5",
    title: "1:1 with manager",
    description: "Career growth and current project check-in",
    startTimeUTC: "2026-11-28T14:15:00.000Z", // 9:15–9:45am
    endTimeUTC: "2026-11-28T14:45:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  // --- Late morning: focused solo work ---
  {
    id: "6",
    title: "Focus block: feature dev",
    description: "Implement the calendar day-view overlap layout",
    startTimeUTC: "2026-11-28T15:30:00.000Z", // 10:30am–12:00pm
    endTimeUTC: "2026-11-28T17:00:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  // --- Lunch: 2 overlapping events ---
  {
    id: "7",
    title: "Lunch",
    description: "Step away from the keyboard",
    startTimeUTC: "2026-11-28T17:00:00.000Z", // 12:00–1:00pm
    endTimeUTC: "2026-11-28T18:00:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "8",
    title: "Lunch & learn: GraphQL",
    description: "Brown-bag talk on federating our GraphQL schema",
    startTimeUTC: "2026-11-28T17:30:00.000Z", // 12:30–1:30pm
    endTimeUTC: "2026-11-28T18:30:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  // --- Early afternoon: 4 overlapping events ---
  {
    id: "9",
    title: "Design review",
    description: "Walk through the API design for the new service",
    startTimeUTC: "2026-11-28T19:00:00.000Z", // 2:00–3:00pm
    endTimeUTC: "2026-11-28T20:00:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "10",
    title: "Pair programming",
    description: "Pair with a teammate on the auth refactor",
    startTimeUTC: "2026-11-28T19:00:00.000Z", // 2:00–3:30pm
    endTimeUTC: "2026-11-28T20:30:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "11",
    title: "Interview: backend candidate",
    description: "Coding round for a senior backend role",
    startTimeUTC: "2026-11-28T19:15:00.000Z", // 2:15–3:15pm
    endTimeUTC: "2026-11-28T20:15:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "12",
    title: "Incident triage",
    description: "Investigate elevated 500s on the checkout service",
    startTimeUTC: "2026-11-28T19:30:00.000Z", // 2:30–3:00pm
    endTimeUTC: "2026-11-28T20:00:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  // --- Late afternoon: solo work ---
  {
    id: "13",
    title: "Code review & merge",
    description: "Address review comments and merge the feature branch",
    startTimeUTC: "2026-11-28T20:30:00.000Z", // 3:30–4:30pm
    endTimeUTC: "2026-11-28T21:30:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  // --- End of day: 2 overlapping events ---
  {
    id: "14",
    title: "Deploy to production",
    description: "Ship the release and watch dashboards",
    startTimeUTC: "2026-11-28T21:30:00.000Z", // 4:30–5:00pm
    endTimeUTC: "2026-11-28T22:00:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "15",
    title: "Sprint retro",
    description: "What went well, what to improve next sprint",
    startTimeUTC: "2026-11-28T21:45:00.000Z", // 4:45–5:30pm
    endTimeUTC: "2026-11-28T22:30:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  // --- Evening: interview prep ---
  {
    id: "16",
    title: "LeetCode practice",
    description:
      "Container with most water, trapping rain water, daily temperatures",
    startTimeUTC: "2026-11-28T23:00:00.000Z", // 6:00–7:00pm
    endTimeUTC: "2026-11-29T00:00:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "17",
    title: "System design study",
    description: "Design a calendar application like Google Calendar",
    startTimeUTC: "2026-11-29T00:00:00.000Z", // 7:00–8:00pm
    endTimeUTC: "2026-11-29T01:00:00.000Z",
    occursEvery: undefined,
    isAllDay: false,
  },
  // --- All-day events ---
  {
    id: "18",
    title: "Company holiday",
    description: "Offices closed — no meetings scheduled",
    startTimeUTC: "2026-11-28T00:00:00.000Z",
    endTimeUTC: "2026-11-29T00:00:00.000Z",
    occursEvery: undefined,
    isAllDay: true,
  },
  {
    id: "19",
    title: "Sarah out of office",
    description: "Sarah is on PTO for the full day",
    startTimeUTC: "2026-11-28T00:00:00.000Z",
    endTimeUTC: "2026-11-29T00:00:00.000Z",
    occursEvery: undefined,
    isAllDay: true,
  },
];

const App = () => <CalendarDayView data={TEST_DATA} />;

export default App;
