let audio = document.getElementById('audio');
let progress = document.getElementById('progress');
let time = document.getElementById('time');
let play = document.getElementById('play');
let pause = document.getElementById('pause');

play.onclick = () => audio.play();
pause.onclick = () => audio.pause();

audio.ontimeupdate = () =>{
    progress.vlaue = (audio.currentTime / audio.duration) * 100;
    let minutes = Math.floor(audio.currentTime / 60);
    let seconds = Math.floor(audio.currentTime % 60);

    time.textContent = `${minutes}:${seconds.toString().padStart(2,'0')}`;
};

progress.oninput = () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
}



let audio2 = document.getElementById('audio2');
let progress2 = document.getElementById('progress2');
let time2 = document.getElementById('time2');
let play2 = document.getElementById('play2');
let pause2 = document.getElementById('pause2');

play2.onclick = () => audio2.play();
pause2.onclick = () => audio2.pause();

audio2.ontimeupdate = () =>{
    progress2.vlaue = (audio2.currentTime / audio2.duration) * 100;
    let minutes = Math.floor(audio2.currentTime / 60);
    let seconds = Math.floor(audio2.currentTime % 60);

    time2.textContent = `${minutes}:${seconds.toString().padStart(2,'0')}`;
};

progress2.oninput = () => {
    audio2.currentTime = (progress2.value / 100) * audio2.duration;
}







let audio3 = document.getElementById('audio3');
let progress3 = document.getElementById('progress3');
let time3 = document.getElementById('time3');
let play3 = document.getElementById('play3');
let pause3 = document.getElementById('pause3');

play3.onclick = () => audio3.play();
pause3.onclick = () => audio3.pause();

audio3.ontimeupdate = () =>{
    progress3.vlaue = (audio3.currentTime / audio3.duration) * 100;
    let minutes = Math.floor(audio3.currentTime / 60);
    let seconds = Math.floor(audio3.currentTime % 60);

    time3.textContent = `${minutes}:${seconds.toString().padStart(2,'0')}`;
};

progress3.oninput = () => {
    audio3.currentTime = (progress3.value / 100) * audio3.duration;
}



let audio4 = document.getElementById('audio4');
let progress4 = document.getElementById('progress4');
let time4 = document.getElementById('time4');
let play4 = document.getElementById('play4');
let pause4 = document.getElementById('pause4');

play4.onclick = () => audio4.play();
pause4.onclick = () => audio4.pause();

audio4.ontimeupdate = () =>{
    progress4.vlaue = (audio4.currentTime / audio4.duration) * 100;
    let minutes = Math.floor(audio4.currentTime / 60);
    let seconds = Math.floor(audio4.currentTime % 60);

    time4.textContent = `${minutes}:${seconds.toString().padStart(2,'0')}`;
};

progress4.oninput = () => {
    audio4.currentTime = (progress4.value / 100) * audio4.duration;
}



let audio5 = document.getElementById('audio5');
let progress5 = document.getElementById('progress5');
let time5 = document.getElementById('time5');
let play5 = document.getElementById('play5');
let pause5 = document.getElementById('pause5');

play5.onclick = () => audio5.play();
pause5.onclick = () => audio5.pause();

audio5.ontimeupdate = () =>{
    progress5.vlaue = (audio5.currentTime / audio5.duration) * 100;
    let minutes = Math.floor(audio5.currentTime / 60);
    let seconds = Math.floor(audio5.currentTime % 60);

    time5.textContent = `${minutes}:${seconds.toString().padStart(2,'0')}`;
};

progress5.oninput = () => {
    audio5.currentTime = (progress5.value / 100) * audio5.duration;
}



let audio6 = document.getElementById('audio6');
let progress6 = document.getElementById('progress6');
let time6 = document.getElementById('time6');
let play6 = document.getElementById('play6');
let pause6 = document.getElementById('pause6');

play6.onclick = () => audio6.play();
pause6.onclick = () => audio6.pause();

audio6.ontimeupdate = () =>{
    progress5.vlaue = (audio6.currentTime / audio6.duration) * 100;
    let minutes = Math.floor(audio6.currentTime / 60);
    let seconds = Math.floor(audio6.currentTime % 60);

    time6.textContent = `${minutes}:${seconds.toString().padStart(2,'0')}`;
};

progress6.oninput = () => {
    audio6.currentTime = (progress6.value / 100) * audio6.duration;
}
