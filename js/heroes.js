document.addEventListener("DOMContentLoaded", function () {
    const textHeroes = `[
    {
        "name": "Heracles",
        "title": "Hero of the Twelve Labors",
        "knownFor": "The Twelve Labors",
        "bio": "A son of Zeus celebrated for extraordinary strength. He completed twelve dangerous labors, including defeating the Nemean Lion and capturing Cerberus.",
        "origin": "Greek hero",
        "image": "../images/heracles.jpg"
    },
    {
        "name": "Perseus",
        "title": "Slayer of Medusa",
        "knownFor": "Defeating Medusa",
        "bio": "The hero who beheaded the Gorgon Medusa with divine assistance. On his journey home, he rescued Andromeda from a sea monster.",
        "origin": "Greek hero",
        "image": "../images/perseus.jpg"
    },
    {
        "name": "Achilles",
        "title": "Champion of the Trojan War",
        "knownFor": "His battles at Troy",
        "bio": "The greatest warrior among the Greeks at Troy. His anger shapes the Iliad, and he returns to battle after the death of Patroclus.",
        "origin": "Greek hero",
        "image": "../images/achilles.jpg"
    },
    {
        "name": "Odysseus",
        "title": "The Cunning King of Ithaca",
        "knownFor": "The Odyssey and Trojan Horse",
        "bio": "A resourceful Greek king famed for clever strategies during the Trojan War. The Odyssey follows his long struggle to return home to Ithaca.",
        "origin": "Greek hero",
        "image": "../images/odysseus.jpg"
    },
    {
        "name": "Theseus",
        "title": "Slayer of the Minotaur",
        "knownFor": "Escaping the Labyrinth",
        "bio": "A hero of Athens who defeated the Minotaur in the Cretan Labyrinth. Ariadne helped him find his way out with a thread.",
        "origin": "Greek hero",
        "image": "../images/theseus.jpg"
    },
    {
        "name": "Jason",
        "title": "Leader of the Argonauts",
        "knownFor": "The Golden Fleece",
        "bio": "He commanded the Argonauts on a voyage to Colchis in search of the Golden Fleece. The sorceress Medea helped him overcome its deadly trials.",
        "origin": "Greek hero",
        "image": "../images/jason.jpg"
    },
    {
        "name": "Hector",
        "title": "Defender of Troy",
        "knownFor": "Defending Troy",
        "bio": "A Trojan prince and formidable warrior who fought to protect his city and family. He was killed in single combat by Achilles.",
        "origin": "Trojan hero",
        "image": "../images/hector.jpg"
    },
    {
        "name": "Atalanta",
        "title": "The Swift Huntress",
        "knownFor": "The Calydonian Boar Hunt",
        "bio": "An exceptional huntress and runner who joined the hunt for the Calydonian boar. Her speed and skill made her one of mythology’s best-known heroines.",
        "origin": "Greek heroine",
        "image": "../images/atalanta.jpg"
    },
    {
        "name": "Bellerophon",
        "title": "Rider of Pegasus",
        "knownFor": "Defeating the Chimera",
        "bio": "A Corinthian hero who rode the winged horse Pegasus and defeated the fire-breathing Chimera. His later pride brought him misfortune.",
        "origin": "Greek hero",
        "image": "../images/bellerophon.jpg"
    },
    {
        "name": "Orpheus",
        "title": "The Legendary Musician",
        "knownFor": "Journey to the Underworld",
        "bio": "A musician whose songs could move living creatures and even the gods. He entered the Underworld hoping to bring back his wife, Eurydice.",
        "origin": "",
        "image": "../images/orpheus.jpg"
    },
    {
        "name": "Ajax the Great",
        "title": "The Mighty Warrior",
        "knownFor": "Defending the Greek army",
        "bio": "A powerful Greek fighter at Troy, noted for his huge shield and courage. He defended the Greek ships and stood against Hector in battle.",
        "origin": "Greek hero",
        "image": "../images/ajax.jpg"
    },
    {
        "name": "Agamemnon",
        "title": "Commander of the Greeks",
        "knownFor": "Leading the Trojan expedition",
        "bio": "King of Mycenae and commander of the Greek forces at Troy. His quarrel with Achilles helps set the events of the Iliad in motion.",
        "origin": "Greek king and warrior",
        "image": "../images/agamemnon.jpg"
    },
    {
        "name": "Menelaus",
        "title": "King of Sparta",
        "knownFor": "The Trojan War",
        "bio": "The Spartan king and husband of Helen. After Helen went to Troy with Paris, Menelaus joined the Greek expedition to bring her home.",
        "origin": "Greek king and warrior",
        "image": "../images/menelaus.jpg"
    },
    {
        "name": "Diomedes",
        "title": "Warrior of Argos",
        "knownFor": "His exploits in the Iliad",
        "bio": "A courageous Greek commander at Troy. With Athena’s help, he even wounded Aphrodite and Ares during battle.",
        "origin": "Greek hero",
        "image": "../images/diomedes.jpg"
    },
    {
        "name": "Aeneas",
        "title": "The Trojan Survivor",
        "knownFor": "Escape from fallen Troy",
        "bio": "A Trojan hero and son of Aphrodite who survived the fall of Troy. Later Roman tradition made his journey central to Rome’s legendary origins.",
        "origin": "Trojan hero",
        "image": "../images/aeneas.jpg"
    },
    {
        "name": "Patroclus",
        "title": "Companion of Achilles",
        "knownFor": "His sacrifice at Troy",
        "bio": "A close companion of Achilles who entered battle wearing Achilles’ armor. His death at the hands of Hector drove Achilles back into the war.",
        "origin": "Greek hero",
        "image": "../images/patroclus.jpg"
    },
    {
        "name": "Meleager",
        "title": "Hero of the Boar Hunt",
        "knownFor": "The Calydonian Boar",
        "bio": "A prince of Calydon who gathered great hunters to defeat a destructive boar. Atalanta played an important part in the hunt.",
        "origin": "Greek hero",
        "image": "../images/meleager.jpg"
    },
    {
        "name": "Cadmus",
        "title": "Founder of Thebes",
        "knownFor": "Founding Thebes",
        "bio": "A legendary founder of Thebes who killed a dragon and sowed its teeth in the earth. Armed warriors sprang up from the planted teeth.",
        "origin": "Greek hero",
        "image": "../images/cadmus.jpg"
    },
    {
        "name": "Ariadne",
        "title": "Helper of Theseus",
        "knownFor": "The Thread of the Labyrinth",
        "bio": "A Cretan princess who gave Theseus the thread that let him escape the Labyrinth after killing the Minotaur. Her story later became linked with Dionysus.",
        "origin": "Greek heroine",
        "image": "../images/ariadne.jpg"
    },
    {
        "name": "Hippolyta",
        "title": "Queen of the Amazons",
        "knownFor": "Her legendary war belt",
        "bio": "A warrior queen of the Amazons whose belt became the object of one of Heracles’ twelve labors. Ancient accounts differ on her later fate.",
        "origin": "Amazon heroine",
        "image": "../images/hippolyta.jpg"

        
    }
]`;

    const heroes = JSON.parse(textHeroes);
    console.log(heroes);
    

   
        const heroesContainer = document.getElementById("heroesContainer");
        heroes.forEach(function(hero) {
            heroesContainer.innerHTML += `
                <div class="character">
                <h2>${hero.name}</h2>
                <img src="${hero.image}" alt="${hero.name}">
                <p><strong>Title:</strong> ${hero.title}</p>
                <p><strong>Known For:</strong> ${hero.knownFor}</p>
                <p><strong>Origin:</strong> ${hero.origin}</p>
                <p><strong>Biography:</strong> ${hero.bio}</p>
            </div>
            `;
    });
});
