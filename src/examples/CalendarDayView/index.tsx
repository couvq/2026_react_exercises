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

const DAY_HOUR_LABELS = Array.from({ length: HOURS_IN_DAY }).map((_, i) =>
  getLabel(i),
);

/**
 * Implementation of this idea // https://dev.to/zeeshanali0704/meeting-calendar-react-challenge-471c
 * 
 * TODO: compute absolute styles for each event based on start and end time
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
          display: "flex",
          flexDirection: "column",
          gap: HOUR_HEIGHT,
        }}
      >
        {DAY_HOUR_LABELS.map((label, i) => (
          <div style={{ color: "white" }} id="hour">
            <hr />
            <p>{label}</p>
          </div>
        ))}
        <hr />
      </div>
      <div
        id="day_column"
        style={{
          position: "absolute",
          left: 50,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {data.map((event) => (
          <div
            id={`event_${event.id}`}
            key={`event_${event.id}`}
            style={{ background: "#039BE5", borderRadius: 4, marginBottom: 1 }}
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
