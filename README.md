<p align="center">
  <img src="./assets/hero.png" alt="Retrace" width="100%" />
</p>

Find the music you used to play. Retrace builds playlists from your Spotify listening history, not your likes.

[Open Retrace](https://retrace.squeakyfiddlepro.me)

## How it works

Import Spotify’s **Extended Streaming History** to start with your oldest plays. Find forgotten favorites, look for deep cuts, pick an era, or choose **All time** to rank tracks by total plays. Narrow the list to one artist, then download the Spotify links to import them through Soundiiz.

**Stats** ranks songs, artists, and albums by play count for the past week, month, six months, year, or all time. Listening time includes plays with a recorded duration. Album rankings use album and artist names because the archive has no release IDs.

The ZIP stays on your device. Only the music play records go to your private database. If you want to keep collecting new plays, connect ListenBrainz. Its hosted listening history is public.

## Development

```sh
bun install --frozen-lockfile
bun test
bun run dev
```

The app uses Cloudflare Workers, Turso, and Discord for owner sign-in. See the [setup guide](docs/setup.md) for configuration and sample data.
