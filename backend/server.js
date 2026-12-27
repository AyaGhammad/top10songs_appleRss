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

const MusicController =
    require("./src/controllers/MusicController");
const app = express();

const providers = {
    apple: new AppleRSSProvider(),
    deezer: new DeezerProvider(),
    static: new StaticProvider()
};

const providerService = new ProviderService(providers);
const musicService = new MusicService(providerService);
const musicController = new MusicController(musicService);



app.get("/api/songs", async (req, res) => {
    musicController.getSongs(req, res)
});
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Backend is running"
    });
});
app.listen(3000, () => {
    console.log("Serveur démarré sur le port 3000");
});