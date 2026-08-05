let buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("click", function () {

    let answer = this.parentElement.nextElementSibling;

    if (answer.style.maxHeight) {
      answer.style.maxHeight = null;
      answer.classList.remove("show");
    } else {
      answer.classList.add("show");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }

    this.classList.toggle("active");

  });
});