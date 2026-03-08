// form

const form = document.getElementById("joinForm");

form.addEventListener("submit", function(e){

e.preventDefault();

alert("Application received. Welcome to DEVlon.");

form.reset();

});


// counter animation

function animateValue(id,start,end,duration){

let obj=document.getElementById(id);
let range=end-start;
let current=start;
let increment=end>start?1:-1;
let stepTime=Math.abs(Math.floor(duration/range));

let timer=setInterval(function(){

current+=increment;
obj.textContent=current;

if(current==end){
clearInterval(timer);
}

},stepTime);

}

animateValue("members",0,120,2000);
animateValue("projectsCount",0,18,2000);
animateValue("countries",0,6,2000);


// particles background

particlesJS("particles-js",{

particles:{

number:{value:80},

color:{value:"#00f0ff"},

shape:{type:"circle"},

opacity:{value:0.5},

size:{value:3},

line_linked:{
enable:true,
distance:150,
color:"#00f0ff",
opacity:0.4,
width:1
},

move:{enable:true,speed:2}

}

});