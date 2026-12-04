document.addEventListener("DOMContentLoaded", function () {
    const textGods = `[
        {
            "name": "Zeus",
            "powers": "Lightning, Thunder, Weather Control",
            "title": "King of the Gods",
            "symbol": "Thunderbolt",
            "bio": "King of Olympus and ruler of the sky. He controls thunder and lightning and maintains order among the gods.",
            "image": "../images/zeus.jpg"
        },
        {
            "name": "Poseidon",
            "powers": "Water Control, Earthquakes, Storms",
            "title": "God of the Sea",
            "symbol": "Trident",
            "bio": "Powerful god of the sea, storms, and earthquakes. He carries a trident and rules the oceans.",
            "image": "../images/poseidon.jpg"
        },
        {
            "name": "Hera",
            "powers": "Marriage, Family, Divine Authority",
            "title": "Queen of the Gods",
            "symbol": "Peacock",
            "bio": "Queen of Olympus and goddess of marriage and family. She is known for her royal authority and fierce protection of marriage.",
            "image": "../images/hera.jpg"
        },
        {
            "name": "Athena",
            "powers": "Wisdom, Strategy, Warfare",
            "title": "Goddess of Wisdom",
            "symbol": "Owl",
            "bio": "Goddess of wisdom, strategy, and skilled craftsmanship. She is the patron goddess of Athens.",
            "image": "../images/athena.jpg"
        },
        {
            "name": "Ares",
            "powers": "War, Combat, Courage",
            "title": "God of War",
            "symbol": "Spear",
            "bio": "God of war, representing the violence and intensity of battle. He is known for his aggressive nature.",
            "image": "../images/ares.jpg"
        },
        {
            "name": "Apollo",
            "powers": "Prophecy, Music, Healing, Archery",
            "title": "God of Music and Prophecy",
            "symbol": "Lyre",
            "bio": "God of prophecy, music, healing, and archery. He is associated with light and artistic excellence.",
            "image": "../images/apollo.jpg"
        },
        {
            "name": "Artemis",
            "powers": "Hunting, Wilderness, Archery",
            "title": "Goddess of the Hunt",
            "symbol": "Bow and Arrow",
            "bio": "Goddess of hunting and wilderness. She protects wild animals and is closely associated with the moon.",
            "image": "../images/artemis.jpg"
        },
        {
            "name": "Aphrodite",
            "powers": "Love, Beauty, Desire",
            "title": "Goddess of Love",
            "symbol": "Dove",
            "bio": "Goddess of love, beauty, and desire. Her influence extends over romance and attraction among gods and mortals.",
            "image": "../images/aphrodite.jpg"
            
        },
        {
            "name": "Hermes",
            "powers": "Speed, Travel, Communication",
            "title": "Messenger of the Gods",
            "symbol": "Winged Sandals",
            "bio": "Messenger of the gods and protector of travelers and merchants. His winged sandals symbolize his incredible speed.",
            "image": "../images/hermes.jpg"
        },
        {
            "name": "Hephaestus",
            "powers": "Fire, Metalworking, Craftsmanship",
            "title": "God of the Forge",
            "symbol": "Hammer",
            "bio": "God of fire, blacksmithing, and craftsmanship. He creates magnificent weapons and armor for the gods.",
            "image": "../images/hephaestus.jpg"
        },
        {
            "name": "Demeter",
            "powers": "Agriculture, Harvest, Fertility",
            "title": "Goddess of Agriculture",
            "symbol": "Wheat",
            "bio": "Goddess of agriculture and the harvest. Her grief over Persephone explains the changing seasons in Greek mythology.",
            "image": "../images/demeter.jpg"
        },
        {
            "name": "Dionysus",
            "powers": "Wine, Festivity, Theater",
            "title": "God of Wine",
            "symbol": "Grapevine",
            "bio": "God of wine, theater, and celebration. He represents joy, transformation, and freedom from ordinary restraints.",
            "image": "../images/dionysus.jpg"
        },
        {
            "name": "Hestia",
            "powers": "Hearth, Home, Sacred Fire",
            "title": "Goddess of the Hearth",
            "symbol": "Flame",
            "bio": "Goddess of the hearth and home. She represents the sacred fire that brings families and communities together.",
            "image": "../images/hestia.jpg"
        },
        {
            "name": "Hades",
            "powers": "Underworld, Wealth of the Earth",
            "title": "God of the Underworld",
            "symbol": "Helm of Darkness",
            "bio": "Ruler of the underworld and guardian of the dead. He governs the realm of the departed alongside Persephone.",
            "image": "../images/hades.jpg"

        }
    ]`;
   
    const gods = JSON.parse(textGods);
    console.log(gods);

    const godsContainer = document.getElementById("godsContainer");
    gods.forEach(function(god) {

        godsContainer.innerHTML += `
            <div class="character">
                <h2>${god.name}</h2>
                <img src="${god.image}" alt="${god.name}">
                <p><strong>Title:</strong> ${god.title}</p>
                <p><strong>Bio:</strong> ${god.bio}</p>
                <p><strong>Powers:</strong> ${god.powers}</p>
                <p><strong>Symbol:</strong> ${god.symbol}</p>
            </div>
        `;

    });

})