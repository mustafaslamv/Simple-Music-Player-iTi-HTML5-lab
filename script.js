var myAudio = document.getElementsByTagName("audio")[0]
var audiotimerslider = document.getElementById("audioTime");

var songs =
    [
        {
            songName: "Super Mario Bros",
            data: {
                songImage: "images/supermariobros.jpg",
                songPath: "audio/supermariobros.mp3"
            }
        },
        {
            songName: "Once Upon A Time | Dyalla",
            data: {
                songImage: "images/dyalla.jpg",
                songPath: "audio/once-upon-a-time.mp3"
            }
        },
        {
            songName: "Broken Glass | Dyalla",
            data: {
                songImage: "images/dyalla.jpg",
                songPath: "audio/broken-glass.mp3"
            }
        },
        {
            songName: "Champion | Telecasted",
            data: {
                songImage: "images/telecasted.jpg",
                songPath: "audio/champion.mp3"
            }
        },
    ];

myAudio.addEventListener("loadedmetadata", function () {
    audiotimerslider.min = 0;
    audiotimerslider.value = 0;
    audiotimerslider.step = 0.05;
    var audioDuration = myAudio.duration;
    audiotimerslider.max = audioDuration;
});

myAudio.addEventListener("timeupdate", function () {
    audiotimerslider.value = myAudio.currentTime;
    console.log(audiotimerslider.value);
})

audiotimerslider.addEventListener("mousedown", function () {
    pauseAudio()
})
audiotimerslider.addEventListener("mouseup", function () {
    myAudio.currentTime = audiotimerslider.value;
    playAudio()
})

function audioVolumeChange(volumeSlider) {
    myAudio.volume = volumeSlider.value / 100;
}

function playAudio() {
    myAudio.play();
}

function pauseAudio() {
    myAudio.pause();
}

function stopAudio() {
    pauseAudio();
    myAudio.currentTime = 0;
}



var songsdiv = document.getElementById("musicList");

songs.forEach((song, index) => {
    var songListItem = document.createElement("h4")
    songListItem.textContent = song.songName;
    songListItem.classList.add("song")
    songsdiv.appendChild(songListItem);
});

var songsList = document.querySelectorAll("#musicList h4")
console.log("my music list: ",songsList);


songsList.forEach((song, index) => {
    console.log(song, "index: ", index);
    song.addEventListener("click",() => {
        stopAudio();
        audiotimerslider.value = 0;
        document.getElementById("musicTitle").textContent = songs[index].songName
        document.getElementById("musicArtwork").src = songs[index].data.songImage
        document.getElementById("musicSource").src = songs[index].data.songPath
        playAudio();
    })
});

