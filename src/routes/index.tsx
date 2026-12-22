import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Fish,
  CodeXml,
  Heart,
  Home as HomeIcon,
  UserRound,
} from 'lucide-react'
import { works } from '../lib/works'
import '../home.css'

const github = 'https://github.com/jmj626000'
export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="puff-site">
      <header className="puff-nav">
        <a className="wordmark" href="/" aria-label="Puff-Fish 首页">
          <Fish size={27} strokeWidth={1.6} /> Puff-Fish
        </a>
        <nav aria-label="主导航">
          <a className="nav-home" href="#home">
            <HomeIcon size={16} /> 首页
          </a>
          <a href="#work">
            <BookOpen size={16} /> 作品
          </a>
          <a href="#about">
            <UserRound size={16} /> 关于
          </a>
        </nav>
        <a
          className="nav-github"
          href={github}
          aria-label="访问 Puff-Fish 的 GitHub"
        >
          <CodeXml size={20} />
          <span>GitHub</span>
          <ArrowUpRight size={15} />
        </a>
      </header>

      <section id="home" className="puff-hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow">WELCOME TO MY LITTLE CORNER</p>
          <h1 id="home-title">
            在这里，
            <br />
            慢慢探索，<span>悄悄生长。</span>
          </h1>
          <p className="hero-description">
            你好，我是 Puff-Fish。
            <br />
            这里收集我做过的项目，以及一路上的想法。
          </p>
          <a className="hero-link" href="#work">
            向下探索 <ArrowDown size={16} />
          </a>
        </div>
        <span className="hero-caption" aria-hidden="true">
          A LITTLE SPACE, AN OPEN SEA.
        </span>
        <svg
          className="hero-wave"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 40 Q350 110 720 46 T1440 55 V100 H0Z"
            fill="#edf5f0"
            opacity=".5"
          />
          <path d="M0 66 Q350 20 760 73 T1440 46 V100 H0Z" fill="#f2f6f3" />
        </svg>
      </section>

      <div className="puff-layout">
        <aside className="sidebar">
          <section
            className="profile-card panel"
            id="about"
            aria-labelledby="profile-title"
          >
            <div className="profile-cover" />
            <img
              className="puff-avatar"
              src="/avatar.jpg"
              alt="Puff-Fish 的头像"
              width="104"
              height="104"
            />
            <p className="eyebrow">HELLO, I'M</p>
            <h2 id="profile-title">Puff-Fish</h2>
            <p className="profile-bio">
              整理代码，记录发现，
              <br />
              也分享一些小实验。
            </p>
            <a className="profile-github" href={github}>
              <CodeXml size={16} /> 在 GitHub 找到我 <ArrowUpRight size={15} />
            </a>
            <div className="profile-foot">
              <span className="status-dot" /> 保持好奇，继续探索
            </div>
          </section>
          <section className="small-note panel">
            <span className="note-icon">
              <Fish size={22} />
            </span>
            <div>
              <h2>关于这个小站</h2>
              <p>
                代码与想法的栖息地。
                <br />
                欢迎来到我的数字角落。
              </p>
            </div>
          </section>
        </aside>

        <div className="main-column">
          <section id="work" aria-labelledby="work-title">
            <div className="section-heading">
              <div>
                <p className="eyebrow">SELECTED WORK</p>
                <h2 id="work-title">
                  作品与探索<span>.</span>
                </h2>
              </div>
              <a href={`${github}?tab=repositories`}>
                所有仓库 <ArrowUpRight size={15} />
              </a>
            </div>
            {works.map(({ title, description, url }) => (
              <a className="featured-work panel" key={url} href={url}>
                <div className="work-art" aria-hidden="true">
                  <div className="heart-orbit orbit-one" />
                  <div className="heart-orbit orbit-two" />
                  <Heart size={55} strokeWidth={1.1} />
                  <span>MHOP</span>
                </div>
                <div className="work-copy">
                  <span className="category">个人项目</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="visit-link">
                    探索项目 <ArrowUpRight size={16} />
                  </span>
                </div>
                <ArrowUpRight className="work-arrow" size={23} />
              </a>
            ))}
            <a
              className="repository-card panel"
              href={`${github}?tab=repositories`}
            >
              <span className="repo-icon">
                <CodeXml size={25} />
              </span>
              <div>
                <h3>更多代码，都在这里</h3>
                <p>在 GitHub 浏览我的公开项目和源码。</p>
              </div>
              <ArrowUpRight size={21} />
            </a>
          </section>
          <section
            className="welcome-note panel"
            aria-labelledby="welcome-title"
          >
            <span className="note-line" />
            <p className="eyebrow">A NOTE TO YOU</p>
            <h2 id="welcome-title">很高兴，在这里遇见你。</h2>
            <p>
              这个个人网站是我整理代码、记录发现和分享小实验的地方。
              <br className="desktop-break" />
              不妨逛逛我的作品，或到 GitHub 看看。
            </p>
            <span className="signature">Puff-Fish</span>
          </section>
        </div>
      </div>
      <footer className="puff-footer">
        <a className="footer-brand" href="#home">
          <Fish size={19} /> Puff-Fish
        </a>
        <span>© {new Date().getFullYear()} Puff-Fish · 保持好奇</span>
        <a href={github}>
          GitHub <ArrowUpRight size={14} />
        </a>
      </footer>
    </div>
  )
}
