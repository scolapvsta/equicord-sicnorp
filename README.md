# Sicnorp

An Equicord plugin vibe-coded to sicnorp calls.

**[Download sicnorp.zip](../../releases/latest/download/sicnorp.zip)**

<img src="preview-en.png" width="270" alt="Incoming call with Decline, Accept and Sicnorp buttons">

## Install

You'll need [Equicord built from source](https://docs.equicord.org/installing/).

1. Unzip `sicnorp.zip` into `src/userplugins/` inside Equicord. You should end up with `src/userplugins/sicnorp/index.tsx` and `style.css` next to it.
2. Run `pnpm build` from the Equicord folder.
3. Restart Discord. Sicnorp is on by default.

Using **Equibop**? [Point it at your local `dist` folder](https://equibop.org/wiki/linux/dev-build/). For **Equicord Web**, run `pnpm buildWeb` instead and reload the extension.
