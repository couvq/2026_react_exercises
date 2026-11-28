export interface Event {
  id: string;
  title: string;
  description: string;
  startTimeUTC: string;
  endTimeUTC: string;
  occursEvery?: string;
  isAllDay: boolean;
}

interface CalendarDayProps {
  data: Event[];
}

const HOURS_IN_DAY = 24;
const HOUR_HEIGHT = 100; // height of each hour on the day view

const getLabel = (hour: number): string => {
  if (hour === 0) return "12 AM";
  if (hour === 12) return "12 PM";

  if (hour < 12) return `${hour} AM`;
  return `${hour - 12} PM`;
};

const getRoundedTimeRange = (startDateUTC: string, endDateUTC: string) => {
  const startDate = new Date(startDateUTC);
  const endDate = new Date(endDateUTC);

  const FIFTEEN_MINS_MS = 15 * 60 * 1000;

  const start = new Date(
    Math.round(startDate.getTime() / FIFTEEN_MINS_MS) * FIFTEEN_MINS_MS,
  );
  const end = new Date(
    Math.round(endDate.getTime() / FIFTEEN_MINS_MS) * FIFTEEN_MINS_MS,
  );

  return { start, end };
};

const getTimePositionStyles = (startUTC: string, endUTC: string) => {
  const { start, end } = getRoundedTimeRange(startUTC, endUTC);

  const startMinutesFromMidnight = start.getHours() * 60 + start.getMinutes();
  const eventDurationMs = end.getTime() - start.getTime();
  const eventDurationHours = eventDurationMs / (1000 * 60 * 60);

  return {
    top: (startMinutesFromMidnight / 60) * HOUR_HEIGHT,
    height: eventDurationHours * HOUR_HEIGHT,
  };
};

const DAY_HOUR_LABELS = Array.from({ length: HOURS_IN_DAY }).map((_, i) =>
  getLabel(i),
);

/**
 * Implementation of this idea https://dev.to/zeeshanali0704/meeting-calendar-react-challenge-471c
 *
 * TODO: Overlapping events -> update width to show all overlaps in a "bucket"
 * TODO: recurring events -> data should only show up once in our input but should show up matching recurrence string in input
 * TODO: all day events -> reserve a small section at the top for all day events
 */
const CalendarDayView = ({ data }: CalendarDayProps) => {
  return (
    <div
      id="container"
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        background: "black",
        maxHeight: "100vh",
        overflow: "scroll",
      }}
    >
      <div
        id="background"
        style={{
          width: "100vw",
        }}
      >
        {DAY_HOUR_LABELS.map((label) => (
          <div
            style={{
              color: "white",
              height: HOUR_HEIGHT,
              margin: 0,
              boxSizing: "border-box",
            }}
            id="hour"
            key={label}
          >
            <hr style={{ margin: 0 }} />
            <p style={{ margin: 0 }}>{label}</p>
          </div>
        ))}
        <hr style={{ margin: 0 }} />
      </div>
      <div
        id="day_column"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: HOURS_IN_DAY * HOUR_HEIGHT,
        }}
      >
        {data.map((event) => (
          <div
            id={`event_${event.id}`}
            key={`event_${event.id}`}
            style={{
              position: "absolute",
              left: 60,
              right: 0,
              background: "#039BE5",
              borderRadius: 4,
              border: '1px solid black',
              marginBottom: 2,
              padding: 5,
              ...getTimePositionStyles(event.startTimeUTC, event.endTimeUTC),
            }}
          >
            <h3>{event.title}</h3>
            <p>{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarDayView;
