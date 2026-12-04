document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("regForm");
  const commentsInput = document.getElementById("comments");
  const charCounter = document.getElementById("charCounter");
  const confirmBox = document.getElementById("confirmationBox");

  // Live character counter for comments
  commentsInput.addEventListener("input", () => {
    const len = commentsInput.value.length;
    charCounter.textContent = `${len} / 200 characters`;
  });

  // Reset handler clears everything
  form.addEventListener("reset", () => {
    clearErrors();
    confirmBox.style.display = "none";
    charCounter.textContent = "0 / 200 characters";
  });

  // Submit validation handler
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Prevent page reload
    clearErrors();

    let isValid = true;

    // 1. Full Name validation (not empty, not just spaces)
    const nameVal = document.getElementById("fullName").value.trim();
    if (nameVal === "") {
      document.getElementById("nameError").textContent =
        "Full name is required and cannot be only spaces.";
      isValid = false;
    }

    // 2. Email format validation with regex
    const emailVal = document.getElementById("email").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailVal === "" || !emailRegex.test(emailVal)) {
      document.getElementById("emailError").textContent =
        "Please enter a valid email address.";
      isValid = false;
    }

    // 3. Age validation (16 to 65 inclusive)
    const ageVal = parseInt(document.getElementById("age").value, 10);
    if (isNaN(ageVal) || ageVal < 16 || ageVal > 65) {
      document.getElementById("ageError").textContent =
        "Age must be a number between 16 and 65.";
      isValid = false;
    }

    // 4. Preferred Date validation (not past date)
    const dateVal = document.getElementById("prefDate").value;
    if (!dateVal) {
      document.getElementById("dateError").textContent =
        "Please select a preferred date.";
      isValid = false;
    } else {
      const selectedDate = new Date(dateVal);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        document.getElementById("dateError").textContent =
          "Date cannot be in the past.";
        isValid = false;
      }
    }

    // 5. Track dropdown selection
    const trackVal = document.getElementById("trackSelect").value;
    if (trackVal === "") {
      document.getElementById("trackError").textContent =
        "Please select a training track.";
      isValid = false;
    }

    // 6. Checkbox group validation (at least one slot)
    const slots = document.querySelectorAll('input[name="slot"]:checked');
    if (slots.length === 0) {
      document.getElementById("slotError").textContent =
        "Please select at least one batch timing slot.";
      isValid = false;
    }

    // Confirmation Summary
    if (isValid) {
      const selectedMode = document.querySelector(
        'input[name="mode"]:checked',
      ).value;
      const selectedSlots = Array.from(slots)
        .map((s) => s.value)
        .join(", ");

      const confirmText = `Thank you, ${nameVal}! Your registration for ${trackVal} (${selectedMode} - ${selectedSlots}) starting on ${dateVal} has been recorded. A confirmation email has been dispatched to ${emailVal}.`;

      // Strict security: use textContent, never innerHTML for user inputs
      document.getElementById("confirmDetails").textContent = confirmText;
      confirmBox.style.display = "block";
    }
  });

  function clearErrors() {
    const errorElements = document.querySelectorAll(".error-msg");
    errorElements.forEach((el) => (el.textContent = ""));
  }
});
