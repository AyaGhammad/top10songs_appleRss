
class DeezerAdapter {

    async fetchTopTracks(limit) {

        const apiURL =
            `https://api.deezer.com/chart/0/tracks?limit=${limit}`;

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error(`Deezer : HTTP ${response.status}`);
        }

        const data = await response.json();

        return data.data;
    }
}

module.exports = DeezerAdapter;
