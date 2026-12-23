import { experience, projects, skills } from '../data/profile.js'

// [label, pattern]. Labels missing from the profile are reported as gaps.
const TERMS = [
  ['React', /\breact(\.?js)?\b(?!\s*native)/i], ['React Native', /\breact native\b/i], ['Next.js', /\bnext\.?js\b/i],
  ['TypeScript', /\btypescript\b/i], ['JavaScript', /\bjavascript\b/i], ['Angular', /\bangular\b/i], ['Vue', /\bvue(\.?js)?\b/i],
  ['Node.js', /\bnode(\.?js)?\b/i], ['Python', /\bpython\b/i], ['Java', /\bjava\b(?!\s*script)/i], ['Spring Boot', /\b[Ss]pring\s?[Bb]oot\b|\bSpring\b(?!\s*(\d|semester|intern|term|break))/],
  ['FastAPI', /\bfastapi\b/i], ['Django', /\bdjango\b/i], ['REST APIs', /\b[Rr][Ee][Ss][Tt]([Ff][Uu][Ll])?[\s-]*([Aa][Pp][Ii]|[Ss]ervice)|\bRESTful\b|\bREST\b(?=\s*[\/,)])/], ['GraphQL', /\bgraphql\b/i],
  ['LangChain', /\blangchain\b/i], ['LangGraph', /\blanggraph\b/i], ['OpenAI API', /\bopenai\b/i], ['RAG', /\bRAG\b|retrieval[\s-]augmented/i],
  ['Vector embeddings', /\bembeddings?\b|\bvector (database|search|store)/i], ['PyTorch', /\bpytorch\b/i], ['TensorFlow', /\btensorflow\b/i], ['OpenCV', /\bopencv\b/i],
  ['AWS', /\baws\b|amazon web services/i], ['AWS Lambda', /\blambda\b/i], ['S3', /\bs3\b/i], ['Cognito', /\bcognito\b/i], ['CloudFront', /\bcloudfront\b/i],
  ['PostgreSQL', /\bpostgres(ql)?\b/i], ['MongoDB', /\bmongo(db)?\b/i], ['MySQL', /\bmysql\b/i], ['Redis', /\bredis\b/i],
  ['CI/CD', /\bci\s*\/\s*cd\b|continuous (integration|delivery|deployment)/i], ['Docker', /\bdocker\b/i], ['Kubernetes', /\bkubernetes\b|\bk8s\b/i],
  ['Jest', /\bjest\b/i], ['Cypress', /\bcypress\b/i], ['Git', /\bgit\b/i], ['Terraform', /\bterraform\b/i], ['Kafka', /\bkafka\b/i],
  ['Azure', /\bazure\b/i], ['GCP', /\bgcp\b|google cloud/i], ['Go', /\b[Gg]olang\b|\bGo\b(?=\s*[,/);]|\s+(and|or|preferred|required|experience)\b)/], ['Rust', /\brust\b/i],
  ['C#', /\bc#|(?<![\w])\.net\b|\bASP\.NET\b/i], ['C++', /\bc\+\+/i], ['Ruby', /\bruby\b/i], ['PHP', /\bphp\b/i], ['Swift', /\bSwift\b(?!ly)/], ['Kotlin', /\bkotlin\b/i],
  ['Spark', /\b[Pp]y[Ss]park\b|\bSpark\b/], ['Snowflake', /\bsnowflake\b/i], ['Databricks', /\bdatabricks\b/i],
  ['SQL', /\bSQL\b/i], ['HTML', /\bhtml5?\b/i], ['CSS', /\bcss3?\b/i], ['LLMs', /\bLLMs?\b|large language model/i],
  ['Machine learning', /\bmachine learning\b|\bdeep learning\b/i], ['Computer vision', /\bcomputer vision\b/i], ['Microservices', /\bmicro-?services?\b/i],
]

// Terms proven by a more specific mention in the published text.
const IMPLIED = {
  AWS: /\baws\b|\blambda\b|\bcognito\b|\bcloudfront\b/i,
  'REST APIs': /\bREST\b/,
  JavaScript: /\bjavascript\b|\btypescript\b|\bnode\.js\b/i,
  SQL: /\bsql\b|\bpostgresql\b|\bmysql\b|\bsqlite\b/i,
  LLMs: /\bllm\b|\blangchain\b|\bgpt-4\b/i,
  'Machine learning': /\bconvolutional\b|\byolov5\b|\btensorflow\b|\bpytorch\b/i,
  'Computer vision': /\bcomputer vision\b|\bopencv\b|\byolov5\b/i,
}

const sources = [
  ...experience.map((e) => ({ where: `${e.role}, ${e.company}`, kind: 'work', text: e.points.join(' ') })),
  ...projects.map((p) => ({ where: p.name, kind: 'project', text: `${p.summary} ${p.stack.join(', ')}` })),
]
const listed = Object.values(skills).flat().join(', ')

export function findEvidence(label) {
  const term = TERMS.find(([l]) => l.toLowerCase() === String(label).trim().toLowerCase())
  if (!term) return null
  const [name, re] = term
  const match = IMPLIED[name] || re
  const evidence = sources.filter((s) => match.test(s.text)).map(({ where, kind }) => ({ where, kind }))
  const status = evidence.length ? 'evidence' : match.test(listed) ? 'listed' : 'gap'
  return { skill: name, status, evidence }
}

export function checkFit(jobDescription) {
  const text = String(jobDescription || '').slice(0, 20000)
  const found = TERMS.filter(([, re]) => re.test(text)).map(([label]) => findEvidence(label))
  return {
    recognised: found.length,
    evidence: found.filter((f) => f.status === 'evidence'),
    listedOnly: found.filter((f) => f.status === 'listed'),
    gaps: found.filter((f) => f.status === 'gap').map((f) => f.skill),
    note: 'Keyword match against published experience. It does not judge seniority, years, work authorization or soft skills, and it only recognises common technologies.',
  }
}
