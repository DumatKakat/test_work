// const sliderBlock = document.querySelector('.slider-block');
const slides = document.querySelectorAll('.slide');
const slideActive = 'slide-active';
const butActive = 'active';
const controlBut = document.querySelectorAll('.button-radio');
const slideCount = slides.length


function updateSlider(currentSlide) {
    slides.forEach((slide, index) => {
        if (index === currentSlide) {
            slide.classList.add(slideActive)
        } else {
            slide.classList.remove(slideActive)
        }
    })

    controlBut.forEach((button, index) => {
        if (index === currentSlide) {
            button.classList.add(butActive)
        } else {
            button.classList.remove(butActive)
        }
    })
}

controlBut.forEach((button, index) => {
    button.addEventListener('click', () => {
        if (index < slideCount) {
            // currentSlide = index
            updateSlider(index)
        }
    })
})


const accordions = document.querySelectorAll('.accordion')
const accordionActive = 'accordion-active';
const accordionBut = document.querySelectorAll('.accordion-but');

function updateAccordion(currentAccordion) {
    accordions.forEach((accordion, index) => {
        if (index === currentAccordion) {
            if (accordion.className.includes(accordionActive)) {
                accordion.classList.remove(accordionActive);
            } else {
                accordion.classList.add(accordionActive);
            }
        } else {
            accordion.classList.remove(accordionActive);
        }
    })
}

accordionBut.forEach((but, index) => {
    but.addEventListener('click', () => {
        updateAccordion(index)
    })
})