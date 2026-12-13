let goodData = document.getElementById("data");
let badData = document.getElementById("baddata");

// JokeAPI v2 answers with a two-part joke: setup, then delivery.
const GOOD_URL = "https://v2.jokeapi.dev/joke/Pun,Programming,Misc?type=twopart&blacklistFlags=nsfw,religious,political,racist,sexist,explicit";
const BAD_URL = "https://v2.jokeapi.dev/joke/Spooky?type=twopart&blacklistFlags=nsfw,religious,political,racist,sexist,explicit";

// Shown when the request fails, so a section never sits empty.
const GOOD_FALLBACK = [
    { type: "Pun", setup: "Why did the developer go broke?", punchline: "Because he used up all his cache." },
    { type: "Programming", setup: "How many programmers does it take to change a light bulb?", punchline: "None, that is a hardware problem." },
    { type: "Pun", setup: "What do you call a fake noodle?", punchline: "An impasta." }
];

const BAD_FALLBACK = [
    { type: "Dark", setup: "My boss told me to have a good day.", punchline: "So I went home." },
    { type: "Dark", setup: "I have a joke about unemployment.", punchline: "But it does not work." },
    { type: "Dark", setup: "My wallet is like an onion.", punchline: "Opening it makes me cry." }
];

let fallbackIndex = { good: 0, bad: 0 };

function jokeBox(joke, buttonId, label) {
    return `
        <h2>${joke.type}</h2>
        <h3>${joke.setup}</h3>
        <p>${joke.punchline}</p>
        <h6>${joke.id !== undefined ? joke.id : ""}</h6>
        <button id="${buttonId}">${label}</button>
    `;
}

async function getJoke(url, target, buttonId, label, fallbacks, key) {
    let joke = null;

    try {
        let res = await fetch(url);
        if (!res.ok) throw new Error("joke request failed");
        let data = await res.json();

        if (data.error || data.type !== "twopart") throw new Error("unusable joke response");

        joke = { type: data.category, setup: data.setup, punchline: data.delivery, id: data.id };
    } catch (error) {
        console.error(error);
        joke = fallbacks[fallbackIndex[key] % fallbacks.length];
        fallbackIndex[key] += 1;
    }

    target.innerHTML = jokeBox(joke, buttonId, label);
    document.getElementById(buttonId).addEventListener("click", function () {
        getJoke(url, target, buttonId, label, fallbacks, key);
    });
}

function getGoodJoke() {
    getJoke(GOOD_URL, goodData, "btn", "Change the good joke", GOOD_FALLBACK, "good");
}

function getBadJoke() {
    getJoke(BAD_URL, badData, "btnbad", "Change the bad joke", BAD_FALLBACK, "bad");
}

getGoodJoke();
getBadJoke();
