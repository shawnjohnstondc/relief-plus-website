// Set reviewedBy on each confirmed post. A clinical review can be documented
// without a known date, as with the original patient education collection.
export const johnstonReviewer = {
  name: "Shawn D. Johnston, D.C.",
  href: "/dr-shawn-johnston-dc",
} as const;

const centralDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Chicago",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const displayDate = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  year: "numeric",
  month: "long",
  day: "numeric",
});

const displayClock = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  hour: "numeric",
  minute: "2-digit",
  timeZoneName: "short",
});

// Keep the approval instant intact for <time>. Schema.org lastReviewed takes
// the clinic's calendar date, which can differ from the UTC date.
export function clinicalReviewTime(value: string) {
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);
  if (!dateOnly && !/(Z|[+-]\d{2}:\d{2})$/.test(value)) {
    throw new Error("A clinical review timestamp needs an explicit time zone");
  }
  const instant = new Date(dateOnly ? value + "T12:00:00Z" : value);
  return {
    date: centralDate.format(instant),
    label: displayDate.format(instant),
    clock: dateOnly ? undefined : displayClock.format(instant),
  };
}
