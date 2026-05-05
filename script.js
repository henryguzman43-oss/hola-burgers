//we use const instead of let simply because the button wont change, it will always be this button, however, let will work the same way 
const playBothBtn = document.querySelector('#play-both-button'); 
//we use const instead of let simply because the button wont change, it will always be this button, however, let will work the same way 

//we also save the video and audio into variables here so that we can affect them later
const btn1 = document.getElementById('play-first'); 
const btn2 = document.getElementById('play-second'); 


const video1 = document.getElementById('video-one'); 
const audio1 = document.getElementById('audio-one'); 
const video2 = document.getElementById('video-two'); 
const audio2 = document.getElementById('audio-two'); 


btn1.addEventListener("click",function () {
console.log("first video")

video1.play();
audio1.play();


video2.pause();
audio2.pause();
});


btn2.addEventListener("click",function () {
console.log("second video")

video2.play();
audio2.play();

video1.pause();
audio1.pause();
});
