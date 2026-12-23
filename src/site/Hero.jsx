import { hero, site } from '../content/portfolio'
import { useClock } from './hooks'
import { ArrowRight, ArrowUpRight, GitHubIcon } from './icons'
import { HeroLineArt } from './LineArt'

export function Hero() {
  const time = useClock(site.timezone)

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="page hero-grid">
        <div className="hero-main">
          <p className="hero-kicker enter" style={{ '--enter-delay': '40ms' }}>
            <span className="hero-mark" aria-hidden="true" />
            {hero.kicker}
          </p>

          <h1 className="hero-title" id="hero-title">
            <span className="hero-line enter" style={{ '--enter-delay': '110ms' }}>
              {hero.headline[0]}
            </span>
            <span className="hero-line hero-line-italic enter" style={{ '--enter-delay': '180ms' }}>
              {hero.headline[1]}
            </span>
          </h1>

          <p className="hero-intro enter" style={{ '--enter-delay': '260ms' }}>
            {hero.intro}
          </p>

          <div className="hero-actions enter" style={{ '--enter-delay': '330ms' }}>
            <a className="button" href={hero.primary.href}>
              {hero.primary.label}
              <ArrowRight size={18} />
            </a>
            <a className="text-link" href={hero.secondary.href}>
              {hero.secondary.label}
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <aside className="hero-aside enter" style={{ '--enter-delay': '400ms' }} aria-label="Current work">
          <div className="aside-block">
            <p className="meta">Now</p>
            <p className="aside-strong">
              {site.current.role}, {site.current.company}
            </p>
            <p className="aside-body">{site.current.focus}</p>
            <p className="meta aside-since">{site.current.period}</p>
          </div>

          <div className="aside-block">
            <p className="meta">Based in</p>
            <p className="aside-body">
              {site.location}
              {time ? <span className="aside-time"> · {time} IST</span> : null}
            </p>
          </div>

          <div className="aside-block">
            <p className="meta">Elsewhere</p>
            <a className="aside-link" href={site.links.github} target="_blank" rel="noreferrer noopener">
              <GitHubIcon size={15} />
              github/{site.links.githubHandle}
              <ArrowUpRight size={14} />
            </a>
            <a className="aside-link" href={site.links.linkedin} target="_blank" rel="noreferrer noopener">
              LinkedIn
              <ArrowUpRight size={14} />
            </a>
          </div>
        </aside>
      </div>

      <HeroLineArt />

      <div className="page">
        <ul className="hero-figures enter-stagger" style={{ '--enter-delay': '470ms' }} aria-label="Selected figures">
          {hero.figures.map((figure) => (
            <li key={figure.label} className="reveal">
              <a href={figure.href}>
                <span className="figure-value">{figure.value}</span>
                <span className="figure-label">{figure.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
