
//News and Events
const scrollBox = document.getElementById("scrollBox");
const scrollContent = document.getElementById("scrollContent");

const clone = scrollContent.cloneNode(true);
scrollBox.appendChild(clone);

let scrollSpeed = 1;
let interval = 30;
let paused = false;

function scrollStep() {
  if (!paused) {
    scrollBox.scrollTop += scrollSpeed;
    if (scrollBox.scrollTop >= scrollContent.scrollHeight) {
      paused = true;
      setTimeout(() => {
        scrollBox.scrollTop = 0;
        paused = false;
      }, 1500);
    }
  }
}

let scrollInterval = setInterval(scrollStep, interval);

scrollBox.addEventListener("mouseenter", () => clearInterval(scrollInterval));
scrollBox.addEventListener("mouseleave", () => {
  scrollInterval = setInterval(scrollStep, interval);
});


//College status
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".stat-number");

  counters.forEach(counter => {
    const target = +counter.getAttribute("data-count");
    const suffix = counter.getAttribute("data-suffix") || "";
    let count = 0;
    const increment = Math.ceil(target / 60);

    const update = () => {
      count += increment;
      if (count < target) {
        counter.innerText = count + suffix;
        setTimeout(update, 20);
      } else {
        counter.innerText = target + suffix;
      }
    };

    update();
  });
});



const cards = document.querySelectorAll('.feature-card');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  cards.forEach(card => observer.observe(card));





  document.querySelectorAll(".accordion-header").forEach(header => {
    header.addEventListener("click", () => {
        const item = header.parentElement;
        const openItem = document.querySelector(".accordion-item.active");

        if (openItem && openItem !== item) {
            openItem.classList.remove("active");
        }
        item.classList.toggle("active");
    });
});