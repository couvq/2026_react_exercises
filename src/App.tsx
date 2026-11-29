import CalendarDayView, { type Event } from "./examples/CalendarDayView";

// All events are anchored to today's local date, so they always render on
// "today" regardless of machine timezone or the current date. Times below are
// local wall-clock times (24h); `localRange` converts them to the UTC ISO
// strings the Event shape expects.
const todayAt = (hours: number, minutes: number): Date => {
  const date = new Date();
  // setHours normalizes overflow, so hours=24 rolls over to tomorrow midnight.
  date.setHours(hours, minutes, 0, 0);
  return date;
};

const localRange = (
  startHours: number,
  startMinutes: number,
  endHours: number,
  endMinutes: number,
): Pick<Event, "startTimeUTC" | "endTimeUTC"> => ({
  startTimeUTC: todayAt(startHours, startMinutes).toISOString(),
  endTimeUTC: todayAt(endHours, endMinutes).toISOString(),
});

// Event spanning the current moment (30 min before → 30 min after now), so the
// current-time bar renders straight through it. Computed from the real clock,
// so it stays "now" regardless of machine timezone or date.
const FIFTEEN_MINS_MS = 15 * 60 * 1000;
const THIRTY_MINS_MS = 30 * 60 * 1000;
// Round "now" to the nearest 15 min so the event's bounds land on :00/:15/:30/:45.
const now = Math.round(Date.now() / FIFTEEN_MINS_MS) * FIFTEEN_MINS_MS;
const NOW_EVENT: Event = {
  id: "now",
  title: "Happening now",
  description: "Manual check: the current-time bar should cross this event",
  startTimeUTC: new Date(now - THIRTY_MINS_MS).toISOString(),
  endTimeUTC: new Date(now + THIRTY_MINS_MS).toISOString(),
  occursEvery: undefined,
  isAllDay: false,
};

const TEST_DATA: Event[] = [
  NOW_EVENT,
  // --- Morning: 2 overlapping events ---
  {
    id: "1",
    title: "Morning coffee & email",
    description: "Triage inbox and plan the day over 2 americanos",
    ...localRange(7, 0, 8, 0), // 7:00–8:00am
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "2",
    title: "Review open PRs",
    description: "Review teammates' pull requests before standup",
    ...localRange(7, 30, 8, 30), // 7:30–8:30am
    occursEvery: undefined,
    isAllDay: false,
  },
  // --- Mid-morning: 3 overlapping events ---
  {
    id: "3",
    title: "Daily standup",
    description: "Async blockers and sprint progress with the team",
    ...localRange(9, 0, 9, 30), // 9:00–9:30am
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "4",
    title: "Sprint planning",
    description: "Groom the backlog and commit to this sprint's work",
    ...localRange(9, 0, 10, 30), // 9:00–10:30am
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "5",
    title: "1:1 with manager",
    description: "Career growth and current project check-in",
    ...localRange(9, 15, 9, 45), // 9:15–9:45am
    occursEvery: undefined,
    isAllDay: false,
  },
  // --- Late morning: focused solo work ---
  {
    id: "6",
    title: "Focus block: feature dev",
    description: "Implement the calendar day-view overlap layout",
    ...localRange(10, 30, 12, 0), // 10:30am–12:00pm
    occursEvery: undefined,
    isAllDay: false,
  },
  // --- Lunch: 2 overlapping events ---
  {
    id: "7",
    title: "Lunch",
    description: "Step away from the keyboard",
    ...localRange(12, 0, 13, 0), // 12:00–1:00pm
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "8",
    title: "Lunch & learn: GraphQL",
    description: "Brown-bag talk on federating our GraphQL schema",
    ...localRange(12, 30, 13, 30), // 12:30–1:30pm
    occursEvery: undefined,
    isAllDay: false,
  },
  // --- Early afternoon: 4 overlapping events ---
  {
    id: "9",
    title: "Design review",
    description: "Walk through the API design for the new service",
    ...localRange(14, 0, 15, 0), // 2:00–3:00pm
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "10",
    title: "Pair programming",
    description: "Pair with a teammate on the auth refactor",
    ...localRange(14, 0, 15, 30), // 2:00–3:30pm
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "11",
    title: "Interview: backend candidate",
    description: "Coding round for a senior backend role",
    ...localRange(14, 15, 15, 15), // 2:15–3:15pm
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "12",
    title: "Incident triage",
    description: "Investigate elevated 500s on the checkout service",
    ...localRange(14, 30, 15, 0), // 2:30–3:00pm
    occursEvery: undefined,
    isAllDay: false,
  },
  // --- Late afternoon: solo work ---
  {
    id: "13",
    title: "Code review & merge",
    description: "Address review comments and merge the feature branch",
    ...localRange(15, 30, 16, 30), // 3:30–4:30pm
    occursEvery: undefined,
    isAllDay: false,
  },
  // --- End of day: 2 overlapping events ---
  {
    id: "14",
    title: "Deploy to production",
    description: "Ship the release and watch dashboards",
    ...localRange(16, 30, 17, 0), // 4:30–5:00pm
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "15",
    title: "Sprint retro",
    description: "What went well, what to improve next sprint",
    ...localRange(16, 45, 17, 30), // 4:45–5:30pm
    occursEvery: undefined,
    isAllDay: false,
  },
  // --- Evening: interview prep ---
  {
    id: "16",
    title: "LeetCode practice",
    description:
      "Container with most water, trapping rain water, daily temperatures",
    ...localRange(18, 0, 19, 0), // 6:00–7:00pm
    occursEvery: undefined,
    isAllDay: false,
  },
  {
    id: "17",
    title: "System design study",
    description: "Design a calendar application like Google Calendar",
    ...localRange(19, 0, 20, 0), // 7:00–8:00pm
    occursEvery: undefined,
    isAllDay: false,
  },
  // --- All-day events ---
  {
    id: "18",
    title: "Company holiday",
    description: "Offices closed — no meetings scheduled",
    ...localRange(0, 0, 24, 0), // today, local midnight → midnight
    occursEvery: undefined,
    isAllDay: true,
  },
  {
    id: "19",
    title: "Sarah out of office",
    description: "Sarah is on PTO for the full day",
    ...localRange(0, 0, 24, 0), // today, local midnight → midnight
    occursEvery: undefined,
    isAllDay: true,
  },
];

const App = () => <CalendarDayView data={TEST_DATA} day={new Date()} />;

export default App;
