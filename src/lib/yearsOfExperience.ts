import { site } from '@/data/site'

const MS_PER_YEAR = 365.25 * 24 * 60 * 60 * 1000

/** Years since the career start, rounded to the nearest half year ("4.5", "5"). */
export function yearsOfExperience(now = new Date()) {
  const years = (now.getTime() - new Date(site.careerStart).getTime()) / MS_PER_YEAR
  const half = Math.round(years * 2) / 2
  return Number.isInteger(half) ? String(half) : half.toFixed(1)
}
