(() => {
  const form = document.getElementById("projectForm");
  const formAlert = document.getElementById("formAlert");
  const timeline = document.getElementById("timeline");
  const message = document.getElementById("message");

  if (!form) return;

  const setTimelineValidation = () => {
    const value = Number(timeline.value);
    if (timeline.value === "") {
      timeline.setCustomValidity("Please enter a timeline.");
    } else if (value < 1 || value > 24) {
      timeline.setCustomValidity("Timeline must be between 1 and 24 weeks.");
    } else {
      timeline.setCustomValidity("");
    }
  };

  const setMessageValidation = () => {
    if (message.value.trim().length < 15) {
      message.setCustomValidity("Please enter at least 15 characters.");
    } else {
      message.setCustomValidity("");
    }
  };

  timeline.addEventListener("input", () => {
    setTimelineValidation();
    timeline.reportValidity();
  });

  message.addEventListener("input", () => {
    setMessageValidation();
    message.reportValidity();
  });

  form.addEventListener("submit", (event) => {
    setTimelineValidation();
    setMessageValidation();

    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
      formAlert.classList.add("d-none");
    } else {
      event.preventDefault();
      formAlert.classList.remove("d-none");
    }

    form.classList.add("was-validated");
  });

  form.addEventListener("reset", () => {
    window.setTimeout(() => {
      form.classList.remove("was-validated");
      formAlert.classList.add("d-none");
    }, 0);
  });
})();
