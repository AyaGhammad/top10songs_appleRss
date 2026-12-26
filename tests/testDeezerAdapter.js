const DeezerAdapter = require("../src/adapters/DeezerAdapter");

async function test() {

    const adapter = new DeezerAdapter();

    try {
        const tracks = await adapter.fetchTopTracks(10);

        console.log("Nombre de morceaux :", tracks.length);
        console.log("Premier morceau :", tracks[0]);

    } catch (error) {
        console.error("Erreur :", error);
    }
}

test();
