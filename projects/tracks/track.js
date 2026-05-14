const params = new URLSearchParams(window.location.search);
const trackName = params.get("name");
console.log("Full URL:", window.location.href);
console.log("Track from URL:", trackName);
if (!trackName) {
    container.innerHTML = "<h2>No Track Selected</h2>";
    throw new Error("Track name missing in URL");
}
document.getElementById("track-title").innerText = trackName + " Projects";

const container = document.querySelector(".projects-container");

/* dummy data */

const projects = [

    {
        track: "SOFTWARE TRACK",
        name: "Social Media App",
        desc: "A platform where users can share posts, like, and interact with others.",
        img: "../images/Media App.jpg",
        youtube: "https://youtu.be/anwGBwQcxsg?si=A96zMlcJri15zs4Q"
    },

    {
        track: "SOFTWARE TRACK",
        name: "Convo Space & Tasky",
        desc: "A communication and task management app for teams.",
        img: "../images/tasky.jpg",
        youtube: "https://youtu.be/gbVV52RJdJE?si=NJ5lSYoyKqWNSY8U"
    },


    {
        track: "SOFTWARE TRACK",
        name: "AI Study Partner",
        desc: "An AI-powered assistant to help students study smarter.",
        img: "../images/AI study.jpg",
        youtube: "https://youtu.be/3m_yrfs47wU?si=g3gCN7kTS7wCn-D0"
    },

    {
        track: "SOFTWARE TRACK",
        name: "Herfa",
        desc: "A platform connecting skilled workers with clients.",
        img: "../images/herfa.jpg",
        youtube: "https://youtu.be/IhKzxrSR2Xc?si=TFQZXr2opzUvlFUJ"
    },

    {
        track: "SOFTWARE TRACK",
        name: "Face Syrnco",
        desc: "Face recognition system for authentication and tracking.",
        img: "../images/face.jpg",
        youtube: "https://youtu.be/9kM4pGvcaKQ?si=6vIcnkbu0y-dLxnv"
    },


    {
        track: "SOFTWARE TRACK",
        name: "Clean Game",
        desc: "A fun interactive game focused on cleaning and environment awareness.",
        img: "../images/clean game.jpg",
        youtube: "https://youtu.be/kG7bh09LqTI?si=p2Y8DlKI3PV8evBq"
    },




    {
  track: "EMBEDDED SYSTEM TRACK",
  name: "Smart Home",
  desc: "A smart home system to control lights and devices remotely.",
  img: "../images/smart home.jpg",
  youtube: "https://youtu.be/N3rv4L6nWlw?si=Of4cWesjEdgVO9LM"
},
{
  track: "EMBEDDED SYSTEM TRACK",
  name: "Vending Machine",
  desc: "An automated vending machine system using embedded control.",
  img: "../images/Vending machine.jpg",
  youtube: "https://youtu.be/5wihO0uUr8k?si=Fhb9zpPkkSv2gxEL"
},
{
  track: "EMBEDDED SYSTEM TRACK",
  name: "Smart Vacuum",
  desc: "An automated vacuum cleaner that navigates and cleans floors.",
  img: "../images/smart vacuum.jpg",
  youtube: "https://youtu.be/MCrNZTOCRS8?si=H8ce6R1KE2x2raAn"
},
{
  track: "EMBEDDED SYSTEM TRACK",
  name: "Safe Heart",
  desc: "A health monitoring system for detecting heart conditions.",
  img: "../images/safe heart.jpg",
  youtube: "https://youtu.be/hESgBbUPCAo?si=h36gLAwT9UbXfwmm"
},
{
  track: "EMBEDDED SYSTEM TRACK",
  name: "PIR Motion Sensor",
  desc: "A motion detection system using PIR sensors for security.",
  img: "../images/PIR Motion Sensor.jpg",
  youtube: "https://youtu.be/GCwlLoS2Ygk?si=E6YF5mNZEgIbkrqg"
},
{
  track: "EMBEDDED SYSTEM TRACK",
  name: "Hand Gesture",
  desc: "A system to control devices using hand gestures.",
  img: "../images/Hand Gesture.jpg",
  youtube: "https://youtu.be/y_QIb-k8m6o?si=9fuGKTQRENB2U0Mx"
},



{
  track: "ARCHITECTURE TRACK",
  name: "Pearl & Tori Tower",
  desc: "A modern high-rise tower design with advanced architectural concepts.",
  img: "../images/Pearl & Tori Tower.jpg",
  youtube: "https://youtu.be/yqgWjz5Pr9w?si=0piYYjv3p3Apjdvz"
},
{
  track: "ARCHITECTURE TRACK",
  name: "City Services Center",
  desc: "A public service building designed to serve urban community needs.",
  img: "../images/city center.jpg",
  youtube: "https://youtu.be/_dPYwDazTrE?si=7EvR6MqVcxB6EQW5"
},
{
  track: "ARCHITECTURE TRACK",
  name: "School Project",
  desc: "A functional school design focused on student comfort and learning spaces.",
  img: "../images/School Project.jpg",
  youtube: "https://youtu.be/K8DTbGS8OTc?si=HAgXcsyKy-8w8QQu"
},
{
  track: "ARCHITECTURE TRACK",
  name: "Library Project",
  desc: "A modern library design with organized and quiet study environments.",
  img: "../images/library project.jpg",
  youtube: "https://youtu.be/MaDR38X-FXY?si=Eom_z46r2mdLVLyj"
},
{
  track: "ARCHITECTURE TRACK",
  name: "Villa Project",
  desc: "A residential villa design combining comfort and modern aesthetics.",
  img: "../images/Villa Project.jpg",
  youtube: "https://youtu.be/cfIIo9mi3B4?si=D7dw3eONaOCp-m4i"
},
{
  track: "ARCHITECTURE TRACK",
  name: "Green Lava Compound",
  desc: "A sustainable compound design with green areas and modern planning.",
  img: "../images/Green Lava Compound.jpg",
  youtube: "https://youtu.be/kHM4P7j1kCs?si=cG2jGHnI-AaoX4iy"
},

{
  track: "MECHANICAL TRACK",
  name: "Electrical Jet Engine",
  desc: "A jet engine model powered and controlled using electrical systems.",
  img: "../images/jet.jpg",
  youtube: "https://youtu.be/LZfyfUVaQdE?si=RNas3SQMwltgbJ6X"
},
{
  track: "MECHANICAL TRACK",
  name: "CNC Laser Machine",
  desc: "A CNC machine for cutting and engraving using laser technology.",
  img: "../images/CNC.jpg",
  youtube: "https://youtu.be/VY-bvCw-DyQ?si=zhRIj8tQWLxD-g_1"
},
{
  track: "MECHANICAL TRACK",
  name: "Engine Test Stand",
  desc: "A system used to test and analyze engine performance safely.",
  img: "../images/engine.jpg",
  youtube: "https://youtu.be/aWu43lBkupQ?si=e168sfDBKJVpraQ-"
},
{
  track: "MECHANICAL TRACK",
  name: "Gesture Controlled Wheelchair",
  desc: "A smart wheelchair controlled using hand gestures.",
  img: "../images/wheelchair.jpg",
  youtube: "https://youtu.be/VH1zFaNyFzE?si=8-AWdhWqUpa95Aq0"
},
{
  track: "MECHANICAL TRACK",
  name: "Hovercraft",
  desc: "A vehicle that moves over surfaces using air cushion technology.",
  img: "../images/hover.jpg",
  youtube: "https://youtu.be/RRbOJ5SK4iY?si=MUoHfbBPRUWvWGGk"
},
{
  track: "MECHANICAL TRACK",
  name: "3D Printer",
  desc: "A machine that creates 3D objects from digital designs.",
  img: "../images/3D.jpg",
  youtube: "https://youtu.be/y2h4nug9vVA?si=b2bC9G-LYdMpgUIb"
},

{
  track: "ROBOTICS TRACK",
  name: "EXG Sensor",
  desc: "A sensor system used to detect and analyze electrical signals.",
  img: "../images/EXG.jpg",
  youtube: "https://youtu.be/Op0p_whnqT0?si=sYwCNl5F2_Jx03xC"
},
{
  track: "ROBOTICS TRACK",
  name: "Robogami",
  desc: "A creative robotic system based on folding mechanisms.",
  img: "../images/gami.jpg",
  youtube: "https://youtu.be/VcPDlJThFF4?si=w2XLif3Lwtxo60_1"
},
{
  track: "ROBOTICS TRACK",
  name: "Fire Fighting Robot",
  desc: "A robot designed to detect and extinguish fires automatically.",
  img: "../images/fire.jpg",
  youtube: "https://youtu.be/lblP1lGRaYY?si=zcAfsxq5FaOihJsm"
},
{
  track: "ROBOTICS TRACK",
  name: "Color Pick Robot",
  desc: "A robot that detects and sorts objects based on color.",
  img: "../images/color.jpg",
  youtube: "https://youtu.be/kHwBpkoFh3Y?si=O2CIaL9klaqfbWNR"
},
{
  track: "ROBOTICS TRACK",
  name: "Smart Vacuum Cleaner",
  desc: "An autonomous robot that cleans floors efficiently.",
  img: "../images/cleaner.jpg",
  youtube: "https://youtu.be/BpHtBMB7kxY?si=YqSh5wLG3uyETiVx"
},
{
  track: "ROBOTICS TRACK",
  name: "Robo Crane",
  desc: "A robotic arm used for lifting and moving objects.",
  img: "../images/robo.jpg",
  youtube: "https://youtu.be/DqJAjBpaZgo?si=ousaRB_fQ0Ng54n8"
},

{
  track: "GRADUATION TRACK",
  name: "Renewable Energy Research Center",
  desc: "A sustainable building focused on renewable energy research.",
  img: "../images/Renewable.jpg",
  youtube: "https://youtu.be/HUUObcDo0BA?si=9q_hC0Q89sJt_92o"
},
{
  track: "GRADUATION TRACK",
  name: "University Oncology Hospital",
  desc: "A hospital design specialized in cancer treatment and care.",
  img: "../images/Uni hospital.jpg",
  youtube: "https://youtu.be/vbBUJnKX0Pk?si=xR3_SXg3G8ks3UtL"
},
{
  track: "GRADUATION TRACK",
  name: "Commercial Center",
  desc: "A modern commercial complex designed for urban activities.",
  img: "../images/center.jpg",
  youtube: "https://youtu.be/Id5WssW2lcA?si=UH0uIT7PN9b6frlh"
},
{
  track: "GRADUATION TRACK",
  name: "Azza Car",
  desc: "A smart car system designed using embedded technologies.",
  img: "../images/car.jpg",
  youtube: "https://youtu.be/UUvfz3d5O7Y?si=_BUyn-mNwMqHiX45"
},
{
  track: "GRADUATION TRACK",
  name: "MUSF",
  desc: "An embedded system project with advanced automation features.",
  img: "../images/mus.jpg",
  youtube: "https://youtu.be/rCgBFYLcHCA?si=HGe3kC_S9cbb8wdk"
},
{
  track: "GRADUATION TRACK",
  name: "Elev5",
  desc: "An intelligent system designed for advanced control applications.",
  img: "../images/Elev5.jpg",
  youtube: "https://youtu.be/r9rP0w4LCkw?si=rl-_BazKXYprOEfJ"
}



];



console.log("Track from URL:", trackName);
console.log("Projects:", projects);
/* filter projects */

const filteredProjects = projects.filter(
  p => p.track.toLowerCase().trim() === trackName.toLowerCase().trim()
);

console.log(filteredProjects);
/* render cards */

container.innerHTML = filteredProjects.map(project => {

return `
<div class="project-card" onclick="openProject('${project.youtube}')">

<img src="${project.img}">
<h3>${project.name}</h3>
<p>${project.desc}</p>

</div>
`

}).join("");


function openProject(link){
window.open(link,"_blank");
}