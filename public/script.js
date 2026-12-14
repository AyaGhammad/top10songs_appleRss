
const container = document.getElementById("songs");

fetch("/api/songs")
    .then(response => {
        if (!response.ok) {
            throw new Error("Erreur de récupération");
        }

        return response.json();
    })
    .then(songs => {
        container.innerHTML = "";

        songs.forEach((song, index) => {
            container.innerHTML += `
                <div class="song-row">

                    <span class="song-number">
                        ${index + 1}
                    </span>

                    <div class="song-card">

                        <img src="${song.artworkUrl100}" alt="Album">

                        <div class="song-info">
                            <h3>${song.name}</h3>

                            <p>Artiste : ${song.artistName}</p>

                            <p>Album : ${song.collectionName}</p>
                        </div>

                    </div>

                </div>
            `;
        });
    })
    .catch(error => {
        console.log(error);

        container.innerHTML =
            "<p>Impossible de charger les chansons.</p>";
    });
