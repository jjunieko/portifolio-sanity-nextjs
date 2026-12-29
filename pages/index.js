import Head from 'next/head'
import { useState } from 'react'
import {
  FiArrowDown,
  FiDownload,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMenu,
  FiX,
  FiPlus,
  FiMinus,
} from 'react-icons/fi'
import { LuBrainCircuit, LuCodeXml, LuShieldCheck } from 'react-icons/lu'
import { portfolio } from '../src/sanity'

const linkedin = 'https://www.linkedin.com/in/joao-junior-it/'
const github = 'https://github.com/jjunieko'
const sections = {
  inicio: 'Início',
  experiencia: 'Experiência',
  especialidades: 'Especialidades',
  projetos: 'Projetos',
}
const areas = [
  [
    LuCodeXml,
    'Arquitetura de software',
    'Microsserviços, APIs críticas e processamento de eventos com Kafka e RabbitMQ.',
    'Na 200DEV, participei de decisões para reduzir o acoplamento entre serviços financeiros. Hoje aprofundo meus estudos em arquitetura de software no MBA da Educaminas.',
  ],
  [
    LuBrainCircuit,
    'Inteligência artificial',
    'Aplicações com LLMs, RAG, fine-tuning e harnesses para agentes de IA.',
    'Na Catálise, conecto agentes a APIs e regras de negócio. Estudo como comparar respostas com e sem recuperação de contexto e como usar um harness para controlar ferramentas e avaliar os agentes.',
  ],
  [
    LuShieldCheck,
    'Defesa cibernética',
    'Proteção de aplicações, controle de acesso e segurança de sistemas de IA.',
    'O foco é limitar permissões, proteger dados sensíveis e registrar ações para investigar incidentes. Em agentes, isso inclui validar o acesso a cada ferramenta.',
  ],
]

const workstreams = [
  ['Agentes de IA', 'Python', 'LLMs', 'n8n e Blip'],
  ['Fundos', 'APIs', 'Java e PHP', 'FID/FIDC'],
  ['Operação', 'AWS', 'Logs', 'Observabilidade'],
]

