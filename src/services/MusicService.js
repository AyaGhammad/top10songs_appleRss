class MusicService {
    constructor(providerService) {
        this.providerService = providerService;
    }

    async getTop(providerName, limit = 10) {
        const provider =
            this.providerService.getProvider(providerName);

        return await provider.getTop(limit);
    }
}

module.exports = MusicService;