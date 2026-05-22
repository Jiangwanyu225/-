const centerleft = document.querySelector('.centerleft');
const centerimg = document.querySelector('.centerimg');
const dots = document.querySelectorAll('.centerimg-dots .dot');
const btnLeft = document.querySelector('.botton-left');
const btnRight = document.querySelector('.botton-right');
const centerimgtext = document.getElementById('centerimgtext');

const carouselConfig = [
    { text: "刘欢零点献唱经典！B站跨年晚会全程回顾", bgColor: "#10082eff"},
    { text: "DNF《敬勇士》MV正式上线!", bgColor: "#5e1414ff" },
    { text: "德芙祝你 小事多「芙」年年得福", bgColor: "#9e0b0bff"},
    { text: "石火之战，终迎定局！", bgColor: "#505050ff"},
    { text: "改编自大仲马原著，四人护卫法兰西", bgColor: "#444444"},
    { text: "英国贵族庄园的谢幕盛宴", bgColor: "#645d18ff" },
    { text: "鹅鸭杀手游公测开启！", bgColor: "#0d2f3f79" }
];

const imgWidth = 600; // 图片宽度
const realImgCount = 7; // 真实图片数量
let currentIndex = 1; // 当前显示的图片索引
let timer = null;

updateTextAndBg(0);

function autoPlay() {
    timer = setInterval(() => {
        btnRight.click();
        updateTextAndBg(currentIndex - 1);
    }, 5000);
}

autoPlay();

centerleft.addEventListener('mouseenter', () => clearInterval(timer));
centerleft.addEventListener('mouseleave', () => autoPlay());

function changeCarousel(index) {
    centerimg.style.transition = 'left 0.5s ease';
    centerimg.style.left = `-${imgWidth * index}px`;
    updateDots(index);
    let configIndex = index === 0 ? realImgCount - 1 : index === realImgCount + 1 ? 0 : index - 1;
    updateTextAndBg(configIndex);
}

function updateDots(index) {
    let dotIndex = index;
    if (index === 0) dotIndex = realImgCount - 1;
    else if (index === realImgCount + 1) dotIndex = 0;
    else dotIndex = index - 1;
    
    dots.forEach(dot => dot.classList.remove('active'));
    dots[dotIndex].classList.add('active');
}

function updateTextAndBg(configIndex) {
    centerimgtext.textContent = carouselConfig[configIndex].text;
    centerleft.style.backgroundColor = carouselConfig[configIndex].bgColor;
}

centerimg.addEventListener('transitionend', () => {
    if (currentIndex === 0) {
        centerimg.style.transition = 'none';
        currentIndex = realImgCount;
        centerimg.style.left = `-${imgWidth * currentIndex}px`;
    } else if (currentIndex === realImgCount + 1) {
        centerimg.style.transition = 'none';
        currentIndex = 1;
        centerimg.style.left = `-${imgWidth * currentIndex}px`;
    }
});

btnRight.addEventListener('click', () => {
    currentIndex++;
    changeCarousel(currentIndex);
});

btnLeft.addEventListener('click', () => {
    currentIndex--;
    changeCarousel(currentIndex);
});

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentIndex = index + 1;
        changeCarousel(currentIndex);
        updateTextAndBg(index);
    });
});