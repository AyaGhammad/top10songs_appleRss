
class MusicController {
    constructor(musicService) {
        this.musicService = musicService;
    }

    async getSongs(req, res) {
        try {
            const providerName = req.query.provider || "apple";

            const songs = await this.musicService.getTop(
                providerName,
                10
            );

            res.json(songs);

        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    }
}

module.exports = MusicController;
