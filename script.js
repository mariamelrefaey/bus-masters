let buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("click", function () {

    let answer = this.parentElement.nextElementSibling;

    // toggle answer
    answer.classList.toggle("show");

    // rotate button
    this.classList.toggle("active");

  });
});