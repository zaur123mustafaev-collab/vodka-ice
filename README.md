# Vodka Ice

<img src="launcher/src-tauri/icons/icon.png" width="128" align="right" alt="">

A fan edition of **Vodka Continued 1.1.3** with its own look, steadier controls and quicker city loading. Windows, free and open source.

**The game is not included.** You need your own copy. The launcher looks for it on your disks the first time it opens.

*[Описание на русском](#по-русски)*

## Install

1. Download `Vodka-Ice-Setup.exe` from [Releases](../../releases) and run it. No administrator rights are needed.
2. Open **Vodka Ice** from the desktop.
3. The launcher finds the game by itself, or choose its folder by hand.

NVIDIA, AMD, Intel and Microsoft runtimes are not bundled. The launcher downloads the ones your card needs from their official packages.

## The file is not signed

Windows SmartScreen may say "unknown publisher", because the project has no paid code signing certificate. Some antivirus programs may also dislike new unsigned programs. Nobody can promise that none of them will. What you can do:

- compare the file with `SHA256SUMS.txt` from the same release: `Get-FileHash .\Vodka-Ice-Setup.exe`
- read or build the source in this repository
- check the file with a scanner you trust before you run it

## What is different from Vodka Continued

- A new launcher and new panels in the game: a small FPS capsule, ice panes, a bottle in a block of ice, and snow around New Year.
- The launcher searches the PC's fixed disks for the game on first launch.
- Hold the throw key and the character aims and throws. A short press still detonates.
- Smoother mouse look when the frame rate drops below about 35 FPS.
- Textures: detail rises sooner while driving, and the decoded texture store is read into free memory at launch.
- FSR frame generation uses the real frame's pixels where the interpolated ones were guessed.
- No self-update and no crash report upload.

## Known problems

- Tested on **one PC only**: i7-9700K, RTX 2070 SUPER, 32 GB RAM, Windows 11. The Linux parts of the source are untouched and untested.
- The one-key throw, the read-ahead and the new panels passed automated tests. They had no long play session before this release.
- Textures can still flicker in the sky, and small square specks can appear around leaves with FSR frame generation.
- Back up your saves before you try it.

## Build

Rust (see `rust-toolchain.toml`), Node.js, pnpm and the Visual Studio C++ tools. See [CONTRIBUTING.md](CONTRIBUTING.md) and [docs](docs). The installer script is `scripts/vodka-ice-setup.nsi`.

## Credits and licence

Based on **Vodka Continued** by ClemEsBot1 and contributors, which continues **VODKA** by skuza and contributors. Almost all of the work here is theirs. Their own description is kept in [docs/VODKA-CONTINUED.md](docs/VODKA-CONTINUED.md), and further credits are in the changelog and the `licenses` files. This edition is not made or endorsed by them, so please do not send them reports about it.

GPL-3.0-or-later, see [LICENSE](LICENSE). Changed from the original in December 2026.

Not affiliated with the game's developer or publisher, NVIDIA, AMD, Intel or Microsoft.

**AI Disclosure.** The changes of this edition were written with Claude Opus 5.6 in Claude Code.

---

## По-русски

**Vodka Ice** — фанатская версия **Vodka Continued 1.1.3** со своим дизайном, более удобным управлением и ускоренной загрузкой города. Бесплатно, код открыт.

**Самой игры здесь нет**, нужна своя копия. При первом запуске лаунчер сам найдёт её на дисках.

1. Скачай `Vodka-Ice-Setup.exe` в разделе [Releases](../../releases) и запусти. Права администратора не нужны.
2. Открой **Vodka Ice** с рабочего стола.

**Подписи у файла нет:** сертификат платный. Windows может написать «неизвестный издатель», а отдельные антивирусы могут ругаться на новую программу. Сверь файл с `SHA256SUMS.txt` или собери его из исходников сам.

Проверено только на одном ПК. Перед первым запуском сделай копию сохранений.
