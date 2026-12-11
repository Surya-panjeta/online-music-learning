const quiz = document.querySelector("#quiz");
if (quiz) {
  quiz.addEventListener("submit", (event) => {
    event.preventDefault();
    const answer = new FormData(quiz).get("beat");
    document.querySelector("#quiz-result").textContent = answer === "two"
      ? "Correct. Clap on counts two and four."
      : "Try again. Count aloud and listen for the second and fourth beats.";
  });
}

const contact = document.querySelector("#contact");
if (contact) {
  const emailLink = document.querySelector("#open-email");
  contact.querySelector("button").disabled = false;
  contact.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#name");
    const message = document.querySelector("#message");
    const result = document.querySelector("#contact-result");
    if (name.value.trim() === "") {
      result.textContent = "Enter your name before checking the enquiry.";
      name.focus();
      return;
    }
    if (message.value.trim().length < 10) {
      result.textContent = "Enter a message with at least 10 characters.";
      message.focus();
      return;
    }
    const address = document.querySelector("#email").value.trim();
    const body = "Name: " + name.value.trim() + "\nEmail: " + address + "\n\n" + message.value.trim();
    emailLink.href = "mailto:12202892@students.koi.edu.au?subject=Music%20lesson%20enquiry&body=" + encodeURIComponent(body);
    emailLink.hidden = false;
    result.textContent = "Your email draft is ready. Open it in your email app to send it.";
  });
  contact.addEventListener("input", () => {
    emailLink.hidden = true;
    emailLink.removeAttribute("href");
    document.querySelector("#contact-result").textContent = "";
  });
}

const preview = document.querySelector("#preview");
if (preview && typeof preview.showModal === "function") {
  let trigger;
  document.querySelectorAll(".zoom").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      trigger = link;
      const previewImage = document.querySelector("#preview-image");
      const thumbnail = link.querySelector("img");
      previewImage.src = link.href;
      previewImage.alt = thumbnail.alt;
      previewImage.width = thumbnail.width;
      previewImage.height = thumbnail.height;
      preview.showModal();
    });
  });
  preview.addEventListener("close", () => trigger.focus());
}


const lessonVideo = document.querySelector(".lesson-video");
if (lessonVideo && (location.protocol === "http:" || location.protocol === "https:")) {
  lessonVideo.src = lessonVideo.dataset.video;
  lessonVideo.hidden = false;
}

if (lessonVideo && location.protocol === "file:") {
  document.querySelector(".video-note").hidden = false;
}
