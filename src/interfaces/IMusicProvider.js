class IMusicProvider {
    async getTop(limit) {
        throw new Error("getTop(limit) doit être implémentée");
    }
}

module.exports = IMusicProvider;