import { MONTHS } from "../utils/constants";

// Helper function to detect if a news item is a weekend summary
export function isWeekendSummary(newsItem) {
  if (newsItem.title) {
    return newsItem.title.toLowerCase().includes("cap de setmana");
  }

  if (newsItem.start?.dateTime && newsItem.end?.dateTime) {
    const startDate = new Date(newsItem.start.dateTime);
    const endDate = new Date(newsItem.end.dateTime);
    const daysDiff = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
    return daysDiff <= 3;
  }

  return false;
}

// Helper function to format the summary period in Catalan
export function formatSummaryPeriod(newsItem) {
  const isWeekend = isWeekendSummary(newsItem);
  const prefix = isWeekend ? "Cap de setmana del" : "Setmana del";

  if (newsItem.formattedStart) {
    return `${prefix} ${newsItem.formattedStart}`;
  }

  if (newsItem.start?.dateTime) {
    const startDate = new Date(newsItem.start.dateTime);
    const startDay = startDate.getDate();
    return `${prefix} ${startDay}`;
  }

  return isWeekend ? "Cap de setmana" : "Setmana";
}

// Helper function to format a date for display
export function formatDateForDisplay(dateStr) {
  if (!dateStr) return "";

  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("ca-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch (error) {
    console.error("Error formatting date:", error);
    return "";
  }
}