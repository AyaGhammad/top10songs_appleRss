const Song = require("../models/song");
const AppleRSSAdapter = require("../adapters/AppleRssAdapter");
const IMusicProvider = require("../interfaces/IMusicProvider");

class AppleRSSProvider extends IMusicProvider  {

    constructor() {
        super();
        this.adapter = new AppleRSSAdapter();
    }

    async getTop(limit) {

        const tracks = await this.adapter.fetchTopTracks(limit);

        const songs = tracks.map((track, index) => {

            return new Song(
                track.name,
                track.artistName,
                track.collectionName ?? null,
                index + 1
            );

        });

        return songs;
    }
}

module.exports = AppleRSSProvider;
