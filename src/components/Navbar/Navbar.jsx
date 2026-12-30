import { useState } from 'react'
import './Navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="navbar">
      <a href="#home" className="logo">Skill<span>Swap</span></a>
      <button className="menu" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>☰</button>
      <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        <a href="#home">Home</a>
        <a href="#skills">Skills</a>
        <a href="#join">Join</a>
      </nav>
    </header>
  )
}
