import { useEffect, useRef, type CSSProperties } from "react";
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
  /** The local calendar day to render. Only events overlapping this day are shown. */
  day: Date;
}

const HOURS_IN_DAY = 24;
const HOUR_HEIGHT = 200; // height of each hour on the day view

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

const getCurrentTimeBarStyles = (): CSSProperties => {
  const currentTime = new Date();
  const minutesFromMidnight =
    currentTime.getHours() * 60 + currentTime.getMinutes();

  return {
    backgroundColor: "red",
    position: "absolute",
    width: "100%",
    height: 2,
    zIndex: 1000,
    top: (minutesFromMidnight / 60) * HOUR_HEIGHT,
    scrollMarginTop: HOUR_HEIGHT,
  };
};

const getTimePositionStyles = (
  startUTC: string,
  endUTC: string,
  groupLength: number,
  indexInGroup: number,
): CSSProperties => {
  const { start, end } = getRoundedTimeRange(startUTC, endUTC);

  const startMinutesFromMidnight = start.getHours() * 60 + start.getMinutes();
  const eventDurationMs = end.getTime() - start.getTime();
  const eventDurationHours = eventDurationMs / (1000 * 60 * 60);

  const width = `calc(100% / ${groupLength})`;
  const left = `calc((100% / ${groupLength}) * ${indexInGroup})`;

  return {
    top: (startMinutesFromMidnight / 60) * HOUR_HEIGHT,
    width,
    left,
    height: eventDurationHours * HOUR_HEIGHT,
  };
};

/** Whether two dates fall on the same local calendar day. */
const isSameLocalDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

/**
 * Returns the local [start, end) boundaries of the given day, where `start` is
 * local midnight and `end` is the following local midnight.
 */
const getDayBounds = (day: Date): { start: Date; end: Date } => {
  const start = new Date(day);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { start, end };
};

/**
 * Keeps only events that overlap the given local day. An event overlaps when it
 * starts before the day ends and ends after the day starts, so multi-day and
 * all-day events that touch the day are included.
 */
const filterEventsForDay = (data: Event[], day: Date): Event[] => {
  const { start, end } = getDayBounds(day);
  const dayStartMs = start.getTime();
  const dayEndMs = end.getTime();

  return data.filter((event) => {
    const eventStartMs = new Date(event.startTimeUTC).getTime();
    const eventEndMs = new Date(event.endTimeUTC).getTime();
    return eventStartMs < dayEndMs && eventEndMs > dayStartMs;
  });
};

/**
 * Groups events by overlap, events should compute their width based on how many events are grouped together.
 * @returns Object containing allDayEvents and groups of events to be rendered
 */
const groupOverlappingEvents = (
  data: Event[],
): {
  allDayEvents: Event[];
  groups: Event[][];
} => {
  const allDayEvents = data.filter((event) => event.isAllDay);
  const withoutAllDayEvents = data.filter((event) => !event.isAllDay);
  const sortedData = Array.from(withoutAllDayEvents);
  sortedData.sort(
    (a, b) =>
      new Date(a.startTimeUTC).getTime() - new Date(b.startTimeUTC).getTime(),
  );
  const groups: Event[][] = [];
  if (!sortedData.length)
    return {
      allDayEvents,
      groups: [],
    };

  let endTimeMs: number = new Date(sortedData[0].endTimeUTC).getTime();
  let currentGroup: Event[] = [sortedData[0]];

  for (let i = 1; i < sortedData.length; i++) {
    const currentEvent = sortedData[i];
    const currentEventStartTimeMs = new Date(
      currentEvent.startTimeUTC,
    ).getTime();
    const currentEventEndTimeMs = new Date(currentEvent.endTimeUTC).getTime();

    if (currentEventStartTimeMs < endTimeMs) {
      currentGroup.push(currentEvent);
      endTimeMs = Math.max(endTimeMs, currentEventEndTimeMs);
    } else {
      // event is not part of the current group
      groups.push(currentGroup);
      currentGroup = [sortedData[i]];
      endTimeMs = Math.max(endTimeMs, currentEventEndTimeMs);
    }
  }
  groups.push(currentGroup);

  return {
    allDayEvents,
    groups,
  };
};

const DAY_HOUR_LABELS = Array.from({ length: HOURS_IN_DAY }).map((_, i) =>
  getLabel(i),
);

/**
 * Implementation of this idea https://dev.to/zeeshanali0704/meeting-calendar-react-challenge-471c
 *
 * Feature: Overlapping events -> update width to show all overlaps in a "bucket", basically a variant of this problem https://leetcode.com/problems/merge-intervals/  * TODO: all day events -> reserve a small section at the top for all day events
 * TODO: recurring events -> data should only show up once in our input but should show up matching recurrence string in input
 */
const CalendarDayView = ({ data, day }: CalendarDayProps) => {
  const currentTimeRef = useRef<HTMLDivElement>(null);
  const eventsForDay = filterEventsForDay(data, day);
  const { allDayEvents, groups: overlappingEvents } =
    groupOverlappingEvents(eventsForDay);

  // The current-time bar only makes sense when viewing today.
  const isToday = isSameLocalDay(day, new Date());

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZoneName: "shortOffset",
  }).formatToParts(new Date());
  const gmtOffset = parts.find((part) => part.type === "timeZoneName")?.value;

  useEffect(() => {
    if (!isToday) return;
    currentTimeRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [isToday]);

  return (
    <div className="backdrop">
      <div className="top_section">
        <p className="timezone">{gmtOffset}</p>
        <div id="all_day_events" className="all_day_events">
          {allDayEvents.map((event) => (
            <div
              id={`event_${event.id}`}
              key={`event_${event.id}`}
              className="all_day_event"
            >
              <h3>{event.title}</h3>
            </div>
          ))}
        </div>
      </div>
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
          {isToday && (
            <div ref={currentTimeRef} style={getCurrentTimeBarStyles()} />
          )}
          {overlappingEvents.map((currentGroup, i) => (
            <div id={`group_${i}`} className="event_group">
              {currentGroup.map((event, eventIndex) => (
                <div
                  id={`event_${event.id}`}
                  key={`event_${event.id}`}
                  className="calendar-event"
                  style={getTimePositionStyles(
                    event.startTimeUTC,
                    event.endTimeUTC,
                    currentGroup.length,
                    eventIndex,
                  )}
                >
                  <h3>{event.title}</h3>
                  <p>
                    {getTimeRangeLabel(event.startTimeUTC, event.endTimeUTC)}
                  </p>
                  <p>{event.description}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CalendarDayView;
