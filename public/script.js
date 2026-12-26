
const container = document.getElementById("songs");
const providerSelect = document.getElementById("provider");
const loadButton = document.getElementById("loadSongs");

async function loadSongs() {

    const provider = providerSelect.value;

    container.innerHTML = "Chargement des chansons...";

    try {

        const response = await fetch(
            `/api/songs?provider=${provider}`
        );

        if (!response.ok) {
            throw new Error("Erreur lors de la récupération");
        }

        const songs = await response.json();

        container.innerHTML = "";

        songs.forEach(song => {

            container.innerHTML += `
                <div class="song-row">

                    <span class="song-number">
                        ${song.position}
                    </span>

                    <div class="song-card">

                        <div class="song-info">
                            <h3>${song.title}</h3>

                            <p>Artiste : ${song.artist}</p>

                            <p>Album : ${song.album ?? "Inconnu"}</p>
                        </div>

                    </div>

                </div>
            `;

        });

        if (songs.length === 0) {
            container.innerHTML = "<p>Aucune chanson trouvée.</p>";
        }

    } catch (error) {

        console.error(error);

        container.innerHTML =
            "<p>Impossible de charger les chansons.</p>";

    }
}

loadButton.addEventListener("click", loadSongs);

// Charger Apple par défaut au démarrage
loadSongs();
