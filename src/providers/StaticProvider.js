const IMusicProvider = require("../interfaces/IMusicProvider");
const Song = require("../models/Song");
const staticSongs = require("../data/staticSongs");

class StaticProvider extends IMusicProvider {
    async getTop(limit) {
        return staticSongs
            .slice(0, limit)
            .map((song, index) =>
                new Song(
                    song.title,
                    song.artist,
                    song.album,
                    index + 1,
                    song.imageUrl
                )
            );
    }
}

module.exports = StaticProvider;