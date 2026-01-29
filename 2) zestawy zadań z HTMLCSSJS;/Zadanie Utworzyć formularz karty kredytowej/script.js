// Pomocnicze funkcje

function onlyDigits(value) {
  return value.replace(/\D/g, "");
}

function formatCardNumber(value) {
  const digits = onlyDigits(value).slice(0, 16);
  const groups = [];
  for (let i = 0; i < digits.length; i += 4) {
    groups.push(digits.substring(i, i + 4));
  }
  return groups.join(" ");
}

// Prosta detekcja typu karty na podstawie pierwszych cyfr
function detectCardType(number) {
  const digits = onlyDigits(number);
  if (/^4\d{0,15}$/.test(digits)) return "VISA";
  if (/^5[1-5]\d{0,14}$/.test(digits)) return "MasterCard";
  if (/^3[47]\d{0,13}$/.test(digits)) return "AMEX";
  if (/^6(?:011|5\d{2})\d{0,12}$/.test(digits)) return "Discover";
  return "CARD";
}

// Luhn algorithm
function isValidLuhn(number) {
  const digits = onlyDigits(number);
  if (digits.length < 13) return false;

  let sum = 0;
  let shouldDouble = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let d = parseInt(digits.charAt(i), 10);
    if (shouldDouble) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

function setupForm() {
  const numberInput = document.getElementById("card-number");
  const nameInput = document.getElementById("card-name");
  const monthSelect = document.getElementById("exp-month");
  const yearSelect = document.getElementById("exp-year");
  const cvvInput = document.getElementById("cvv");
  const form = document.getElementById("card-form");

  const numberDisplay = document.getElementById("card-number-display");
  const holderDisplay = document.getElementById("card-holder-display");
  const expiryDisplay = document.getElementById("card-expiry-display");
  const brandDisplay = document.getElementById("card-brand");

  const numberError = document.getElementById("card-number-error");
  const nameError = document.getElementById("card-name-error");
  const expError = document.getElementById("exp-error");
  const cvvError = document.getElementById("cvv-error");
  const formMessage = document.getElementById("form-message");

  // Uzupełnij miesiące i lata
  for (let m = 1; m <= 12; m++) {
    const option = document.createElement("option");
    option.value = String(m).padStart(2, "0");
    option.textContent = option.value;
    monthSelect.appendChild(option);
  }

  const now = new Date();
  const currentYear = now.getFullYear() % 100; // YY
  for (let y = 0; y < 15; y++) {
    const year = String(currentYear + y).padStart(2, "0");
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    yearSelect.appendChild(option);
  }

  // Formatowanie numeru karty na żywo + wykrywanie typu
  numberInput.addEventListener("input", () => {
    const caretPos = numberInput.selectionStart;
    const oldValue = numberInput.value;

    const formatted = formatCardNumber(oldValue);
    numberInput.value = formatted;

    // Aktualizacja podglądu
    numberDisplay.textContent =
      formatted || "#### #### #### ####";

    // Typ karty
    const type = detectCardType(formatted);
    brandDisplay.textContent = type;

    // Ustaw w miarę możliwości podobną pozycję kursora
    const diff = formatted.length - oldValue.length;
    numberInput.selectionEnd = Math.max(0, (caretPos || 0) + diff);
  });

  // Aktualizacja nazwy posiadacza
  nameInput.addEventListener("input", () => {
    const value = nameInput.value.trim().toUpperCase();
    holderDisplay.textContent = value || "AD SOYAD";
  });

  // Aktualizacja daty na karcie
  function updateExpiry() {
    const m = monthSelect.value;
    const y = yearSelect.value;
    if (m && y) {
      expiryDisplay.textContent = `${m}/${y}`;
    } else {
      expiryDisplay.textContent = "MM/YY";
    }
  }

  monthSelect.addEventListener("change", updateExpiry);
  yearSelect.addEventListener("change", updateExpiry);

  // Walidacja CVV (tylko cyfry)
  cvvInput.addEventListener("input", () => {
    cvvInput.value = onlyDigits(cvvInput.value).slice(0, 4);
  });

  // Sprawdzanie poprawności przy wysyłaniu
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // reset komunikatów
    [numberError, nameError, expError, cvvError].forEach((el) => {
      el.textContent = "";
    });
    [numberInput, nameInput, monthSelect, yearSelect, cvvInput].forEach(
      (el) => el.classList.remove("error-border")
    );
    formMessage.textContent = "";
    formMessage.className = "form-message";

    let isValid = true;

    // Numer karty
    const rawNumber = numberInput.value;
    const digits = onlyDigits(rawNumber);
    if (digits.length < 13 || digits.length > 16 || !isValidLuhn(rawNumber)) {
      isValid = false;
      numberError.textContent = "Niepoprawny numer karty.";
      numberInput.classList.add("error-border");
    }

    // Nazwa
    if (!nameInput.value.trim()) {
      isValid = false;
      nameError.textContent = "Podaj nazwisko posiadacza karty.";
      nameInput.classList.add("error-border");
    }

    // Data ważności
    if (!monthSelect.value || !yearSelect.value) {
      isValid = false;
      expError.textContent = "Wybierz miesiąc i rok.";
      monthSelect.classList.add("error-border");
      yearSelect.classList.add("error-border");
    } else {
      // sprawdzamy czy data nie jest w przeszłości
      const expMonth = parseInt(monthSelect.value, 10);
      const expYear = 2000 + parseInt(yearSelect.value, 10);
      const today = new Date();
      const lastDayOfMonth = new Date(expYear, expMonth, 0);
      if (lastDayOfMonth < today) {
        isValid = false;
        expError.textContent = "Karta jest już nieważna.";
        monthSelect.classList.add("error-border");
        yearSelect.classList.add("error-border");
      }
    }

    // CVV
    const cvvDigits = onlyDigits(cvvInput.value);
    if (cvvDigits.length < 3 || cvvDigits.length > 4) {
      isValid = false;
      cvvError.textContent = "CVV musi mieć 3–4 cyfry.";
      cvvInput.classList.add("error-border");
    }

    if (isValid) {
      formMessage.textContent = "Dane karty wyglądają poprawnie (demo).";
      formMessage.classList.add("form-message--success");
      // W prawdziwej aplikacji tutaj wysyłamy dane na serwer (https).
    } else {
      formMessage.textContent = "Sprawdź zaznaczone pola.";
      formMessage.classList.add("form-message--error");
    }
  });
}

document.addEventListener("DOMContentLoaded", setupForm);

