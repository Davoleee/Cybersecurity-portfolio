// Text shown for each stage of the incident diagram.
const stages = {
  brute: {
    title: "Many failed sign-ins, close together",
    text: "An analyst looks for repeated failures against one account or from one source, then checks whether any attempt succeeded."
  },
  access: {
    title: "A sign-in succeeds",
    text: "A success right after a run of failures is a warning sign. The next questions are where it came from and what the account did afterwards."
  },
  beacon: {
    title: "A machine calls out on a schedule",
    text: "Connections to the same destination at regular intervals can point to command-and-control traffic and need a closer look."
  }
};

const buttons = document.querySelectorAll(".stages button");
const signals = document.querySelectorAll(".signal");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.stage;

    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    signals.forEach((s) => s.classList.toggle("active", s.dataset.stage === name));

    document.getElementById("stage-title").textContent = stages[name].title;
    document.getElementById("stage-text").textContent = stages[name].text;
  });
});

// Copy the email address, with a fallback message if the browser refuses.
document.getElementById("copy-email").addEventListener("click", async () => {
  const email = document.querySelector(".email").textContent.trim();
  const status = document.getElementById("copy-status");

  try {
    await navigator.clipboard.writeText(email);
    status.textContent = "Email address copied.";
  } catch {
    status.textContent = "Copying didn't work. Select the address above and copy it.";
  }
});
