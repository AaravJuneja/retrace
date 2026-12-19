<p align="center">
  <img src="./assets/hero.png" alt="Retrace" width="100%" />
</p>

Find the music you used to play and see what you listen to most. Retrace uses your Spotify listening history, not your likes.

[Open Retrace](https://retrace.squeakyfiddlepro.me)

## How it works

- **Rediscover:** Find forgotten favorites, look for deep cuts, pick an era, or choose **All time** to rank songs with at least one qualifying play, including recently played tracks. Filter by one exact artist, then copy or download Spotify links in parts of up to 200 tracks for Soundiiz Free.
- **[Stats](https://retrace.squeakyfiddlepro.me/stats):** Rank songs, artists, and albums by play count for the past week, month, six months, year, or all time. See totals for plays, unique songs, and recorded listening time. Start with 50 results and load more or all.
- **Archive:** Import Spotify’s **Extended Streaming History** to start with your oldest plays. The ZIP stays on your device; only normalized music plays go to your private database. Connect ListenBrainz to keep collecting new plays. Listening history on ListenBrainz is public.

**Live sync:** [Reconnect Spotify in ListenBrainz](https://listenbrainz.org/settings/music-services/details/) **every six months**. If the connection expires, new plays may be missing from your history.

## Development

The Worker uses Hono 5.0.4. The build uses Vite 8.4.5, the Cloudflare Vite plugin 2.2.2, and `cf` 1.3.0 from `bun.lock`.

```sh
bun install --frozen-lockfile
bun test
bun run dev
```

The app uses Cloudflare Workers, Turso, and Discord for owner sign-in. See the [setup guide](docs/setup.md) for configuration and sample data.
