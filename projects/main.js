let tracks_container = document.querySelector(".tracks-container");

let tracks_arr = [
    { name: "SOFTWARE TRACK", img: "./images/software.png" },
    { name: "EMBEDDED SYSTEM TRACK", img: "./images/embedded-systems.png" },
    { name: "ARCHITECTURE TRACK", img: "./images/architecture.png" },
    { name: "MECHANICAL TRACK", img: "./images/mechanical-engineering.png" },
    // { name: "JOUNIOR TRACK", img: "./images/junior-software-engineer.png" },
    { name: "GRADUATION TRACK", img: "./images/graduation-project.png" },
    { name: "ROBOTICS TRACK", img: "./images/robotics.png" }
];

tracks_container.innerHTML = tracks_arr.map(track => {
    return `
    <div class="track" data-track="${track.name}">
        <img src="${track.img}" alt="${track.name}">
        <h3>${track.name}</h3>
    </div>
    `

}).join("");



document.querySelectorAll(".track").forEach(card=>{
    card.addEventListener("click",function(){
        const name = this.dataset.track;
        window.location.href = `./tracks/track.html?name=${encodeURIComponent(name)}`;
    });
});


function openTrack(name){
    window.location.href = `./tracks/track.html?name=${encodeURIComponent(name)}`;
}  