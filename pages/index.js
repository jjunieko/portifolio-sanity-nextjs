import { useRouter } from 'next/router'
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
const icons = [LuCodeXml, LuBrainCircuit, LuShieldCheck]

function CurrentWork({ job, t }) {
  const [active, setActive] = useState(0)
  const { workstreams } = t
  const descriptions = [job.description, t.funds, t.ops]
  return (
    <article className="current">
      <small>{job.period}</small>
      <h3>{job.company}</h3>
      <strong>{job.role}</strong>
      <div className="switches" aria-label={t.work} role="group">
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

function rememberLanguage(locale) {
  document.cookie = `NEXT_LOCALE=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`
}

function Navigation({ t }) {
  const { sections } = t
  const router = useRouter()
  function changeLanguage(locale) {
    rememberLanguage(locale)
    setOpen(false)
    router.replace(router.asPath, undefined, {
      locale,
      scroll: false,
    })
  }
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
          aria-label={`João Júnior, ${sections.inicio}`}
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
        <div className="language" role="group" aria-label={t.language}>
          {Object.entries({
            'pt-BR': 'Português',
            en: 'English',
            es: 'Español',
          }).map(([locale, label]) => (
            <button
              key={locale}
              type="button"
              lang={locale}
              aria-label={label}
              title={label}
              aria-pressed={router.locale === locale}
              onClick={() => changeLanguage(locale)}
            >
              {locale.slice(0, 2).toUpperCase()}
            </button>
          ))}
        </div>
        <a
          className="btn contact"
          href="#contato"
          onClick={() => setOpen(false)}
        >
          {t.contact} <FiArrowUpRight />
        </a>
        <button
          className="menu"
          aria-label={t.menu}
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

export default function Home({ name, experience, projects, t, cv }) {
  const [all, setAll] = useState(false)
  return (
    <div id="inicio">
      <Head>
        <title>{name + ' | ' + t.title}</title>
        <meta name="description" content={t.intro} />
        <link rel="icon" href="/jj.svg" />
      </Head>
      <Navigation t={t} />
      <main>
        <div className="hero">
          <div className="wrap intro">
            <div className="copy">
              <div className="eyebrow">{t.heading}</div>
              <h1>
                {name}
                <span>.</span>
              </h1>
              <p>{t.intro}</p>
              <div className="actions">
                <a className="btn primary" href="#experiencia">
                  {t.sections.experiencia} <FiArrowDown />
                </a>
                <a className="btn" href={cv} download>
                  {t.download} <FiDownload />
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
          <Heading number="01">{t.sections.experiencia}</Heading>
          <CurrentWork t={t} job={experience[0]} />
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
          <Heading number="02">{t.sections.especialidades}</Heading>
          <div className="cards">
            {t.areas.map(([title, text, more], i) => {
              const Icon = icons[i]
              return (
                <details key={i}>
                  <summary>
                    <Icon className="icon" />
                    <FiPlus className="plus" />
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </summary>
                  <p>{more}</p>
                </details>
              )
            })}
          </div>
          <div className="study">
            <h3>{t.education}</h3>
            <p>{t.study}</p>
          </div>
        </section>
        <section className="wrap" id="projetos">
          <Heading number="03">{t.sections.projetos}</Heading>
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
                  {t.less} <FiMinus />
                </>
              ) : (
                <>
                  {t.more} ({projects.length}) <FiPlus />
                </>
              )}
            </button>
          )}
        </section>
      </main>
      <footer id="contato">
        <div className="wrap">
          <h2>
            {t.contact}
            <span>.</span>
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

export async function getStaticProps({ locale }) {
  return { props: await portfolio(locale), revalidate: 3600 }
}
