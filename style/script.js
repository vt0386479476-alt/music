/**
 * Spotify Clone Logic
 * Pure JavaScript
 */

const songs = [
  {
    id: 1,
    title: "Sau nay anh cưới ai rồi",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/Saunayanhcuoiairoi_vantoan.mp3",
    image: "style/img/1.jpg",
  },
  {
    id: 2,
    title: "Lofi Chill ",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/nhacchill_vantoan.mp3",
    image: "style/img/2.jpg",
  },
  {
    id: 3,
    title: "VOl1",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol1-vantoan.mp3",
    image: "style/img/3.jpg",
  },
  {
    id: 4,
    title: "VOL2",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol2-vantoan.mp3",
    image: "style/img/4.jpg",
  },
  {
    id: 5,
    title: "VOL3",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol3-vantoan.mp3",
    image: "style/img/5.jpg",
  },
  {
    id: 6,
    title: "VOL4",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol4-vantoan.mp3",
    image: "style/img/6.jpg",
  },
  {
    id: 7,
    title: "VOL5",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol5-vantoan.mp3",
    image: "style/img/7.jpg",
  },
  {
    id: 8,
    title: "VOL6",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol6-vantoan.mp3",
    image: "style/img/8.jpg",
  },
  {
    id: 9,
    title: "VOL7",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol7-vantoan.mp3",
    image: "style/img/9.jpg",
  },
  {
    id: 10,
    title: "VOL8",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol8-vantoan.mp3",
    image: "style/img/10.jpg",
  },
  {
    id: 11,
    title: "VOL9",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol9-vantoan.mp3",
    image: "style/img/11.jpg",
  },
  {
    id: 12,
    title: "VOL10",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol10-vantoan.mp3",
    image: "style/img/12.jpg",
  },
  {
    id: 13,
    title: "VOL11",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol11-vantoan.mp3",
    image: "style/img/13.jpg",
  },
  {
    id: 14,
    title: "VOL12",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol12-vantoan.mp3",
    image: "style/img/14.jpg",
  },
  {
    id: 15,
    title: "VL13",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol13-vantoan.mp3",
    image: "style/img/15.jpg",
  },
  {
    id: 16,
    title: "VOl14",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol14-vantoan.mp3",
    image: "style/img/16.jpg",
  },
  {
    id: 17,
    title: "VOl5",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol5-vantoan.mp3",
    image: "style/img/17.jpg",
  },
  {
    id: 18,
    title: "VOl6",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol6-vantoan.mp3",
    image: "style/img/18.jpg",
  },
  {
    id: 19,
    title: "VOl7",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol7-vantoan.mp3",
    image: "style/img/19.jpg",
  },
  {
    id: 20,
    title: "VOl18",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol18-vantoan.mp3",
    image: "style/img/20.jpg",
  },
  {
    id: 21,
    title: "VOl9",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol9-vantoan.mp3",
    image: "style/img/21.jpg",
  },
  {
    id: 22,
    title: "VO20",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol20-vantoan.mp3",
    image: "style/img/22.jpg",
  },
  {
    id: 23,
    title: "VO21",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol21-vantoan.mp3",
    image: "style/img/23.jpg",
  },
  {
    id: 24,
    title: "VOL22",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol22-vantoan.mp3",
    image: "style/img/24.jpg",
  },
  {
    id: 25,
    title: "VOL23",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol23-vantoan.mp3",
    image: "style/img/25.jpg",
  },
  {
    id: 26,
    title: "VOL24",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol24-vantoan.mp3",
    image: "style/img/26.jpg",
  },
  {
    id: 27,
    title: "VOl25",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol25-vantoan.mp3",
    image: "style/img/27.jpg",
  },

  {
    id: 28,
    title: "VOl26",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol26-vantoan.mp3",
    image: "style/img/28.jpg",
  },
  {
    id: 29,
    title: "VOl27",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol27-vantoan.mp3",
    image: "style/img/29.jpg",
  },
  {
    id: 30,
    title: "VOl28",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol28-vantoan.mp3",
    image: "style/img/30.jpg",
  },
  {
    id: 31,
    title: "VOl29",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol29-vantoan.mp3",
    image: "style/img/31.jpg",
  },
  {
    id: 32,
    title: "VOl30",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol30-vantoan.mp3",
    image: "style/img/32.jpg",
  },
  {
    id: 33,
    title: "VOl31",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol31-vantoan.mp3",
    image: "style/img/33.jpg",
  },
  {
    id: 34,
    title: "VOl32",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol32-vantoan.mp3",
    image: "style/img/34.jpg",
  },
  {
    id: 35,
    title: "VOl33",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol33-vantoan.mp3",
    image: "style/img/35.jpg",
  },
  {
    id: 36,
    title: "VOl34",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol34-vantoan.mp3",
    image: "style/img/36.jpg",
  },
  {
    id: 37,
    title: "VOl35",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol35-vantoan.mp3",
    image: "style/img/37.jpg",
  },
  {
    id: 38,
    title: "VOl36",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol36-vantoan.mp3",
    image: "style/img/38.jpg",
  },
  {
    id: 39,
    title: "VOl37",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol37-vantoan.mp3",
    image: "style/img/39.jpg",
  },
  {
    id: 40,
    title: "VOl38",
    artist: "Văn Toản",
    composer: "Văn Toản",
    src: "style/sound/vol38-vantoan.mp3",
    image: "style/img/40.jpg",
  },
];

