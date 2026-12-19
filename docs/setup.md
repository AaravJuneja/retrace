# Set up Retrace

## Run locally

```sh
bun install --frozen-lockfile
bun test
bun run dev
```

Copy `.dev.vars.example` to `.dev.vars` and set the values below. Register `http://localhost:5173/api/auth/discord/callback` in Discord.

## Set up the hosted app

Use the project-local `cf` 1.3.0 CLI installed by Bun. It requires Node.js 22.19.0 or newer.

1. Set `name`, `domains`, and `APP_ORIGIN` in `cloudflare.config.ts`. To use a `workers.dev` address, remove `domains` and enable `workersDev`. Run `bun run deploy`.
2. In the [Discord Developer Portal](https://discord.com/developers/applications), create an application and add `https://YOUR-HOST/api/auth/discord/callback` under **OAuth2 → Redirects**. For the Retrace deployment, use `https://retrace.squeakyfiddlepro.me/api/auth/discord/callback`. Leave **Public Client** off. Enable Developer Mode in Discord, then right-click your own profile and choose **Copy User ID**. No bot or server installation is needed.
3. Sign in to the [Turso CLI](https://docs.turso.tech/cli/introduction), create a database, and apply the schema:

   ```sh
   turso auth login
   turso db create retrace
   turso db shell retrace < schema.sql
   turso db show retrace --url
   turso db tokens create retrace
   ```

4. Set each Worker value with `bun run cf workers secrets update NAME`:

   | Name | Value |
   | --- | --- |
   | `DISCORD_CLIENT_ID` | Application ID from the Developer Portal |
   | `DISCORD_CLIENT_SECRET` | OAuth2 client secret from the Developer Portal |
   | `DISCORD_OWNER_ID` | Your Discord user ID, not the application ID |
   | `SESSION_SECRET` | Random secret, for example from `openssl rand -hex 32` |
   | `TURSO_DATABASE_URL` | URL from `turso db show retrace --url` |
   | `TURSO_AUTH_TOKEN` | Database token from `turso db tokens create retrace` |
   | `LISTENBRAINZ_USER` | Optional. Your public ListenBrainz username |

Run `bun run fixture` to create a sample ZIP for testing the import, rankings, and playlist export.

## Import and sync

- Import the **Extended Streaming History** ZIP or its audio JSON files under **Archive**. Mark it complete if you selected the whole export. Interrupted imports resume when you reselect the same files.
- To collect new plays, open [Connect services](https://listenbrainz.org/settings/music-services/details/), choose Spotify → **Record listening history**, and set `LISTENBRAINZ_USER`. Retrace catches up when opened and pulls one page every three hours.
- If Turso archives the database after inactivity, run `turso group unarchive <group-name>`.

**Reconnect Spotify every six months.** [Spotify authorization expires](https://blog.metabrainz.org/2026/07/19/spotify-users-will-need-to-reconnect-every-6-months-to-listenbrainz/). When ListenBrainz emails you a reminder, disconnect and reconnect Spotify in [Music services settings](https://listenbrainz.org/settings/music-services/details/) before the connection expires to avoid gaps. **Sync now** in Retrace pulls plays from ListenBrainz but cannot renew the Spotify connection.

## Rankings and playlists

- **Stats** defaults to **All time**. Switch between **Top songs**, **Top artists**, and **Top albums**, or change the range to the past week, month, six months, or year. Each ranking starts with 50 entries. Use **Load 50 more** or **Load all** to expand it. Totals cover the full selected period.
- Archive plays count at 30 seconds or more. ListenBrainz plays count too, but its feed does not provide played duration. **Recorded time** sums only known durations from qualifying plays.
- Stats uses the recorded primary artist and groups albums by album and artist name because the archive has no release IDs. Exact artist filtering in **Rediscover** uses additional credits where available, but can miss guest appearances in older plays.
- Displayed dates, era filters, and the start of each recent Stats period use your browser’s time zone. Retrace sends timestamp bounds without saving your time zone.
- In **Rediscover**, **All time** includes tracks with at least one qualifying play and no quiet period. It ranks them by total plays and starts with the maximum playlist length.
- Drafts can contain up to [10,000 tracks](https://community.spotify.com/forum/en/kb/articles/792-is-there-a-save-limit-on-spotify). Retrace splits drafts into parts of up to [200 tracks per free Soundiiz transfer](https://support.soundiiz.com/hc/en-us/articles/360017513680). Download or copy each part in order. In [Soundiiz](https://soundiiz.com/webapp/playlists), choose **Import Playlist → From File** for the TXT or **From Plain Text** to paste links. Review the tracks and create a new Spotify playlist for each part. To combine them, use **Add to other playlist** in Spotify.
