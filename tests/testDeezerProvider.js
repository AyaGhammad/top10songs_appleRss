
const DeezerProvider = require("../src/providers/DeezerProvider");

async function test() {

    const provider = new DeezerProvider();

    try {
        const songs = await provider.getTop(10);

        console.log("Nombre de chansons :", songs.length);
        console.log("Résultat :");

        songs.forEach(song => {
            console.log(song);
        });

    } catch (error) {
        console.error("Erreur :", error);
    }
}

test();