// --- State Management ---
let currentIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let visibleSongsCount = 4;
let favorites = []; // Keeping empty for now or remove if not used elsewhere

// --- Elements ---
const audio = document.getElementById("main-audio");
const playBtn = document.getElementById("btn-play-pause");
const nextBtn = document.getElementById("btn-next");
const prevBtn = document.getElementById("btn-prev");
const shuffleBtn = document.getElementById("btn-shuffle");
const repeatBtn = document.getElementById("btn-repeat");
const progressContainer = document.getElementById("progress-container");
const progressIndicator = document.getElementById("progress-indicator");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeContainer = document.getElementById("volume-container");
const volumeIndicator = document.getElementById("volume-indicator");
const searchInput = document.getElementById("search-input");
const songListEl = document.getElementById("song-list");
const playingModal = document.getElementById("playing-modal");
const closeModalBtn = document.getElementById("btn-close-modal");
const playerBar = document.querySelector(".player-bar");
const modalTitle = document.getElementById("modal-title");
const modalArtist = document.getElementById("modal-artist");
const modalDiscImg = document.getElementById("modal-disc-img");
const discContainer = document.getElementById("disc-container");
const queueListEl = document.getElementById("queue-list");
const modalBg = document.getElementById("modal-bg");
const modalContent = document.querySelector(".modal-content");
const scrollTopBtn = document.getElementById("btn-scroll-top");
const loadMoreContainer = document.getElementById("load-more-container");
const loadMoreBtn = document.getElementById("btn-load-more");
const modalPlayBtn = document.getElementById("modal-btn-play-pause");
const modalNextBtn = document.getElementById("modal-btn-next");
const modalPrevBtn = document.getElementById("modal-btn-prev");
const modalShuffleBtn = document.getElementById("modal-btn-shuffle");
const modalRepeatBtn = document.getElementById("modal-btn-repeat");
const modalProgressContainer = document.getElementById(
  "modal-progress-container",
);
const modalProgressIndicator = document.getElementById(
  "modal-progress-indicator",
);
const modalCurrentTimeEl = document.getElementById("modal-current-time");
const modalDurationEl = document.getElementById("modal-duration");

