const monthLabel = document.getElementById("monthLabel");
const daysGrid = document.getElementById("daysGrid");
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");
const selectedDateLabel = document.getElementById("selectedDateLabel");
const todayLabel = document.getElementById("todayLabel");

const eventForm = document.getElementById("eventForm");
const eventTitleInput = document.getElementById("eventTitle");
const eventDescriptionInput = document.getElementById("eventDescription");
const addEventBtn = document.getElementById("addEventBtn");
const eventsList = document.getElementById("eventsList");

const MONTHS_PL = [
  "Styczeń",
  "Luty",
  "Marzec",
  "Kwiecień",
  "Maj",
  "Czerwiec",
  "Lipiec",
  "Sierpień",
  "Wrzesień",
  "Październik",
  "Listopad",
  "Grudzień",
];

let currentYear;
let currentMonth; // 0‑11
let selectedDateISO = null; // "YYYY-MM-DD"

// ---- Persistowanie wydarzeń w localStorage ----
const STORAGE_KEY = "interactiveCalendarEvents_v1";

function loadEvents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveEvents(events) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

let eventsByDate = loadEvents(); // { "2026-01-29": [ { id, title, description } ], ... }

// ---- Pomocnicze ----
function formatDateISO(year, monthIndex, day) {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

function getTodayInfo() {
  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth(),
    day: now.getDate(),
    iso: formatDateISO(now.getFullYear(), now.getMonth(), now.getDate()),
  };
}

function setFormEnabled(enabled) {
  if (enabled) {
    eventForm.classList.remove("disabled");
    eventTitleInput.disabled = false;
    eventDescriptionInput.disabled = false;
  } else {
    eventForm.classList.add("disabled");
    eventTitleInput.disabled = true;
    eventDescriptionInput.disabled = true;
    eventTitleInput.value = "";
    eventDescriptionInput.value = "";
  }
  toggleSubmitButton();
}

function toggleSubmitButton() {
  addEventBtn.disabled =
    !selectedDateISO || eventTitleInput.value.trim().length === 0;
}

// ---- Budowa kalendarza ----
function renderCalendar() {
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstWeekday = (firstDayOfMonth.getDay() + 6) % 7; // 0 = Monday

  const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();

  monthLabel.textContent = `${MONTHS_PL[currentMonth]} ${currentYear}`;
  daysGrid.innerHTML = "";

  // dni poprzedniego miesiąca (leading)
  for (let i = firstWeekday - 1; i >= 0; i--) {
    const dayNum = prevMonthDays - i;
    const date = new Date(currentYear, currentMonth - 1, dayNum);
    createDayCell(date, true);
  }

  // dni bieżącego miesiąca
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(currentYear, currentMonth, day);
    createDayCell(date, false);
  }

  // uzupełnienie końcówką następnego miesiąca, aby było 6 pełnych tygodni (42 komórki)
  const totalCells = daysGrid.children.length;
  const remaining = 42 - totalCells;
  for (let day = 1; day <= remaining; day++) {
    const date = new Date(currentYear, currentMonth + 1, day);
    createDayCell(date, true);
  }

  highlightSelectedDay();
}

function createDayCell(dateObj, isOutsideCurrentMonth) {
  const dayNumber = dateObj.getDate();
  const year = dateObj.getFullYear();
  const monthIndex = dateObj.getMonth();
  const iso = formatDateISO(year, monthIndex, dayNumber);

  const li = document.createElement("div");
  li.className = "day";
  if (isOutsideCurrentMonth) {
    li.classList.add("outside");
  }

  const today = getTodayInfo();
  if (
    year === today.year &&
    monthIndex === today.month &&
    dayNumber === today.day
  ) {
    li.classList.add("today");
  }

  const eventsForDay = eventsByDate[iso] || [];
  if (eventsForDay.length > 0) {
    li.classList.add("has-events");
  }

  li.dataset.dateIso = iso;

  const numberSpan = document.createElement("div");
  numberSpan.className = "day-number";
  numberSpan.textContent = dayNumber;
  li.appendChild(numberSpan);

  if (eventsForDay.length > 0) {
    const indicator = document.createElement("div");
    indicator.className = "day-events-indicator";
    indicator.textContent =
      eventsForDay.length === 1
        ? "1 wydarzenie"
        : `${eventsForDay.length} wydarzenia`;
    li.appendChild(indicator);
  }

  li.addEventListener("click", () => {
    selectedDateISO = iso;
    highlightSelectedDay();
    updateSelectedDateLabel();
    renderEventsForSelectedDate();
    setFormEnabled(true);
  });

  daysGrid.appendChild(li);
}

