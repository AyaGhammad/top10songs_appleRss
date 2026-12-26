
class AppleRSSAdapter {

    async fetchTopTracks(limit) {

        const apiURL =
            `https://rss.marketingtools.apple.com/api/v2/us/music/most-played/${limit}/songs.json`;

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error(`Apple RSS : HTTP ${response.status}`);
        }

        const data = await response.json();

        return data.feed.results;
    }
}

module.exports = AppleRSSAdapter;
