

let btn = document.querySelector("#menu-btn");
let btn2 = document.querySelector("#menu-btn2");

let nav = document.querySelector("nav");

btn.addEventListener("click", () =>{
    nav.classList.toggle("left-[0]");
    btn2.classList.toggle("hidden");
    btn.classList.toggle("hidden");
    
});

btn2.addEventListener("click", () =>{
    nav.classList.toggle("left-[0]");
    btn2.classList.toggle("hidden");
    btn.classList.toggle("hidden");
});   


  const slider = document.getElementById("testimonialSlider");
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");

  let index = 0;
  const totalSlides = slider.children.length;

  function updateSlider() {
    slider.style.transform = `translateX(-${index * 100}%)`;
  }

  nextBtn.addEventListener("click", () => {
    index = (index + 1) % totalSlides;
    updateSlider();
  });

  prevBtn.addEventListener("click", () => {
    index = (index - 1 + totalSlides) % totalSlides;
    updateSlider();
  });

  // Auto Slide (optional)
  setInterval(() => {
    index = (index + 1) % totalSlides;
    updateSlider();
  }, 5000); // 5 seconds

