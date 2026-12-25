# TheDIVINEcasteR

Source for https://souravak.github.io/thedivinecaster/. Built with Vite and React. Data comes from Firebase Firestore.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Installs everything (Node 22.12 or newer) |
| `npm start` | Runs the site on your computer |
| `npm run build` | Builds the site into `build` |
| `npm run preview` | Shows the built site on your computer |
| `npm run check:videos` | Checks which listed YouTube videos are public |
| `npm run deploy` | Checks videos, builds, publishes to the `gh-pages` branch, then raises the version number in Firestore |

The last step of a deploy needs `src/serviceAccountKey.json`. Git ignores that file. Never commit it or share it.

## Where things are

- `src/pages`: one file per page
- `src/lib/backend.js`: every call to Firebase and EmailJS
- `src/data`: page titles, profile links, the saved product list and the video check
- `scripts`: build and deploy steps
- `firestore.rules`: a draft of the database rules. It does nothing until you publish it in the Firebase console

## Private data

The links on the Private data page are stored in Firestore (`private-data/links`), not in this code.
Publish the rules first, then sign in at `/admin` and import `private-links.local.json`. Git ignores that file.

Store photos are explained in [STORE_IMAGES.md](STORE_IMAGES.md).
