import { useEffect, useState } from 'react'
import { fallbackPortfolio } from '../data/fallbackPortfolio'

function mergeWithFallback(api) {
  if (!api || api._fallback) return { ...fallbackPortfolio, _source: 'fallback' }
  const hasProjects = Array.isArray(api.projects) && api.projects.length > 0
  const hasSkills = Array.isArray(api.skills) && api.skills.length > 0
  return {
    ...fallbackPortfolio,
    ...api,
    profile: { ...fallbackPortfolio.profile, ...(api.profile || {}) },
    socials: api.socials?.length ? api.socials : fallbackPortfolio.socials,
    skills: hasSkills ? api.skills : fallbackPortfolio.skills,
    projects: hasProjects ? api.projects : fallbackPortfolio.projects,
    education: api.education?.length ? api.education : fallbackPortfolio.education,
    training: api.training?.length ? api.training : fallbackPortfolio.training,
    certificates: api.certificates?.length ? api.certificates : fallbackPortfolio.certificates,
    extracurricular: api.extracurricular?.length ? api.extracurricular : fallbackPortfolio.extracurricular,
    _source: 'api',
  }
}

export function usePortfolio() {
  const [data, setData] = useState(() => ({
    ...fallbackPortfolio,
    _source: 'fallback',
    loading: true,
  }))

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const apiRoot = import.meta.env.VITE_API_URL ?? ''
        const res = await fetch(`${apiRoot}/api/portfolio`)
        if (!res.ok) throw new Error(String(res.status))
        const json = await res.json()
        if (!cancelled) setData({ ...mergeWithFallback(json), loading: false })
      } catch {
        if (!cancelled) setData({ ...fallbackPortfolio, _source: 'fallback', loading: false })
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return data
}
