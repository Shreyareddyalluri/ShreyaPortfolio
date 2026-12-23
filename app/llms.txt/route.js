import { profile, experience, projects, education, skills, siteUrl } from '../../data/profile.js'

export const dynamic = 'force-static'

export function GET() {
  const md = [
    `# ${profile.name}`,
    `> ${profile.title}. ${profile.location}. ${profile.relocation}.`,
    profile.summary,
    '## Experience',
    ...experience.map((e) => `### ${e.role}, ${e.company} (${e.period})\n${e.points.map((p) => `- ${p}`).join('\n')}`),
    '## Projects',
    ...projects.map((p) => `- **${p.name}** (${p.kind}): ${p.summary} Stack: ${p.stack.join(', ')}.`),
    '## Education',
    ...education.map((e) => `- ${e.degree}, ${e.school}. ${e.detail}`),
    '## Skills',
    ...Object.entries(skills).map(([k, v]) => `- ${k}: ${v.join(', ')}`),
    '## For agents',
    `- Structured profile: ${siteUrl}/profile.json\n- MCP server (read-only): ${siteUrl}/api/mcp`,
    `## Contact\n- ${profile.email}\n- LinkedIn: ${profile.links.linkedin}\n- GitHub: ${profile.links.github}\n- Résumé: ${profile.links.resume}`,
  ].join('\n\n')
  return new Response(md, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
