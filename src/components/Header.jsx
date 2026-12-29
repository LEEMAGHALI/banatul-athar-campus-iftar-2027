import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Heart } from 'lucide-react'
import Brand from './Brand'

const links = [['Home','/'],['About Us','/about'],['Campus Iftar Project','/project'],['Donate','/donate'],['Contact Us','/contact']]
export default function Header(){
  const [open,setOpen]=useState(false)
  return <header className="site-header"><div className="container nav-wrap"><Brand/><button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
    <nav className={open?'nav-links nav-open':'nav-links'}>{links.map(([label,path])=><NavLink key={path} to={path} end={path==='/'} onClick={()=>setOpen(false)}>{label}</NavLink>)}<Link className="button button-small" to="/donate" onClick={()=>setOpen(false)}><Heart size={15}/> Donate Now</Link></nav>
  </div></header>
}
