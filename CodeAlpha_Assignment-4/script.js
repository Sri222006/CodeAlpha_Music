const songs = [
  { title: "Kannulo vunnavu", artist: "Hariharan, Saindhavi , Vaikom Vijayalakshmi", src: "Kannulo Unnavu(SenSongsMp3.Com).mp3", cover: "https://wallpapercave.com/wp/wp5008727.jpg" },
  { title: "Chilaka Oo Rama", artist: "Vijay", src: "chilaka O Rama Chilaka - PagalWorld.mp3", cover: "https://i.ytimg.com/vi/KWpqMYhFxto/oardefault.jpg?sqp=-oaymwEkCJUDENAFSFqQAgHyq4qpAxMIARUAAAAAJQAAyEI9AICiQ3gB&rs=AOn4CLDQidrNEAHGb9CKZXmtHRp58uBPgQ" },
  { title: "Gagana veedhilo", artist: "Mickey J Meyer", src: "Gagana Veedhilo - SenSongsMp3.Co.mp3", cover: "https://st1.bollywoodlife.com/wp-content/uploads/2019/09/Valmiki.jpg?impolicy=Medium_Widthonly&w=1280&h=900" },
  { title: "yedamina saka", artist: "A.R. Rahman", src: "Yedemaina Sakhi-128kbps.mp3", cover: "https://tse3.mm.bing.net/th/id/OIP.9g2ep0V7A4DtM2ktPkLZYQAAAA?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Andamgaalena", artist: "Sunitha", src: "03 - Andamgaalena  - SenSongsMp3.co.mp3", cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhQpxSZ08HoN-_aMUDEmgeFz3X34kSMcTxV3S3NZMue9CTBhToqyDYVCDKJnxae-t6O60GqUrO7gOUQxThlVC0U23GjIHyQvrb6zx9nSJO2EQ88mda3f-3trYxz3naWIuwUd4zMNkUEYgKv/s1600/941648_476695702409789_714793369_n.jpg" },
  { title: "Emannavoo ", artist: "Shweta Mohan", src: "Emannavoo - SenSongsmp3.Co.mp3", cover: "https://c-fa.cdn.smule.com/rs-s-sf-3/arr/0c/30/7b7e60f5-83f3-42ff-93dd-411451b8605d_1024.jpg" },
  { title: "Karuku Choopu Kurradu", artist: "Vandana Srinivasan, Jithin Raj, Jayamoorthy", src: "Karukkuchoopu Kurraada(SenSongsMp3.Com).mp3", cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgMYeOM_akb67ERNR61rQi3OMS49Qt357G2x1b_F594DBddZUzms4NSM49a6KC8baRABlGEnGXnjhcLnQiHxhAGlivkeprzxWToQdG67EIDZZWyLUaSkz0sAPyE_bm3f-NJrr4c4ap-2GQ/s640-rw/rayud.jpe" }
];

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progressContainer = document.getElementById("progress-container");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current");
const durationEl = document.getElementById("duration");
const volumeSlider = document.getElementById("volume");
const playlist = document.getElementById("playlist");

let songIndex = 0;
let isPlaying = false;

function updatePlaylistHighlight() {
  const items = playlist.querySelectorAll('li');
  items.forEach((item,index)=>
    index===songIndex ? item.classList.add('active') : item.classList.remove('active')
  );
}

function playSong(){
  audio.play();
  isPlaying = true;
  playBtn.textContent = "⏸";
  playBtn.classList.add('playing');
  cover.classList.add('pulse');
}

function pauseSong(){
  audio.pause();
  isPlaying = false;
  playBtn.textContent = "▶";
  playBtn.classList.remove('playing');
  cover.classList.remove('pulse');
}

playBtn.addEventListener("click",()=>isPlaying?pauseSong():playSong());

function nextSong() { 
  songIndex = (songIndex + 1) % songs.length; 
  loadSong(songs[songIndex]); 
  // Do NOT call playSong() here
  pauseSong(); // Ensures playback is stopped
}

function prevSong() { 
  songIndex = (songIndex - 1 + songs.length) % songs.length; 
  loadSong(songs[songIndex]); 
  pauseSong(); // Ensures playback is stopped
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

audio.addEventListener("timeupdate", ()=>{
  const {duration,currentTime} = audio;
  if(duration){
    progress.style.width = (currentTime/duration)*100 + "%";
    currentTimeEl.textContent = `${Math.floor(currentTime/60)}:${Math.floor(currentTime%60).toString().padStart(2,"0")}`;
    durationEl.textContent = `${Math.floor(duration/60)}:${Math.floor(duration%60).toString().padStart(2,"0")}`;
  }
});

progressContainer.addEventListener("click", e=>{
  const width = progressContainer.clientWidth;
  audio.currentTime = (e.offsetX/width)*audio.duration;
});

volumeSlider.addEventListener("input", e=>audio.volume = e.target.value);

audio.addEventListener("ended", nextSong);

songs.forEach((song,index)=>{
  const li = document.createElement("li");
  li.textContent = `${song.title} - ${song.artist}`;
  li.addEventListener("click", ()=>{
    songIndex = index;
    loadSong(song);
    playSong();
  });
  playlist.appendChild(li);
});

function loadSong(song) {
  audio.pause();
  audio.currentTime = 0;

  title.textContent = song.title;
  artist.textContent = song.artist;

  cover.style.opacity = 0;
  cover.classList.remove('pulse');

  setTimeout(() => {
    audio.src = song.src;
    audio.load();
    cover.src = song.cover;
    cover.style.opacity = 1;

    if (isPlaying) {
      playSong();
    }
  }, 250);

  updatePlaylistHighlight();
}

loadSong(songs[songIndex]);
