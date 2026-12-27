
const AppleRSSProvider = require("../src/providers/AppleRSSProvider");

async function test() {
    try {
        const provider = new AppleRSSProvider();

        const songs = await provider.getTop(10);

        console.log(songs);

    } catch (error) {
        console.error("Erreur :", error);
    }
}

test();
