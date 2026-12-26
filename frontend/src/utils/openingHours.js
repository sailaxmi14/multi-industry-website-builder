// Opening hours are saved as one entry per open day:
//   { day: "mon", open: "09:00", close: "18:00" }
// A missing day is closed. The same opening and closing time means 24 hours,
// and closing before opening means after midnight (18:00 to 01:00).
export const weekDays = [
  ["mon", "Monday"], ["tue", "Tuesday"], ["wed", "Wednesday"],
  ["thu", "Thursday"], ["fri", "Friday"], ["sat", "Saturday"],
  ["sun", "Sunday"]
];

const shortName = (index) => weekDays[index][1].slice(0, 3);

const toMinutes = (time) => {
  const [hours, minutes] = time.split(":").map(Number);

  return hours * 60 + minutes;
};

// "18:00" → "6 pm", "09:30" → "9:30 am"
export const formatTime = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours < 12 ? "am" : "pm";
  const hour = hours % 12 || 12;

  return `${hour}${minutes ? `:${String(minutes).padStart(2, "0")}` : ""} ${suffix}`;
};

const describe = (entry) => {
  if (!entry) return "Closed";
  if (entry.open === entry.close) return "Open 24 hours";

  return `${formatTime(entry.open)} – ${formatTime(entry.close)}`;
};

// Joins neighbouring days with the same hours:
//   [{ days: "Mon – Fri", time: "9 am – 6 pm" }, { days: "Sat", … }]
export const groupHours = (hours = []) => {
  if (!hours.length) return [];

  const groups = [];

  weekDays.forEach(([key], index) => {
    const time = describe(hours.find((entry) => entry.day === key));
    const last = groups.at(-1);

    if (last?.time === time) last.end = index;
    else groups.push({ start: index, end: index, time });
  });

  return groups.map(({ start, end, time }) => ({
    days: start === 0 && end === 6
      ? "Every day"
      : start === end
        ? shortName(start)
        : `${shortName(start)} – ${shortName(end)}`,
    time
  }));
};

// Weekday (0 = Monday) and minutes since midnight in India
const indiaNow = (now) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(now);

  const value = (type) => parts.find((part) => part.type === type).value;

  return {
    day: weekDays.findIndex(([, name]) => name.startsWith(value("weekday"))),
    minutes: Number(value("hour")) * 60 + Number(value("minute"))
  };
};

// { isOpen: true, text: "Open now, until 6 pm" }, or null without hours
export const openStatus = (hours = [], now = new Date()) => {
  if (!hours.length) return null;

  const { day, minutes } = indiaNow(now);
  const entryFor = (index) =>
    hours.find((entry) => entry.day === weekDays[(index + 7) % 7][0]);

  const today = entryFor(day);
  const yesterday = entryFor(day - 1);

  if (yesterday && yesterday.open !== yesterday.close) {
    const close = toMinutes(yesterday.close);

    if (close < toMinutes(yesterday.open) && minutes < close) {
      return { isOpen: true, text: `Open now, until ${formatTime(yesterday.close)}` };
    }
  }

  if (today) {
    const open = toMinutes(today.open);
    const close = toMinutes(today.close);

    if (open === close) return { isOpen: true, text: "Open 24 hours" };

    if (minutes >= open && (minutes < close || close < open)) {
      return { isOpen: true, text: `Open now, until ${formatTime(today.close)}` };
    }

    if (minutes < open) {
      return { isOpen: false, text: `Opens at ${formatTime(today.open)}` };
    }
  }

  for (let ahead = 1; ahead <= 7; ahead++) {
    const next = entryFor(day + ahead);

    if (next) {
      const name = ahead === 1 ? "tomorrow" : shortName((day + ahead) % 7);

      return {
        isOpen: false,
        text: `Closed, opens ${name} at ${formatTime(next.open)}`
      };
    }
  }

  return null;
};
