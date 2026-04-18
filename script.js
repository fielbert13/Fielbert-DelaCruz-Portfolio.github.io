// MENU
let menuIcon = document.querySelector('#menu-icon');
let navBar = document.querySelector('.nav-bar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navBar.classList.toggle('active');
};

// CAROUSEL
document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector('.carousel-track');
  const cards = document.querySelectorAll('.achievement-card');
  const nextBtn = document.querySelector('.next');
  const prevBtn = document.querySelector('.prev');

  let index = 0;

  nextBtn.addEventListener('click', () => {
    index++;
    if(index >= cards.length) index = 0;
    track.style.transform = `translateX(-${index * 100}%)`;
  });

  prevBtn.addEventListener('click', () => {
    index--;
    if(index < 0) index = cards.length - 1;
    track.style.transform = `translateX(-${index * 100}%)`;
  });
});


const music = document.getElementById("bg-music");

const playBtn = document.getElementById("play-btn");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const volumeSlider = document.getElementById("volume-slider");
const songTitle = document.getElementById("song-title");

// 🎵 PLAYLIST
const songs = [
  "music/kalapastangan.mp3",
  "music/pag-ibig ay kanibalismo.mp3",
  "music/who knows.mp3"
];

let currentSong = 0;
let isPlaying = false;

// LOAD SONG
function loadSong(index){
  music.src = songs[index];
  let name = songs[index].split("/").pop();
  songTitle.textContent = "🎵 " + name;

  // 🔥 UPDATE MINI PLAYER TITLE
  const miniText = document.querySelector('#mini-player span');
  if(miniText){
    miniText.textContent = "🎵 " + name;
  }
}

loadSong(currentSong);

// PLAY / PAUSE
playBtn.onclick = () => {
  if(isPlaying){
    music.pause();
    playBtn.innerHTML = '<i class="bx bx-play"></i>';
  } else {
    music.play();
    playBtn.innerHTML = '<i class="bx bx-pause"></i>';
  }
  isPlaying = !isPlaying;
};

// NEXT
nextBtn.onclick = () => {
  currentSong++;
  if(currentSong >= songs.length) currentSong = 0;
  loadSong(currentSong);
  music.play();
  isPlaying = true;
  playBtn.innerHTML = '<i class="bx bx-pause"></i>';
};

// PREVIOUS
prevBtn.onclick = () => {
  currentSong--;
  if(currentSong < 0) currentSong = songs.length - 1;
  loadSong(currentSong);
  music.play();
  isPlaying = true;
  playBtn.innerHTML = '<i class="bx bx-pause"></i>';
};

// AUTO NEXT
music.addEventListener("ended", () => {
  nextBtn.click();
});

// VOLUME
volumeSlider.value = 0.5;
music.volume = 0.5;

volumeSlider.oninput = () => {
  music.volume = volumeSlider.value;
};

const player = document.querySelector('.music-player');
const miniPlayer = document.getElementById('mini-player');
const minimizeBtn = document.getElementById('minimize-btn');

// MINIMIZE
minimizeBtn.onclick = () => {
  player.classList.add('minimized');
  miniPlayer.classList.add('active');

  // update mini text
  miniPlayer.querySelector("span").textContent = songTitle.textContent;
};

// RESTORE
miniPlayer.onclick = () => {
  player.classList.remove('minimized');
  miniPlayer.classList.remove('active');
};

music.addEventListener("play", () => {
  miniPlayer.querySelector("i").className = "bx bx-play-circle";
});

music.addEventListener("pause", () => {
  miniPlayer.querySelector("i").className = "bx bx-pause-circle";
});
