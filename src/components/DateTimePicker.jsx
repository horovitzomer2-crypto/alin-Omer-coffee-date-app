import { useMemo } from "react";
import { HandDrawnCalendar, HandDrawnClock } from "./illustrations/HandDrawnElements";

function toDateInputValue(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function getNextSevenDays(from = new Date()) {
  const start = new Date(from);
  start.setHours(12, 0, 0, 0);
  const days = [];

  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    days.push({
      value: toDateInputValue(d),
      label: d.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
      dayName: d.toLocaleDateString("en-US", { weekday: "long" }),
    });
  }

  return days;
}

function formatDayName(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", { weekday: "long" });
}

function formatDisplayDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatDisplayTime(timeStr) {
  if (!timeStr) return "";
  const [h, m] = timeStr.split(":").map(Number);
  if (Number.isNaN(h)) return "";
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, "0")} ${period}`;
}

export function formatOptionLine(opt, index) {
  if (!opt.date || !opt.time) return null;
  return `Option ${index + 1}: ${formatDayName(opt.date)}, ${formatDisplayDate(opt.date)} at ${formatDisplayTime(opt.time)}`;
}

export function formatScheduleSummary(options) {
  return options
    .map((opt, i) => formatOptionLine(opt, i))
    .filter(Boolean)
    .join("\n");
}

export function DateTimePicker({ options, setOptions, availableDays }) {
  const dayLabels = useMemo(() => {
    const map = {};
    availableDays.forEach((d) => {
      map[d.value] = d.dayName;
    });
    return map;
  }, [availableDays]);

  const updateOption = (index, field, value) => {
    setOptions((prev) =>
      prev.map((opt, i) => (i === index ? { ...opt, [field]: value } : opt))
    );
  };

  return (
    <div className="datetime-section">
      <p className="datetime-label">Pick at least one option in the next 7 days (up to 3)</p>
      <div className="schedule-options">
        {options.map((opt, index) => (
          <div key={index} className="schedule-option">
            <p className="schedule-option-title">
              Option {index + 1}
              {index > 0 && <span className="optional-tag"> optional</span>}
            </p>
            <div className="datetime-fields">
              <label className="datetime-field">
                <span className="field-label">
                  <HandDrawnCalendar size={18} /> Date
                </span>
                <select
                  value={opt.date}
                  onChange={(e) => updateOption(index, "date", e.target.value)}
                  className="datetime-input datetime-select"
                >
                  <option value="">Choose a day</option>
                  {availableDays.map((d) => (
                    <option key={d.value} value={d.value}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="datetime-field">
                <span className="field-label">Day</span>
                <span className="day-display">{opt.date ? dayLabels[opt.date] || formatDayName(opt.date) : "—"}</span>
              </label>

              <label className="datetime-field">
                <span className="field-label">
                  <HandDrawnClock size={18} /> Time
                </span>
                <input
                  type="time"
                  value={opt.time}
                  onChange={(e) => updateOption(index, "time", e.target.value)}
                  className="datetime-input"
                />
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
