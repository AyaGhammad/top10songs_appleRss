class Song {
    constructor(title, artist, album, position, imageUrl = null) {
        this.title = title;
        this.artist = artist;
        this.album = album;
        this.position = position;
        this.imageUrl = imageUrl;
    }
}

module.exports = Song;