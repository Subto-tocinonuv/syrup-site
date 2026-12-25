# Syrup Community Site

The site reads `mods.json` for mod details and `versions.json` for available mod packages and compatibility.

Every mod entry in `mods.json` must include a four-part `version` (`x.x.x.x`) and an `icon` PNG path. Every release in `versions.json` must include the same mod `version`, the supported `gameVersion`, the required four-part `syrupVersion`, and a `.syrup` `file` path. The page disables downloads and shows a notice when a selected release does not match the current game or Syrup version in `versions.json`.

Each compiled mod source folder must have `mod.ini` with a required `version=x.x.x.x` and a root `icon.png`. SyrupCompiler packages both into the `.syrup` file.

## Publish for free with GitHub Pages

Upload all files and folders in this directory to the root of your public `syrup-site` repository. Then open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`. New commits to the repository update the public site.

Community contributors can propose a new mod by adding its PNG, `.syrup` release, and required records to `mods.json` and `versions.json` in a pull request. Review submissions before accepting them.
