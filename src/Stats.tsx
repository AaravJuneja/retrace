import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { spotifyUrl } from '../shared/history'
import { STATS_KINDS, STATS_PAGE_SIZE, STATS_PERIODS, type StatsKind, type StatsPeriod } from '../shared/stats'
import { errorText, readStats } from './api'

const periods: Record<StatsPeriod, string> = { week: 'Past week', month: 'Past month', 'six-months': 'Past 6 months', year: 'Past year', 'all-time': 'All time' }
const kinds: Record<StatsKind, string> = { songs: 'Top songs', artists: 'Top artists', albums: 'Top albums' }
const names: Record<StatsKind, string> = { songs: 'Song', artists: 'Artist', albums: 'Album' }

function recordedTime(ms: number | null) {
  if (ms === null) return 'Unavailable'
  const mins = Math.floor(ms / 60_000)
  if (mins === 0) return `${Math.floor(ms / 1000)} sec`
  const hours = Math.floor(mins / 60)
  return hours ? `${hours.toLocaleString()} hr ${mins % 60} min` : `${mins} min`
}

export function Stats() {
  const [period, setPeriod] = useState<StatsPeriod>('all-time')
  const [kind, setKind] = useState<StatsKind>('songs')
  const [limit, setLimit] = useState<number | null>(STATS_PAGE_SIZE)
  const { data, isPending, isPlaceholderData, isError, error, refetch } = useQuery({
    queryKey: ['stats', period, kind, limit],
    queryFn: () => readStats(period, kind, limit),
    placeholderData: (previous, query) => query?.queryKey[1] === period && query.queryKey[2] === kind ? previous : undefined,
  })
  const topPlays = data?.entries[0]?.plays ?? 1

  return <main className="wrap main stats">
    <h1>Listening stats</h1>
    <div className="modes stats-periods" role="group" aria-label="Time range">
      {STATS_PERIODS.map((id) => <button key={id} aria-pressed={id === period} onClick={() => { if (id !== period) { setPeriod(id); setLimit(STATS_PAGE_SIZE) } }}>{periods[id]}</button>)}
    </div>
    <dl className="stats-summary" aria-label={`${periods[period]} totals`} aria-busy={isPending}>
      <div><dt>Plays</dt><dd>{data?.plays.toLocaleString() ?? '…'}</dd></div>
      <div><dt>Unique songs</dt><dd>{data?.songs.toLocaleString() ?? '…'}</dd></div>
      <div><dt>Recorded time</dt><dd>{data ? recordedTime(data.ms) : '…'}</dd></div>
    </dl>
    <section className="stats-rankings" aria-label="Listening rankings">
      <div className="modes" role="group" aria-label="Ranking">
        {STATS_KINDS.map((id) => <button key={id} aria-pressed={id === kind} onClick={() => { if (id !== kind) { setKind(id); setLimit(STATS_PAGE_SIZE) } }}>{kinds[id]}</button>)}
      </div>
      {isPending && <p role="status">Loading listening stats…</p>}
      {isError && <p role="alert" className="notice">{errorText(error)} <button onClick={() => void refetch()}>Retry</button></p>}
      {data && (data.entries.length ? <table>
        <caption className="sr-only">{kinds[kind]} for {periods[period].toLowerCase()}, ranked by play count</caption>
        <thead><tr><th scope="col" className="index">#</th><th scope="col">{names[kind]}</th><th scope="col">Plays</th><th scope="col">Recorded time</th></tr></thead>
        <tbody>{data.entries.map((entry, index) => <tr key={entry.id ?? JSON.stringify([entry.name, entry.artist])}>
          <td className="index">{index + 1}</td>
          <td>{entry.id ? <a className="track" href={spotifyUrl(entry.id)} target="_blank" rel="noreferrer">{entry.name || 'Untitled track'}</a> : <strong>{entry.name}</strong>}
            {entry.artist && <span className="track-meta">{entry.artist}</span>}</td>
          <td>{entry.plays.toLocaleString()}<span className="play-bar" aria-hidden="true"><span style={{ width: `${100 * entry.plays / topPlays}%` }} /></span></td>
          <td>{recordedTime(entry.ms)}</td>
        </tr>)}</tbody>
      </table> : <p className="notice">{data.plays ? 'No names were recorded for this ranking.' : 'No qualifying plays recorded for this period.'}</p>)}
      {data?.hasMore && <div className="row stats-more">
        <button disabled={isPlaceholderData} onClick={() => setLimit(data.entries.length + STATS_PAGE_SIZE)}>Load {STATS_PAGE_SIZE} more</button>
        <button disabled={isPlaceholderData} onClick={() => setLimit(null)}>Load all</button>
        {isPlaceholderData && <span role="status">Loading more…</span>}
      </div>}
    </section>
  </main>
}
