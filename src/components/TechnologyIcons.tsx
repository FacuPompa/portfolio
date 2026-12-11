import { Bot, Database, Layers3 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { IconType } from 'react-icons'
import {
  SiCss,
  SiDocker,
  SiFedora,
  SiGit,
  SiGithubactions,
  SiHtml5,
  SiHibernate,
  SiJavascript,
  SiJsonwebtokens,
  SiOpencode,
  SiPython,
  SiReact,
  SiSpring,
  SiSpringsecurity,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import { BiLogoPostgresql, BiLogoSpringBoot } from 'react-icons/bi'
import { FaJava } from 'react-icons/fa'
import { GrOracle } from 'react-icons/gr'

type TechnologyIcon = IconType | LucideIcon

const technologyIcons: Record<string, TechnologyIcon> = {
  HTML5: SiHtml5,
  CSS3: SiCss,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  React: SiReact,
  'Tailwind CSS': SiTailwindcss,
  Java: FaJava,
  'Spring Boot': BiLogoSpringBoot,
  'Spring Data JPA': SiSpring,
  'Spring Security': SiSpringsecurity,
  'Spring Web': SiSpring,
  JWT: SiJsonwebtokens,
  Hibernate: SiHibernate,
  Flyway: Database,
  Python: SiPython,
  Git: SiGit,
  PostgreSQL: BiLogoPostgresql,
  Docker: SiDocker,
  SQL: Database,
  'PL/SQL': GrOracle,
  APEXlang: GrOracle,
  'Oracle Database': GrOracle,
  'Oracle APEX': GrOracle,
  'Oracle Cloud': GrOracle,
  'Oracle SQLcl': GrOracle,
  'GitHub Actions': SiGithubactions,
  Fedora: SiFedora,
  Codex: Bot,
  OpenCode: SiOpencode,
  'Context API': Layers3,
}

const technologyColors: Record<string, string> = {
  HTML5: '#e34f26',
  CSS3: '#1572b6',
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  React: '#61dafb',
  'Tailwind CSS': '#06b6d4',
  Java: '#f89820',
  'Spring Boot': '#6db33f',
  'Spring Data JPA': '#6db33f',
  'Spring Security': '#6db33f',
  'Spring Web': '#6db33f',
  JWT: '#fb015b',
  Hibernate: '#bcae79',
  Flyway: '#cc0200',
  Python: '#3776ab',
  Git: '#f05032',
  PostgreSQL: '#4169e1',
  Docker: '#2496ed',
  SQL: '#336791',
  'PL/SQL': '#f80000',
  APEXlang: '#f80000',
  'Oracle Database': '#f80000',
  'Oracle APEX': '#f80000',
  'Oracle Cloud': '#f80000',
  'Oracle SQLcl': '#f80000',
  'GitHub Actions': '#2088ff',
  Fedora: '#51a2da',
  Codex: '#10a37f',
  OpenCode: '#f1eee7',
  'Context API': '#61dafb',
}

export function TechnologyIcons({
  items,
  label,
  variant = 'stack',
}: {
  items: readonly string[]
  label: string
  variant?: 'stack' | 'project'
}) {
  return (
    <ul className={`technology-list technology-list--${variant}`} aria-label={label}>
      {items.map((item) => {
        const Icon = technologyIcons[item] ?? Database
        const color = item === 'OpenCode'
          ? 'var(--monochrome-icon)'
          : technologyColors[item] ?? '#9bb2c2'
        return (
          <li key={item} style={{ '--technology-color': color } as CSSProperties}>
            <span className="technology-icon" aria-hidden="true">
              <Icon size={variant === 'stack' ? 30 : 17} />
            </span>
            <span className="technology-name">{item}</span>
          </li>
        )
      })}
    </ul>
  )
}
