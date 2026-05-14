document.querySelectorAll(".carousel-wrapper").forEach(wrapper => {

const track = wrapper.querySelector(".carousel-track");
const left = wrapper.querySelector(".arrow-left");
const right = wrapper.querySelector(".arrow-right");

let position = 0;

function getCardWidth(){
return wrapper.querySelector(".carousel-card").offsetWidth;
}

left.onclick = () => {

position += getCardWidth();

position = Math.min(position,0);

track.style.transform = `translateX(${position}px)`;

}

right.onclick = () => {

const maxMove = track.scrollWidth - wrapper.offsetWidth;

position -= getCardWidth();

position = Math.max(position,-maxMove);

track.style.transform = `translateX(${position}px)`;

}

});