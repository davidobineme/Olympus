document.addEventListener("DOMContentLoaded", () => {
   
    const songs = [
        {
            source: "../audios/music-greek-mythology.mp3",
            song: "Music of Greek Mythology",
            artist: "Greek Mythology",
            length: ""
        }
    ];

    const musicContainer = document.getElementById("music-container");

    songs.forEach((song) => {
        const card = document.createElement("article");
        card.className = "music-card";

        const title = document.createElement("h3");
        title.textContent = song.song;

        const audio = document.createElement("audio");
        audio.controls = true;
        audio.preload = "metadata";
        audio.src = song.source;

        const artist = document.createElement("p");
        artist.innerHTML = `<strong>Artist:</strong> ${song.artist}`;

        card.append(title, audio, artist);

        if (song.length) {
            const length = document.createElement("p");
            length.innerHTML = `<strong>Length:</strong> ${song.length}`;
            card.append(length);
        }

        musicContainer.append(card);
    });
});