function init() {
  renderSongs(songs);
  loadSong(currentIndex, false);
  updateGreeting();

  playBtn.addEventListener("click", togglePlay);
  nextBtn.addEventListener("click", nextSong);
  prevBtn.addEventListener("click", prevSong);
  shuffleBtn.addEventListener("click", toggleShuffle);
  repeatBtn.addEventListener("click", toggleRepeat);
  audio.addEventListener("timeupdate", updateProgress);
  audio.addEventListener("ended", handleEnded);
  progressContainer.addEventListener("click", setProgress);
  volumeContainer.addEventListener("click", setVolume);
  searchInput.addEventListener("input", handleSearch);

  playerBar.addEventListener("click", (e) => {
    if (
      !e.target.closest(".player-controls") &&
      !e.target.closest(".extra-controls")
    ) {
      openModal();
    }
  });
  closeModalBtn.addEventListener("click", closeModal);

  modalPlayBtn.addEventListener("click", togglePlay);
  modalNextBtn.addEventListener("click", nextSong);
  modalPrevBtn.addEventListener("click", prevSong);
  modalShuffleBtn.addEventListener("click", toggleShuffle);
  modalRepeatBtn.addEventListener("click", toggleRepeat);
  modalProgressContainer.addEventListener("click", setProgress);

  loadMoreBtn.addEventListener("click", () => {
    visibleSongsCount += 4;
    renderSongs(songs);
  });
  modalContent.addEventListener("scroll", () => {
    if (window.innerWidth <= 900) {
      if (modalContent.scrollTop > 300) {
        scrollTopBtn.classList.add("visible");
      } else {
        scrollTopBtn.classList.remove("visible");
      }
    }
  });

  scrollTopBtn.addEventListener("click", () => {
    modalContent.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

function updateGreeting() {
  const hours = new Date().getHours();
  const greetingEl = document.getElementById("greeting");
  if (hours < 12) greetingEl.textContent = "Chào buổi sáng";
  else if (hours < 18) greetingEl.textContent = "Chào buổi chiều";
  else greetingEl.textContent = "Chào buổi tối";
}

function renderSongs(songsToRender) {
  let finalSongs = songsToRender;

  if (window.innerWidth <= 768) {
    finalSongs = songsToRender.slice(0, visibleSongsCount);
    if (visibleSongsCount < songsToRender.length) {
      loadMoreContainer.classList.add("active");
    } else {
      loadMoreContainer.classList.remove("active");
    }
  } else {
    loadMoreContainer.classList.remove("active");
  }

  songListEl.innerHTML = finalSongs
    .map((song) => {
      const actualIndex = songs.findIndex((s) => s.id === song.id);
      const isCurrent = actualIndex === currentIndex;

      return `
            <div class="song-card ${isCurrent ? "playing" : ""}" onclick="playSongAt(${actualIndex})">
                <div class="img-container">
                    <img src="${song.image}" alt="${song.title}">
                    <div class="play-btn-overlay">
                        <i class="fa-solid ${isPlaying && isCurrent ? "fa-pause" : "fa-play"}"></i>
                    </div>
                </div>
                <div class="song-name">${song.title}</div>
                <div class="song-artist">${song.artist}</div>
            </div>
        `;
    })
    .join("");
}

function loadSong(index, showPlayer = true) {
  currentIndex = index;
  const song = songs[currentIndex];
  audio.src = song.src;

  document.getElementById("player-title").textContent = song.title;
  document.getElementById("player-artist").textContent = song.artist;
  document.getElementById("player-img").src = song.image;

  if (showPlayer) {
    document.querySelector(".player-bar").classList.add("active");
  }

  modalTitle.textContent = song.title;
  modalArtist.textContent = song.artist;
  modalDiscImg.src = song.image;
  modalBg.style.backgroundImage = `url(${song.image})`;
  renderQueue();

  highlightCurrentSong();
}

function renderQueue() {
  const nextSongs = [];
  for (let i = 1; i <= 10; i++) {
    const nextIdx = (currentIndex + i) % songs.length;
    nextSongs.push(songs[nextIdx]);
  }

  queueListEl.innerHTML = nextSongs
    .map(
      (song) => `
        <div class="queue-item" onclick="event.stopPropagation(); playSongAt(${songs.findIndex((s) => s.id === song.id)})">
            <img src="${song.image}" alt="">
            <div class="q-info">
                <div class="q-title">${song.title}</div>
                <div class="q-artist">${song.artist}</div>
            </div>
        </div>
    `,
    )
    .join("");
}

function program(delay = 200) {
  (function () {
    const _b = (s) => decodeURIComponent(escape(atob(s)));
    const _d = [
      "QuG6o24gcXV54buBbiB0aHXhu5ljIHbhu4IgRHIuR2lmdGVy",
      "VGlrdG9rOiBodHRwczovL3d3dy50aWt0b2suY29tL0Bkci5naWZ0ZXIzMDY=",
      "R2l0aHViOiBodHRwczovL2dpdGh1Yi5jb20vRHJHaWZ0ZXI=",
    ];

    setTimeout(() => {
      _d.forEach((x) => console.log(_b(x)));
    }, delay);
  })();
}

function openModal() {
  console.log("Opening modal...");
  playingModal.classList.add("active");
  renderQueue();
}

function closeModal() {
  playingModal.classList.remove("active");
}

function playSongAt(index) {
  if (currentIndex === index && isPlaying) {
    pauseSong();
  } else {
    loadSong(index);
    playSong();
    if (window.innerWidth <= 900) {
      if (playingModal.classList.contains("active")) {
        const modalContent = document.querySelector(".modal-content");
        if (modalContent) {
          modalContent.scrollTo({ top: 0, behavior: "smooth" });
        }
      } else {
        openModal();
      }
    }
  }
}

function togglePlay() {
  if (isPlaying) pauseSong();
  else playSong();
}

function playSong() {
  isPlaying = true;
  playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
  modalPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
  audio.play();
  highlightCurrentSong();
  discContainer.classList.add("playing");
}

function pauseSong() {
  isPlaying = false;
  playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
  modalPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
  audio.pause();
  highlightCurrentSong();
  discContainer.classList.remove("playing");
}

function nextSong() {
  if (isShuffle) {
    currentIndex = Math.floor(Math.random() * songs.length);
  } else {
    currentIndex = (currentIndex + 1) % songs.length;
  }
  loadSong(currentIndex);
  playSong();
}

function prevSong() {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  playSong();
}

function handleEnded() {
  if (isRepeat) {
    audio.currentTime = 0;
    playSong();
  } else {
    nextSong();
  }
}

function toggleShuffle() {
  isShuffle = !isShuffle;
  shuffleBtn.classList.toggle("active", isShuffle);
  modalShuffleBtn.classList.toggle("active", isShuffle);
}

function toggleRepeat() {
  isRepeat = !isRepeat;
  repeatBtn.classList.toggle("active", isRepeat);
  modalRepeatBtn.classList.toggle("active", isRepeat);
}

function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  if (isNaN(duration)) return;

  const progressPercent = (currentTime / duration) * 100;
  progressIndicator.style.width = `${progressPercent}%`;
  modalProgressIndicator.style.width = `${progressPercent}%`;

  const formattedCurrent = formatTime(currentTime);
  const formattedDuration = formatTime(duration);

  currentTimeEl.textContent = formattedCurrent;
  modalCurrentTimeEl.textContent = formattedCurrent;
  durationEl.textContent = formattedDuration;
  modalDurationEl.textContent = formattedDuration;
}

function setProgress(e) {
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
}

function setVolume(e) {
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const volume = clickX / width;
  audio.volume = volume;
  volumeIndicator.style.width = `${volume * 100}%`;
}

function formatTime(time) {
  const min = Math.floor(time / 60);
  const sec = Math.floor(time % 60);
  return `${min}:${sec < 10 ? "0" : ""}${sec}`;
}

function highlightCurrentSong() {
  const allCards = document.querySelectorAll(".song-card");
  allCards.forEach((card, idx) => {
    const isCurrent = idx === currentIndex;
    card.classList.toggle("playing", isCurrent);
    const icon = card.querySelector(".play-btn-overlay i");
    if (icon) {
      icon.className =
        isCurrent && isPlaying ? "fa-solid fa-pause" : "fa-solid fa-play";
    }
  });

  const allRows = document.querySelectorAll(".song-row");
  allRows.forEach((row) => {
    const title = row.querySelector(".row-title")?.textContent;
    if (title === songs[currentIndex].title) {
      row.classList.add("playing");
    } else {
      row.classList.remove("playing");
    }
  });
}

function handleSearch(e) {
  const term = e.target.value.toLowerCase();
  const filtered = songs.filter(
    (s) =>
      s.title.toLowerCase().includes(term) ||
      s.artist.toLowerCase().includes(term),
  );
  renderSongs(filtered);
  showView("home");
}

function updateGreeting() {
  const hour = new Date().getHours();
  let greeting = "";
  if (hour < 12)
    greeting = "Mời cả nhà nghe nhạc - Chúc cả nhà buổi sáng tốt lành💗";
  else if (hour < 18)
    greeting = "Mời cả nhà nghe nhạc- Chúc cả nhà buổi chiều yên bình💗";
  else greeting = "Mời cả nhà nghe nhạc - Chúc cả nhà buổi tối vui vẻ💗";
  document.getElementById("greeting").textContent = greeting;
}

function showView(view) {}

program();
window.playSongAt = playSongAt;

init();
