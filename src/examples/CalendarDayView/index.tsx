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
  if (hour < 12) return `${hour} AM`;
  if (hour === 12) return "12 PM";
  return `${hour - 12} PM`;
};

const DAY_HOUR_LABELS = Array.from({ length: HOURS_IN_DAY }).map((_, i) =>
  getLabel(i + 1),
);

/**
 * Implementation of this idea // https://dev.to/zeeshanali0704/meeting-calendar-react-challenge-471c
 */
const CalendarDayView = ({ data }: CalendarDayProps) => {
  return (
    <div
      id="container"
      style={{
        display: "flex",
        flexDirection: "row",
        background: "black",
      }}
    >
      <div id="day_labels" style={{ minWidth: "max-content" }}>
        {DAY_HOUR_LABELS.map((label) => (
          <div style={{ color: "white" }} id="day_label">
            {label}
          </div>
        ))}
      </div>
      <div
        id="day_column"
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          width: "100%",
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
