export interface LeaderboardEntry {
  rank: number
  name: string
  score: number
  isCurrentUser?: boolean
}

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, name: 'Yasin', score: 45200 },
  { rank: 2, name: 'Rani', score: 42150 },
  { rank: 3, name: 'Omar', score: 38900 },
  { rank: 4, name: 'Sara', score: 31200 },
  { rank: 5, name: 'Mehmet', score: 28750 },
  { rank: 6, name: 'Selin', score: 24300 },
  { rank: 7, name: 'Hamza', score: 19800 },
  { rank: 8, name: 'Fatima', score: 16400 },
  { rank: 9, name: 'Amir', score: 13200 },
  { rank: 10, name: 'Zeynep', score: 9850 },
]
