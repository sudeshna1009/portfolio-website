// Smooth scroll for navbar links

const links = document.querySelectorAll(".nav-menu a");

links.forEach(link => {

link.addEventListener("click", e => {

e.preventDefault();

const id = link.getAttribute("href");

document.querySelector(id).scrollIntoView({
behavior: "smooth"
});

});

});
const skills=document.querySelectorAll(".skill-progress");

window.addEventListener("scroll",()=>{

skills.forEach(skill=>{

let position=skill.getBoundingClientRect().top;

let screenHeight=window.innerHeight;

if(position < screenHeight){

skill.style.width=skill.classList[1];

}

});

});
/* PARTICLES BACKGROUND */



// Typing animation

const textArray = [
"Web Developer",
"Frontend Developer",
"Python Developer"
];

let textIndex = 0;
let charIndex = 0;
let typingElement = document.querySelector(".typing");

function typeEffect(){

if(charIndex < textArray[textIndex].length){

typingElement.textContent += textArray[textIndex].charAt(charIndex);

charIndex++;

setTimeout(typeEffect,100);

}
else{

setTimeout(deleteEffect,1500);

}

}

function deleteEffect(){

if(charIndex > 0){

typingElement.textContent =
textArray[textIndex].substring(0,charIndex-1);

charIndex--;

setTimeout(deleteEffect,50);

}
else{

textIndex++;

if(textIndex >= textArray.length){
textIndex = 0;
}

setTimeout(typeEffect,500);

}

}

typeEffect();


// Scroll Reveal Animation

ScrollReveal({

distance: "60px",
duration: 2000,
delay: 200

});

ScrollReveal().reveal(".home-text",{origin:"left"});
ScrollReveal().reveal(".home-image",{origin:"right"});
ScrollReveal().reveal(".bar",{interval:200});
ScrollReveal().reveal(".project-card",{interval:200});
ScrollReveal().reveal(".contact-form",{origin:"bottom"});
const buttons = document.querySelectorAll(".ripple");

buttons.forEach(button=>{

button.addEventListener("click",function(e){

let x=e.clientX - e.target.offsetLeft;

let y=e.clientY - e.target.offsetTop;

let ripple=document.createElement("span");

ripple.style.left=x+"px";

ripple.style.top=y+"px";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});
// navbar shadow when scrolling

window.addEventListener("scroll",()=>{

const header=document.querySelector(".header");

header.classList.toggle("scrolled",window.scrollY>50);

});
const menuToggle=document.querySelector(".menu-toggle");

const navMenu=document.querySelector(".nav-menu");

menuToggle.addEventListener("click",()=>{

navMenu.classList.toggle("active");

});ScrollReveal({

distance:"60px",

duration:1200,

delay:200,

reset:false

});


/* HOME */

ScrollReveal().reveal(".home-text",{origin:"left"});
ScrollReveal().reveal(".home-image",{origin:"right"});


/* ABOUT */

ScrollReveal().reveal(".about-image",{origin:"left"});
ScrollReveal().reveal(".about-content",{origin:"right"});


/* SKILLS */

ScrollReveal().reveal(".skill-card",{
interval:200
});


/* TECHNOLOGIES */

ScrollReveal().reveal(".tech-card",{

origin:"bottom",

interval:200

});


/* PROJECTS */

ScrollReveal().reveal(".project-card",{

origin:"bottom",

interval:250

});


/* CONTACT */

ScrollReveal().reveal(".contact-form",{

origin:"bottom",

delay:300

});
particlesJS("particles-js", {
particles: {
number: { value: 80 },
size: { value: 3 },
move: { speed: 2 },
line_linked: {
enable: true,
distance: 150,
color: "#8b5cf6",
opacity: 0.4
}
}
});
VanillaTilt.init(document.querySelectorAll(".project-card"),{
max:15,
speed:400,
glare:true,
"max-glare":0.4
});
const cursor=document.querySelector(".cursor");

document.addEventListener("mousemove",e=>{

cursor.style.top=e.clientY+"px";
cursor.style.left=e.clientX+"px";

});

/* PARTICLES */

particlesJS("particles-js", {

particles: {

number: {
value: 70
},

color: {
value: "#8b5cf6"
},

shape: {
type: "circle"
},

opacity: {
value: 0.5
},

size: {
value: 3
},

line_linked: {
enable: true,
distance: 150,
color: "#8b5cf6",
opacity: 0.4,
width: 1
},

move: {
enable: true,
speed: 2
}

},

interactivity: {

events: {
onhover: {
enable: true,
mode: "grab"
}
},

modes: {
grab: {
distance: 180,
line_linked: {
opacity: 1
}
}
}

}

});
/* TECHNOLOGIES ANIMATION */

ScrollReveal().reveal('.tech-card', {

distance: '60px',
origin: 'bottom',
duration: 1000,
delay: 200,
interval: 200,
reset: false

});
