import "./styles.css";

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

const formatTime = (date: Date) => {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const meridiem = hours < 12 ? "am" : "pm";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  const label =
    minutes === 0
      ? `${hour12}`
      : `${hour12}:${minutes.toString().padStart(2, "0")}`;
  return { label, meridiem };
};

const getTimeRangeLabel = (startUTC: string, endUTC: string): string => {
  const start = formatTime(new Date(startUTC));
  const end = formatTime(new Date(endUTC));

  // Collapse the meridiem when start and end share one, e.g. "9-10am"
  if (start.meridiem === end.meridiem) {
    return `${start.label}-${end.label}${end.meridiem}`;
  }
  return `${start.label}${start.meridiem}-${end.label}${end.meridiem}`;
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
 * TODO: Overlapping events -> update width to show all overlaps in a "bucket", basically a variant of this problem https://leetcode.com/problems/merge-intervals/
 * TODO: recurring events -> data should only show up once in our input but should show up matching recurrence string in input
 * TODO: all day events -> reserve a small section at the top for all day events
 */
const CalendarDayView = ({ data }: CalendarDayProps) => {
  return (
    <div id="container" className="calendar-container">
      <div id="background" className="calendar-background">
        {DAY_HOUR_LABELS.map((label) => (
          <div
            className="calendar-hour"
            style={{ height: HOUR_HEIGHT }}
            id="hour"
            key={label}
          >
            <hr />
            <p>{label}</p>
          </div>
        ))}
        <hr />
      </div>
      <div
        id="day_column"
        className="calendar-day-column"
        style={{ height: HOURS_IN_DAY * HOUR_HEIGHT }}
      >
        {data.map((event) => (
          <div
            id={`event_${event.id}`}
            key={`event_${event.id}`}
            className="calendar-event"
            style={getTimePositionStyles(event.startTimeUTC, event.endTimeUTC)}
          >
            <h3>{event.title}</h3>
            <p>{getTimeRangeLabel(event.startTimeUTC, event.endTimeUTC)}</p>
            <p>{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarDayView;
