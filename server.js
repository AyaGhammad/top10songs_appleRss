
const express = require("express");

const app = express();

const apiURL = "https://rss.marketingtools.apple.com/api/v2/us/music/most-played/10/songs.json";

app.use(express.static("public"));

app.get("/api/songs", async (req, res) => {
    try {
        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error(`Apple RSS : HTTP ${response.status}`);
        }

        const data = await response.json();

        res.json(data.feed.results);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Impossible de récupérer les chansons"
        });
    }
});

app.listen(3000, () => {
    console.log("Serveur démarré sur le port 3000");
});
