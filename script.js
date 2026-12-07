console.log("✅ JavaScript is connected!");

// navbar changing size when scrolling
const navbar = document.getElementById("navbar");

document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.getElementById("navbar");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 600) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });
});



// cover images for projects page with text window opening below
document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".project-title");

    console.log(buttons.length);
    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const info = button.parentElement.nextElementSibling;
            document.querySelectorAll(".project-info").forEach(panel => {
                if (panel !== info) {
                    panel.classList.remove("open");
                }
            });
            info.classList.toggle("open");
            setTimeout(() => {
                info.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }, 500);
        });
    });
});



// scrolling projects slideshow on homepage
document.addEventListener('DOMContentLoaded', () => {

    const track = document.querySelector('.gallery-track');
    const previousButton = document.querySelector('.gallery-prev');
    const nextButton = document.querySelector('.gallery-next');

    if (!track || !previousButton || !nextButton) {
        return;
    }

    nextButton.addEventListener('click', () => {
        const maxScroll = track.scrollWidth - track.clientWidth;
        if (track.scrollLeft >= maxScroll - 5) {
            // loop back to image 1
            track.scrollTo({
                left: 0,
                behavior: 'smooth'
            });
        } else {
            // move to the next image
            track.scrollBy({
                left: track.clientWidth,
                behavior: 'smooth'
            });
        }
    });
    // and similarly for previous button
    previousButton.addEventListener('click', () => {
    if (track.scrollLeft <= 5) {
        track.scrollTo({
            left: track.scrollWidth - track.clientWidth,
            behavior: 'smooth'
        });
    } else {
        track.scrollBy({
            left: -track.clientWidth,
            behavior: 'smooth'
        });
    }
});
});



// current project content tabs (homepage)
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".content-panel");
const projectImage = document.getElementById("project-image");

// images associated with each tab
const projectImages = {
    overview: {
        src: "images/homepage-images/saturn-atm.jpg",
        alt: "Image of Saturns atmosphere",
        caption: "An image of Saturn's atmosphere, captured by NASA's Cassini spacecraft on October 30th, 2006."
    },
    process: {
        src: "images/homepage-images/earth-atm.png",
        alt: "Composition of Earths atmosphere",
        caption: "A breakdown of the chemical composition of Earths atmosphere at various distances above the surface."
    },
    results: {
        src: "images/homepage-images/atm-comp-vem.png",
        alt: "Atmospheric composition of Earth, Venus, and Mars",
        caption: "A comparison of the most prominent atmospheric composition of Venus, Earth, and Mars."
    }
};
// preload all project images
Object.values(projectImages).forEach(image => {
    const preloadImage = new Image();
    preloadImage.src = image.src;
});

tabs.forEach(tab => {
    tab.addEventListener("click", () => {

        // remove active state from all tabs
        tabs.forEach(tab => {
            tab.classList.remove("active");
        });
        // add active state to clicked tab
        tab.classList.add("active");
        // get the clicked panel
        const tabName = tab.dataset.tab;
        // hide all panels
        panels.forEach(panel => {
            panel.classList.remove("active");
        });
        // show selected panel
        document
            .getElementById(tabName)
            .classList.add("active");

        // update image and caption
        const newImage = projectImages[tabName];

        projectImage.src = newImage.src;
        projectImage.alt = newImage.alt;

        document.getElementById("image-caption").textContent =
            newImage.caption;

    });
});




