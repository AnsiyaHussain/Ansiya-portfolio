import './FloatingCode.css'

interface SnippetConfig {
  id: string
  text: string
  mobileVisible: boolean
}

const HERO_SNIPPETS: SnippetConfig[] = [
  {
    id: 'fc-1',
    text: 'def build_application():\n    return solution',
    mobileVisible: true,
  },
  {
    id: 'fc-2',
    text: 'class Developer:\n    name = "Ansiya"',
    mobileVisible: true,
  },
  {
    id: 'fc-3',
    text: 'from rest_framework import serializers',
    mobileVisible: false,
  },
  {
    id: 'fc-4',
    text: 'GET /api/projects/\nPOST /api/auth/login/',
    mobileVisible: false,
  },
  {
    id: 'fc-5',
    text: 'const [projects, setProjects] = useState([])',
    mobileVisible: false,
  },
  {
    id: 'fc-6',
    text: 'SELECT * FROM documents;\nPostgreSQL • REST API',
    mobileVisible: true,
  },
  {
    id: 'fc-7',
    text: 'git push origin main\n200 OK',
    mobileVisible: true,
  },
  {
    id: 'fc-8',
    text: 'async def process_document():\n    return context',
    mobileVisible: false,
  },
]

export function FloatingCode({ active }: { active: boolean }) {
  return (
    <div
      className={`fc-layer ${active ? 'is-active' : ''}`}
      aria-hidden="true"
    >
      {HERO_SNIPPETS.map(({ id, text, mobileVisible }) => (
        <pre
          key={id}
          className={`fc-snippet ${id} ${mobileVisible ? 'fc-mobile' : 'fc-desktop-only'}`}
        >
          {text}
        </pre>
      ))}
    </div>
  )
}
