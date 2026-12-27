const express = require("express");

const AppleRSSProvider =
    require("./src/providers/AppleRSSProvider");

const DeezerProvider =
    require("./src/providers/DeezerProvider");

const StaticProvider =
    require("./src/providers/StaticProvider");

const ProviderService =
    require("./src/services/ProviderService");

const MusicService =
    require("./src/services/MusicService");

const app = express();

const providers = {
    apple: new AppleRSSProvider(),
    deezer: new DeezerProvider(),
    static: new StaticProvider()
};

const providerService = new ProviderService(providers);
const musicService = new MusicService(providerService);

app.use(express.static("public"));

app.get("/api/songs", async (req, res) => {
    try {
        const providerName = req.query.provider || "apple";
        const songs = await musicService.getTop(providerName, 10);

        res.json(songs);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

app.listen(3000, () => {
    console.log("Serveur démarré sur le port 3000");
});