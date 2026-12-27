class ProviderService {
    constructor(providers) {
        this.providers = providers;
    }

    getProvider(providerName) {
        const provider = this.providers[providerName];

        if (!provider) {
            throw new Error(`Provider inconnu : ${providerName}`);
        }

        return provider;
    }
}

module.exports = ProviderService;