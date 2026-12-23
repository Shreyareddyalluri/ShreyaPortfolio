import { profile, experience, projects, education, skills, siteUrl } from '../../data/profile.js'

export const dynamic = 'force-static'

// JSON Resume shape (jsonresume.org).
export function GET() {
  return Response.json({
    basics: {
      name: profile.name, label: profile.title, email: profile.email, summary: profile.summary, url: siteUrl,
      location: { city: 'Atlanta', region: 'GA', countryCode: 'US' },
      profiles: [{ network: 'GitHub', url: profile.links.github }, { network: 'LinkedIn', url: profile.links.linkedin }, { network: 'LeetCode', url: profile.links.leetcode }],
    },
    work: experience.map((e) => ({ name: e.company, position: e.role, startDate: e.start, ...(e.end && { endDate: e.end }), highlights: e.points })),
    education: education.map((e) => ({
      institution: e.school, studyType: e.level, area: e.area, score: e.score,
      ...(e.start && { startDate: e.start, endDate: e.end }),
    })),
    skills: Object.entries(skills).map(([name, keywords]) => ({ name, keywords })),
    projects: projects.map((p) => ({ name: p.name, description: p.summary, keywords: p.stack })),
  })
}
