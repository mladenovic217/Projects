const slides=document.querySelectorAll(".slide");
let slideIndex = 0;
let intervalId=null;
const dots=document.querySelectorAll(".dot");

document.addEventListener("DOMContentLoaded",initializeSLider);

function initializeSLider(){

  if(slides.length>0){
    slides[slideIndex].classList.add("displaySlide");
    intervalId = setInterval(nextSlide,5000);
  }
}

function showSlide(index){
  if(index>=slides.length){
    slideIndex=0;
  }

  else if(index<0){
    slideIndex=slides.length-1;
  }

  else{
    slideIndex=index;
  }

  slides.forEach(slide=>{
    slide.classList.remove("displaySlide");
    dots.forEach(dot=>dot.classList.remove("active"));
  });

  slides[slideIndex].classList.add("displaySlide");
  dots[slideIndex].classList.add("active");
  
}

function nextSlide(){
  slideIndex++;
  showSlide(slideIndex);
}

function prevSlide(){
  slideIndex--;
  clearInterval(intervalId);
  showSlide(slideIndex);
}

showSlide(slideIndex);

function dotSlide(index){
  clearInterval(intervalId);
  showSlide(index);
}
