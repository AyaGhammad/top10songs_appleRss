
const AppleRSSProvider = require("../src/providers/AppleRSSProvider");
const DeezerProvider = require("../src/providers/DeezerProvider");
const ProviderService = require("../src/services/ProviderService");

async function test() {

    const providers = {
        apple: new AppleRSSProvider(),
        deezer: new DeezerProvider()
    };

    const providerService = new ProviderService(providers);

    // Choisir Apple
    const apple = providerService.getProvider("apple");
    console.log("Provider choisi :", apple.constructor.name);

    // Choisir Deezer
    const deezer = providerService.getProvider("deezer");
    console.log("Provider choisi :", deezer.constructor.name);

    // Tester un nom inexistant
    try {
        providerService.getProvider("spotify");
    } catch (error) {
        console.log("Erreur attendue :", error.message);
    }
}

test();
