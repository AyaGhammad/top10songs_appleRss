
const AppleRSSProvider = require("../src/providers/AppleRSSProvider");
const ProviderService = require("../src/services/ProviderService");

// On crée le provider Apple
const appleProvider = new AppleRSSProvider();

// On donne les providers disponibles au service
const providerService = new ProviderService({
    apple: appleProvider
});

// On demande le provider Apple
const provider = providerService.getProvider("apple");

// On récupère les 10 meilleures chansons
async function test() {
    const songs = await provider.getTop(10);

    console.log(songs);
}

test();
