// typing effect
const text = "Python Developer | AI Enthusiast | Embedded Systems Learner";
let i = 0;

function type(){
if(i < text.length){
document.querySelector(".typing").innerHTML += text.charAt(i);
i++;
setTimeout(type,50);
}
}
type();


// DATA
const projects = [
{
title:"Smart Attendance System",
desc:"Face recognition based attendance system",
tech:"Python, OpenCV"
},
{
title:"Baby Cradle System",
desc:"STM32 based automated cradle system",
tech:"Embedded C"
},
{
title:"Ladle Tracking System",
desc:"YOLO + OCR industrial tracking system",
tech:"AI + Computer Vision"
}
];

const certs = [
{
title:"STM32 AI Certification",
desc:"HAL + Edge AI training"
},
{
title:"Java Oracle Certification",
desc:"Oracle Certified Foundations"
}
];


// OPEN PROJECT
function openProject(i){
document.getElementById("modal-content").innerHTML=
`<h2>${projects[i].title}</h2>
<p>${projects[i].desc}</p>
<p><b>Tech:</b> ${projects[i].tech}</p>`;

document.getElementById("modal").style.display="flex";
}

// OPEN CERT
function openCert(i){
document.getElementById("modal-content").innerHTML=
`<h2>${certs[i].title}</h2>
<p>${certs[i].desc}</p>
<div style="height:150px;background:#333;margin-top:10px;"></div>`;

document.getElementById("modal").style.display="flex";
}

// CLOSE
function closeModal(){
document.getElementById("modal").style.display="none";
}


// SCROLL REVEAL
window.addEventListener("scroll",()=>{
document.querySelectorAll(".scroll").forEach(el=>{
if(el.getBoundingClientRect().top < window.innerHeight-100){
el.classList.add("show");
}
});
});