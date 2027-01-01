# Natel: the contact editor your CardDAV server is missing

Natel is a lightweight, self-hosted web app for editing contacts on your
existing CardDAV server. Tested with Baïkal, Radicale, Xandikos and Nextcloud.

- [Try the demo](https://demo.natel.app/contacts)
- [View on GitHub](https://github.com/KewinDousse/natel)

## Why Natel

Your CardDAV server may have no web interface for editing contacts. Natel is
that interface: a CardDAV web client to manage your contacts from any browser.

- **The same contacts.** Natel reads and writes the contacts on your CardDAV server. Your phone and computer keep syncing them, as today.
- **Nothing to migrate.** Sign in with your CardDAV account. Natel stores no contacts itself.
- **Contacts only.** No calendar, no tasks, no offline mode.

## What it does

### For a contact

- **Photo:** add one and crop it. Large photos are scaled down and keep their orientation.
- **Details:** names, phones, emails, addresses, websites, birthdays and notes.
- **iPhone and Android:** keeps what iPhone and DAVx⁵ write: custom labels, birthdays without a year.
- **Groups:** add it to a group or take it out, as group cards (Apple, DAVx⁵) or categories (Nextcloud).
- **Move to another book:** move it there without exporting and importing it again.

### For an address book

- **All your books:** switch between the address books on your account.
- **New contacts:** create one, or delete those you no longer need.
- **Search:** names, phone numbers, email addresses and organisations.
- **Filter and sort:** show one group, sorted by first or last name.
- **Import and export:** import a vCard (`.vcf`) file with a preview that flags likely duplicates, or export the whole book.

On phone and desktop, in English or French, light or dark, with keyboard
shortcuts. Installable as an app.

## Your data

### Your contacts

- **Keeps the details it doesn't show.** Other apps can add their own fields to a contact. Natel leaves them in place when you save. Automated tests check this.
- **Warns you about conflicting edits.** If a contact changed on your phone while you were editing it, Natel shows you the differences and you choose what to keep.
- **Tested on real servers.** [Baïkal](https://natel.app/baikal/), [Radicale](https://natel.app/radicale/), [Xandikos](https://natel.app/xandikos/) and Nextcloud, in CI. SOGo has a known bug with deletes: see [compatibility](https://github.com/KewinDousse/natel/blob/main/docs/compatibility.md).

### Your password and privacy

- **Your password stays off disk.** Natel only keeps it in memory, while you're signed in.
- **No analytics in the app.** Your server only checks for new releases, and natel.app counts those checks. You can [turn this off](https://github.com/KewinDousse/natel/blob/main/docs/deployment.md#update-checks).

## Self-host

- Compressed image: 30 MB
- RAM at idle: ~16 MB

Measured on linux/amd64, 1 January 2027.

### Docker

In a `compose.yaml`, set `CARDDAV_URL` to your CardDAV server's origin:

```yaml
services:
  natel:
    image: ghcr.io/kewindousse/natel:0.9
    restart: unless-stopped
    environment:
      CARDDAV_URL: https://dav.example.com
    ports:
      - "127.0.0.1:8080:8080"
```

```sh
docker compose up -d
```

Then open `http://localhost:8080` and sign in with your CardDAV account. For
HTTPS, reverse proxies and other options, see the
[deployment guide](https://github.com/KewinDousse/natel/blob/main/docs/deployment.md).

### Bare metal

You need Node 24 with pnpm, Go 1.27.5 and Caddy 2.11.7 or later.

1. Check out a release tag, then run `pnpm build` for the app and `go build` for `natel-session`.
2. Copy `dist/` into a folder of its own, never the repository, with the `Caddyfile`, `natel.caddy` and `natel-session`.
3. Run Caddy under `natel-session` in its systemd service, with `CARDDAV_URL` set, then restart Caddy.

Every command and setting:
[running without Docker](https://github.com/KewinDousse/natel/blob/main/docs/bare-metal.md).

**Beta software.** Export your address books, or back up your server, before
your first edit.

---

Natel is open source, under the
[MIT license](https://github.com/KewinDousse/natel/blob/main/LICENSE).
[GitHub](https://github.com/KewinDousse/natel) ·
[Demo](https://demo.natel.app/contacts) ·
[Docs](https://github.com/KewinDousse/natel/tree/main/docs) ·
[Changelog](https://github.com/KewinDousse/natel/blob/main/CHANGELOG.md) ·
[Privacy](https://natel.app/privacy/) ·
[Contact](mailto:contact@natel.app)
