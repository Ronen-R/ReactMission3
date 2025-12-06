import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className='container-fluid bg-info'>
      <div className='container p-2'>
        <div className='row align-items-center'>
          <div className='logo col-auto'>
            <h2>Morning</h2>
          </div>
          <nav className='col-auto'>
            <ul className='d-md-flex'>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/form1">Form 1</Link></li>
              <li><Link to="/form2">Form 2</Link></li>
              <li><Link to="/icons">Icons</Link></li>
              <li><Link to="/vod">VOD</Link></li>

            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}