export const STATS_PERIODS = ['week', 'month', 'six-months', 'year', 'all-time'] as const
export const STATS_KINDS = ['songs', 'artists', 'albums'] as const
export const STATS_PAGE_SIZE = 50

export type StatsPeriod = typeof STATS_PERIODS[number]
export type StatsKind = typeof STATS_KINDS[number]
export type StatsEntry = { id: string | null; name: string; artist: string; plays: number; ms: number | null }
export type ListeningStats = { plays: number; songs: number; ms: number | null; entries: StatsEntry[]; hasMore: boolean }
