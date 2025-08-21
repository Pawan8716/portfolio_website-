const scriptURL =
  "https://script.google.com/macros/s/AKfycbxwWDktXdcHBeDYAVD9IWnr46QVrf_le4zApKFL7QguBDRKZi7ut5_AKAPwbJWbrcbATw/exec";

const form = document.forms["contact-form"];
const submitBtn = form.querySelector('input[type="submit"]');

form.addEventListener("submit", (e) => {
  e.preventDefault();

  submitBtn.disabled = true;
  submitBtn.value = "Sending...";

  fetch(scriptURL, { method: "POST", body: new FormData(form) })
    .then((response) => {
      alert("Thank you: Your response was submitted successfully.");
      form.reset();
      submitBtn.disabled = false;
      submitBtn.value = "Send Message";
    })
    .catch((error) => {
      alert("Error! " + error.message);
      submitBtn.disabled = false;
      submitBtn.value = "Send Message";
    });
});
