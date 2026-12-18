# Sicnorp

**[Download sicnorp.zip](../../releases/latest/download/sicnorp.zip)**

A dumb little Equicord plugin, vibe-coded for the meme.

Your friend calls. You hit the purple button. It declines the call and sends `sicnorp` in the same chat. That's the whole bit.

<img src="preview.png" width="270" alt="Incoming call with Decline, Accept and Sicnorp buttons">

In a group DM, everyone sees the message.

## Install

You'll need [Equicord built from source](https://docs.equicord.org/installing/).

1. Unzip `sicnorp.zip` into `src/userplugins/` inside Equicord. You should end up with `src/userplugins/sicnorp/index.tsx` and `style.css` next to it.
2. Run `pnpm build` from the Equicord folder.
3. Restart Discord. Sicnorp is on by default.

Using **Equibop**? [Point it at your local `dist` folder](https://equibop.org/wiki/linux/dev-build/). For **Equicord Web**, run `pnpm buildWeb` instead and reload the extension.

The button only shows up in the incoming call popup. To try it, leave a different chat open and get someone to call you.

[Discord's terms](https://discord.com/terms) prohibit unauthorized client mods.
