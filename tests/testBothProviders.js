
const AppleRSSProvider = require("../src/providers/AppleRSSProvider");
const DeezerProvider = require("../src/providers/DeezerProvider");

async function afficherTop(provider) {

    console.log("\nProvider :", provider.constructor.name);

    const songs = await provider.getTop(10);

    console.log("Nombre de chansons :", songs.length);

    songs.forEach(song => {
        console.log(
            `${song.position}. ${song.title} - ${song.artist} | Album : ${song.album}`
        );
    });

    // Vérification de la structure commune
    const structureValide = songs.every(song =>
        typeof song.title === "string" &&
        typeof song.artist === "string" &&
        typeof song.position === "number" &&
        (typeof song.album === "string" || song.album === null)
    );

    console.log("Structure valide :", structureValide);
}

async function test() {

    const appleProvider = new AppleRSSProvider();
    const deezerProvider = new DeezerProvider();

    await afficherTop(appleProvider);
    await afficherTop(deezerProvider);
}

test().catch(console.error);
