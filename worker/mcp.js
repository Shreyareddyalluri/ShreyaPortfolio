import { profile, experience, projects, education, skills } from '../data/profile.js'
import { checkFit, findEvidence } from '../lib/fit.js'

// Small stateless Model Context Protocol server (streamable HTTP, JSON replies).
// Read-only on purpose: agents can learn about Shreya but cannot act for anyone.
const VERSIONS = ['2025-06-18', '2025-11-25']
const str = (description) => ({ type: 'string', description })
const TOOLS = [
  { name: 'get_profile', description: `Get the published profile, experience, projects and education of ${profile.name}.`, inputSchema: { type: 'object', properties: {} } },
  { name: 'find_evidence', description: 'Find where a technology was used in work or projects.', inputSchema: { type: 'object', properties: { skill: str('Technology name, e.g. React') }, required: ['skill'] } },
  { name: 'check_job_fit', description: 'Compare a job description with published experience, including gaps.', inputSchema: { type: 'object', properties: { job_description: str('Full job description text') }, required: ['job_description'] } },
]

function callTool(name, args) {
  args = args || {}
  if (name === 'get_profile') return { profile, experience, projects, education, skills }
  if (name === 'find_evidence' && typeof args.skill === 'string') {
    return findEvidence(args.skill) || { skill: args.skill, status: 'unknown', note: 'Not a recognised technology name.' }
  }
  if (name === 'check_job_fit' && typeof args.job_description === 'string') return checkFit(args.job_description)
  return null
}

const reply = (id, result) => Response.json({ jsonrpc: '2.0', id, result })
const fail = (id, code, message, status = 200) => Response.json({ jsonrpc: '2.0', id, error: { code, message } }, { status })

export async function handleMcp(request) {
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { allow: 'POST' } })
  const raw = await request.text()
  if (raw.length > 30000) return fail(null, -32600, 'Request too large', 413)
  let msg
  try { msg = JSON.parse(raw) } catch { return fail(null, -32700, 'Parse error', 400) }
  if (!msg || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') return fail(null, -32600, 'Invalid request', 400)
  const { id, method } = msg
  const params = msg.params || {}
  if (id === undefined) return new Response(null, { status: 202 })

  if (method === 'initialize') {
    return reply(id, {
      protocolVersion: VERSIONS.includes(params.protocolVersion) ? params.protocolVersion : VERSIONS[0],
      capabilities: { tools: {} },
      serverInfo: { name: 'shreya-portfolio', version: '2.0.0' },
    })
  }
  if (method === 'ping') return reply(id, {})
  if (method === 'tools/list') return reply(id, { tools: TOOLS })
  if (method === 'tools/call') {
    const out = callTool(params.name, params.arguments)
    if (!out) return fail(id, -32602, 'Unknown tool or missing argument')
    return reply(id, { content: [{ type: 'text', text: JSON.stringify(out) }] })
  }
  return fail(id, -32601, 'Method not found')
}
