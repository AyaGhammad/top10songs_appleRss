
const Song = require("../models/song");
const IMusicProvider = require("../interfaces/IMusicProvider");
const DeezerAdapter = require("../adapters/DeezerAdapter");

class DeezerProvider extends IMusicProvider {

    constructor() {
        super();
        this.adapter = new DeezerAdapter();
    }

    async getTop(limit) {

        const tracks = await this.adapter.fetchTopTracks(limit);

        const songs = tracks.map((track, index) => {

            return new Song(
                track.title,
                track.artist.name,
                track.album?.title ?? null,
                index + 1
            );

        });

        return songs;
    }
}

module.exports = DeezerProvider;
