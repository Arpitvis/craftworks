// SLIDER
let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
  slides.forEach(slide => slide.classList.remove("active"));

  index++;
  if (index >= slides.length) {
    index = 0;
  }

  slides[index].classList.add("active");
}

setInterval(showSlide, 3000);


// SITE VISIT
document.getElementById("siteVisitBtn").onclick = function() {
  window.open("https://wa.me/919005617899?text=I want to book a free site visit", "_blank");
};


// SCROLL TO SERVICES
document.getElementById("viewAllBtn").onclick = function() {
  window.scrollTo({
    top: document.querySelector(".services").offsetTop,
    behavior: "smooth"
  });
};


// CALL NOW
document.getElementById("callBtn").onclick = function() {
  window.location.href = "tel:+919005617899";
};


// FEEDBACK FORM
document.getElementById("feedbackForm").onsubmit = function(e) {
  e.preventDefault();
  alert("Thanks for feedback!");
  this.reset();
};