function CurrentWork({ job }) {
  const [active, setActive] = useState(0)
  const descriptions = [
    job.description,
    'Desenvolvo integrações para a gestão de títulos e operações de fundos FID/FIDC. Trabalho com Java 17, Spring Boot, Laravel, Hyperf e Python.',
    'Otimizo consultas e uso logs estruturados para acompanhar operações financeiras em produção. Também trabalho com AWS e pipelines de integração e entrega contínuas.',
  ]
  return (
    <article className="current">
      <small>{job.period}</small>
      <h3>{job.company}</h3>
      <strong>{job.role}</strong>
      <div className="switches" aria-label="Frentes de atuação" role="group">
        {workstreams.map(([label], i) => (
          <button
            key={label}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="stream" aria-live="polite">
        <p key={active}>{descriptions[active]}</p>
        <div className="flow" key={'flow' + active}>
          {workstreams[active].slice(1).map((label) => (
            <b key={label}>{label}</b>
          ))}
        </div>
      </div>
    </article>
  )
}

function Navigation() {
  const [open, setOpen] = useState(false)
  return (
    <header
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false)
      }}
    >
      <div className="wrap bar">
        <a
          href="#inicio"
          aria-label="João Júnior, início"
          className="brand"
          onClick={() => setOpen(false)}
        >
          JJ<span>.</span>
        </a>
        <nav id="menu" className={open ? 'open' : ''}>
          {Object.entries(sections).map(([id, label]) => (
            <a onClick={() => setOpen(false)} key={id} href={'#' + id}>
              {label}
            </a>
          ))}
        </nav>
        <a
          className="btn contact"
          href="#contato"
          onClick={() => setOpen(false)}
        >
          Vamos conversar <FiArrowUpRight />
        </a>
        <button
          className="menu"
          aria-label="Menu"
          aria-controls="menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  )
}

function Heading({ number, children }) {
  return (
    <h2>
      <small>/{number}</small>
      {children}
    </h2>
  )
}

export default function Home({ name, experience, projects }) {
  const [all, setAll] = useState(false)
  return (
    <div id="inicio">
      <Head>
        <title>
          {name + ' | Liderança técnica, engenharia de software e IA'}
        </title>
        <meta
          name="description"
          content="Engenheiro de software sênior com mais de oito anos de experiência. Arquitetura distribuída, liderança técnica e IA aplicada a sistemas financeiros."
        />
        <link rel="icon" href="/jj.svg" />
      </Head>
      <Navigation />
      <main>
        <div className="hero">
          <div className="wrap intro">
            <div className="copy">
              <div className="eyebrow">Engenharia de software e IA</div>
              <h1>
                {name}
                <span>.</span>
              </h1>
              <p>
                Engenheiro de software sênior com mais de 8 anos de experiência.
                Lidero decisões técnicas em sistemas distribuídos e desenvolvo
                agentes de IA na Catálise.
              </p>
              <div className="actions">
                <a className="btn primary" href="#experiencia">
                  Experiência <FiArrowDown />
                </a>
                <a className="btn" href="/joao-junior-cv.pdf" download>
                  Baixar CV <FiDownload />
                </a>
                <a className="social" href={linkedin} aria-label="LinkedIn">
                  <FiLinkedin />
                </a>
                <a className="social" href={github} aria-label="GitHub">
                  <FiGithub />
                </a>
              </div>
            </div>
            <div className="art" aria-hidden="true"></div>
          </div>
        </div>
        <section className="wrap" id="experiencia">
          <Heading number="01">Experiência</Heading>
          <CurrentWork job={experience[0]} />
          {experience
            .slice(1)
            .map(({ company, role, period, description, detail }) => (
              <article className="job" key={company}>
                <small>{period}</small>
                <h3>{company}</h3>
                <div>
                  <strong>{role}</strong>
                  <p>{description}</p>
                  {detail && <p>{detail}</p>}
                </div>
              </article>
            ))}
        </section>
        <section className="wrap" id="especialidades">
          <Heading number="02">Especialidades</Heading>
          <div className="cards">
            {areas.map(([Icon, title, text, more]) => (
              <details key={title}>
                <summary>
                  <Icon className="icon" />
                  <FiPlus className="plus" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </summary>
                <p>{more}</p>
              </details>
            ))}
          </div>
          <div className="study">
            <h3>Formação e próximos passos</h3>
            <p>
              Minha meta é atuar como Tech Lead ou Staff Engineer em software e
              IA. Após o MBA em Engenharia de Software pela Unyleya, iniciei
              dois MBAs na Educaminas, em Arquitetura de Software e Inteligência
              Artificial, com conclusão prevista para junho de 2027.
            </p>
          </div>
        </section>
        <section className="wrap" id="projetos">
          <Heading number="03">Projetos</Heading>
          <div className="cards">
            {projects
              .slice(0, all ? projects.length : 3)
              .map(({ title, description, stack, url }, i) => (
                <a
                  className="project"
                  key={i}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FiArrowUpRight />
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <small>{stack}</small>
                </a>
              ))}
          </div>
          {projects.length > 3 && (
            <button
              className="btn more"
              aria-expanded={all}
              onClick={() => setAll(!all)}
            >
              {all ? (
                <>
                  Mostrar menos <FiMinus />
                </>
              ) : (
                <>
                  Ver todos os projetos ({projects.length}) <FiPlus />
                </>
              )}
            </button>
          )}
        </section>
      </main>
      <footer id="contato">
        <div className="wrap">
          <h2>
            Vamos conversar<span>?</span>
          </h2>
          <div className="actions">
            <a className="btn primary" href={linkedin}>
              LinkedIn <FiArrowUpRight />
            </a>
            <a className="btn" href={github}>
              GitHub <FiGithub />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export async function getStaticProps() {
  return { props: await portfolio(), revalidate: 3600 }
}
