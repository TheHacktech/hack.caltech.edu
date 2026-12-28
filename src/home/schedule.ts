// The homepage and Vite's static HTML share these dates. Use local Pacific time
// with its UTC offset for the deadline, and calendar dates for the event.
export const eventStart = '2027-02-26';
export const eventEnd = '2027-02-28';
export const applicationDeadline = '2027-01-09T23:59:00-08:00';

const calendar = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });
export const eventDate = calendar.formatRange(new Date(eventStart), new Date(eventEnd))
  .replace(/\s*–\s*/, '–');

// The hero shows the month abbreviated and a dot before the year: "Feb 26–28 · 2027".
export const eventDateShort = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' })
  .formatRange(new Date(eventStart), new Date(eventEnd)).replace(/\s*–\s*/, '–').replace(', ', ' · ');

const deadline = new Date(applicationDeadline);
const pacific = { timeZone: 'America/Los_Angeles' };
const day = deadline.toLocaleDateString('en-US', { ...pacific, dateStyle: 'long' });
const time = deadline.toLocaleTimeString('en-US', { ...pacific, timeStyle: 'short' })
  .replace(/\s*AM/i, ' a.m.').replace(/\s*PM/i, ' p.m.');
export const deadlineLabel = `${day} at ${time} PT`;
