# Carinhas museum

Standalone version of the Carinhas digital museum: a small pixel-art museum
where you walk around and press "A" to learn about each painting.

It is plain HTML, CSS and JavaScript — no build step, no packages and no
external services.

## Running

Open `index.html` in a browser, or serve this folder with any static server:

```sh
python3 -m http.server 8000
```

## Controls

- Arrow keys or the on-screen arrows: move around the museum.
- `A` or the "A" button: read about the painting in front of you.
- `Escape` or the "Esc" button: close the information panel.

Visiting the page with `/en` in the URL shows the English text; otherwise it
uses Portuguese.

## Notes

- The eight interactive paintings are saved in the browser through
  `localStorage`, per painting. They are not shared between devices.
- The email form only shows a local confirmation; it does not send the address
  anywhere.

## Credits

- Paintings by [Isabela Reinhold](https://www.instagram.com/carinhas.co/)
- Museum by [Cleyson Reinhold](https://cgreinhold.dev/)