function highlightSelectedDay() {
  const dayCells = daysGrid.querySelectorAll(".day");
  dayCells.forEach((cell) => {
    cell.classList.toggle(
      "selected",
      selectedDateISO && cell.dataset.dateIso === selectedDateISO
    );
  });
}

function updateSelectedDateLabel() {
  if (!selectedDateISO) {
    selectedDateLabel.textContent = "Wybierz dzień w kalendarzu";
    return;
  }

  const [yearStr, monthStr, dayStr] = selectedDateISO.split("-");
  const year = Number(yearStr);
  const monthIndex = Number(monthStr) - 1;
  const day = Number(dayStr);

  selectedDateLabel.textContent = `Wydarzenia dla: ${day} ${
    MONTHS_PL[monthIndex]
  } ${year}`;
}

function renderEventsForSelectedDate() {
  eventsList.innerHTML = "";

  if (!selectedDateISO) {
    const li = document.createElement("li");
    li.className = "empty-info";
    li.textContent = "Najpierw wybierz dzień w kalendarzu.";
    eventsList.appendChild(li);
    return;
  }

  const events = eventsByDate[selectedDateISO] || [];

  if (events.length === 0) {
    const li = document.createElement("li");
    li.className = "empty-info";
    li.textContent = "Brak wydarzeń dla tej daty.";
    eventsList.appendChild(li);
    return;
  }

  events.forEach((event) => {
    const li = document.createElement("li");
    li.className = "event-item";

    const main = document.createElement("div");
    main.className = "event-main";

    const titleEl = document.createElement("div");
    titleEl.className = "event-title";
    titleEl.textContent = event.title;
    main.appendChild(titleEl);

    if (event.description) {
      const descEl = document.createElement("div");
      descEl.className = "event-description";
      descEl.textContent = event.description;
      main.appendChild(descEl);
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "event-delete-btn";
    deleteBtn.innerHTML = "&times;";
    deleteBtn.title = "Usuń wydarzenie";
    deleteBtn.addEventListener("click", () => {
      deleteEvent(selectedDateISO, event.id);
    });

    li.appendChild(main);
    li.appendChild(deleteBtn);
    eventsList.appendChild(li);
  });
}

function deleteEvent(dateIso, eventId) {
  const events = eventsByDate[dateIso] || [];
  eventsByDate[dateIso] = events.filter((ev) => ev.id !== eventId);
  if (eventsByDate[dateIso].length === 0) {
    delete eventsByDate[dateIso];
  }
  saveEvents(eventsByDate);
  renderCalendar();
  renderEventsForSelectedDate();
}

// ---- Obsługa formularza ----
eventForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!selectedDateISO) return;

  const title = eventTitleInput.value.trim();
  if (!title) return;

  const description = eventDescriptionInput.value.trim();

  const newEvent = {
    id: Date.now().toString(),
    title,
    description,
  };

  if (!eventsByDate[selectedDateISO]) {
    eventsByDate[selectedDateISO] = [];
  }
  eventsByDate[selectedDateISO].push(newEvent);
  saveEvents(eventsByDate);

  eventTitleInput.value = "";
  eventDescriptionInput.value = "";
  toggleSubmitButton();

  renderCalendar();
  renderEventsForSelectedDate();
});

eventTitleInput.addEventListener("input", toggleSubmitButton);

// ---- Nawigacja po miesiącach ----
prevMonthBtn.addEventListener("click", () => {
  if (currentMonth === 0) {
    currentMonth = 11;
    currentYear -= 1;
  } else {
    currentMonth -= 1;
  }
  renderCalendar();
});

nextMonthBtn.addEventListener("click", () => {
  if (currentMonth === 11) {
    currentMonth = 0;
    currentYear += 1;
  } else {
    currentMonth += 1;
  }
  renderCalendar();
});

// ---- Inicjalizacja ----
function init() {
  const today = getTodayInfo();
  currentYear = today.year;
  currentMonth = today.month;

  todayLabel.textContent = `Dzisiaj: ${today.day} ${
    MONTHS_PL[today.month]
  } ${today.year}`;

  selectedDateISO = today.iso;
  updateSelectedDateLabel();
  setFormEnabled(true);

  renderCalendar();
  renderEventsForSelectedDate();
}

document.addEventListener("DOMContentLoaded", init);

