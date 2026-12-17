# ASTRA · The Asura War

This folder contains the complete tracked ASTRA game files exported from the original repository. The latest game is `index.html`; the numbered HTML files are historical versions. `astra-audio.js` and `peerjs.min.js` must remain next to `index.html`.

## Move to a new GitHub repository

1. Extract this ZIP. Upload the contents of the extracted folder to the root of your new repository (not the ZIP itself).
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select your default branch and `/ (root)`, and save.
3. Open the GitHub Pages URL shown in Settings after deployment finishes.

You can also run `python3 -m http.server 8000` here and visit `http://localhost:8000/` on your own computer.

## Important

- GitHub Pages publishes files but does not provide account authentication by itself. GitHub account sign-in still requires the OAuth setup described in `SETUP-ACCOUNT.md`, including configuration for the new site. No credentials are included.
- Online co-op and race use PeerJS; real internet connectivity was not verified in the export environment.
- Run `sh lint.sh` for the syntax and strict-mode checks (requires Node.js and network access to npm).
- `split/` is an additional copy; the root `index.html` is the game entry point.
