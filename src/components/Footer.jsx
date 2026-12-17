import { MoveUpRight } from 'lucide-react'
import SocialIcon from './SocialIcon.jsx'
import { profile } from '../data/profile.js'

const currentYear = new Date().getFullYear()

const footerLinks = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['contact', 'Contact'],
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">S<span>.</span></span>
            <span>Shweetha</span>
          </a>
          <p>Building thoughtful software, one problem at a time.</p>
          <nav className="footer-nav" aria-label="Footer navigation">
            {footerLinks.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <div className="footer-socials">
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <SocialIcon type="github" />
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
              <SocialIcon type="linkedin" />
            </a>
            <a href="#home" aria-label="Back to top"><MoveUpRight size={18} /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {currentYear} Shweetha. All rights reserved.</span>
          <span>Designed &amp; built with care.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
