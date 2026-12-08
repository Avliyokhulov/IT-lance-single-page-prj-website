// questions section codes
const quesAccItems = document.querySelectorAll(".contentBx");

for(let i = 0; i<quesAccItems.length; i++){
    quesAccItems[i].addEventListener("click", function(){
        if(quesAccItems[i].classList.contains("active")){
            quesAccItems[i].classList.remove("active")
        }else {
            let activeNode = null;
            try{
                activeNode = document.querySelector(".contentBx.active");   
            }catch(msg){}

            quesAccItems[i].classList.add('active');
            if(activeNode){
                activeNode.classList.remove('active');
            }
        }
    });    
}

// howItWorks section carousel
const hiwTrack = document.querySelector('.hiw_track');
const hiwViewport = document.querySelector('.hiw_viewport');
const hiwSlides = document.querySelectorAll('.hiw_slide');
const dotsBox = document.querySelector('.dots');
const prevBtn = document.querySelector('.arrow-prev');
const nextBtn = document.querySelector('.arrow-next');

let current = 0;

hiwSlides.forEach((slide,i)=> {
    const hiwDot = document.createElement("button");
    hiwDot.className= "hiwDot";
    hiwDot.setAttribute('aria-label', 'Отзыв ' + (i + 1));
    hiwDot.addEventListener('click', () => goTo(i));
    dotsBox.appendChild(hiwDot);
});

const dots = document.querySelectorAll('.hiwDot');

function goTo(index){
    if(index < 0) index = hiwSlides.length - 1;
    if(index >= hiwSlides.length) index = 0;

    current = index;

    hiwTrack.style.transform = 'translateX(' + (-current * 100) + '%)';

    hiwSlides.forEach((s, i) => s.classList.toggle('active', i === current));
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
};

prevBtn.addEventListener('click', () => goTo(current - 1));
nextBtn.addEventListener('click', () => goTo(current + 1));

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
});
// 6. Telefonda barmoq bilan surish (swipe)
let startX = null;

hiwViewport.addEventListener('pointerdown', (e) => {
  startX = e.clientX;
});

hiwViewport.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const diff = e.clientX - startX;
    startX = null;
    if (Math.abs(diff) > 50) {
        goTo(diff < 0 ? current + 1 : current - 1); // chapga surdi → keyingisi
    }
});

goTo(0);