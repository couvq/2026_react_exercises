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

// https://dev.to/zeeshanali0704/meeting-calendar-react-challenge-471c
const CalendarDayView = ({ data }: CalendarDayProps) => {
  return (
    <div
      id="container"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        width: "100vw",
        height: "100vh",
      }}
    >
      <div
        id="day_column"
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          width: "100%",
          background: 'black'
        }}
      >
        {data.map((event) => (
          <div
            id={`event_${event.id}`}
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
