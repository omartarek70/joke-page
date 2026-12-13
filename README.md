# Joke page

Two feeds of jokes on one page: a "good joke" button and a "bad joke" button. Every press fetches a fresh two-part joke and shows it in the card. One static page, no build step, no backend, no API key.

**Live:** https://omartarek70.github.io/joke-page/

## What is in here

```
index.html     the page: navbar, intro, two joke sections
css/style.css  the layout (dark background, rotated sticker cards)
css/all.min.css, webfonts/   Font Awesome
js/script.js   the two fetches and the rendering
```

## How the jokes work

Both sections ask [JokeAPI v2](https://v2.jokeapi.dev/) for a random two-part joke, with the explicit, nsfw, religious, political, racist and sexist flags blacklisted:

- the good section draws from Pun, Programming and Misc
- the bad section draws from Spooky

The card shows the category, the setup, the punchline and the joke id, which is the shape the page already had. If the request fails, a short built-in joke is shown instead, so a section never sits empty or broken.

## Running it

Any static server:

```
python3 -m http.server 8000
```

then open http://localhost:8000/.

## Notes

Two things were wrong with the page as it shipped. The script called `official-joke-api.appspot.com`, which now answers `503 Service Error`, so both cards stayed empty. And the hero paragraph was lorem ipsum. The script now uses a working keyless source with a fallback, the paragraph is real copy, and the Joker film poster that stood beside the intro was removed: it is Warner Bros. marketing art for the 2019 film, not the page author's own image. The markup, styling and design are otherwise his.

Demo project by Omar Tarek.
