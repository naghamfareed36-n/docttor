// =============================
// Reveal sections on scroll
// =============================
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      el.classList.add("active");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);

// =============================
// Skills progress bars animation
// =============================
function animateSkills() {
  document.querySelectorAll(".progress span").forEach(span => {
    span.style.width = span.style.width || span.getAttribute("data-width");
  });
}
window.addEventListener("scroll", () => {
  const skillsSection = document.querySelector("#skills");
  if(skillsSection.getBoundingClientRect().top < window.innerHeight - 100){
    animateSkills();
  }
});

// =============================
// Smooth scroll to section
// =============================
function scrollToSection(id){
  document.getElementById(id).scrollIntoView({behavior:'smooth'});
}

// =============================
// Optional: Typing animation for name in Hero
// =============================
const nameElement = document.querySelector(".hero h1");
const fullName = "Dr. Anas Allam";
let index = 0;

function typeName() {
  if(index <= fullName.length){
    nameElement.textContent = fullName.slice(0,index);
    index++;
    setTimeout(typeName, 150);
  }
}
window.addEventListener("load", typeName);