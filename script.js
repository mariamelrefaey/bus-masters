let buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("click", function () {

    let answer = this.parentElement.nextElementSibling;

      answer.classList.toggle("show");

    this.classList.toggle("active");

  });
});