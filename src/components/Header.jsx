import React from 'react'

const Header = () => {
  return (
    <div className='headerSection'>
        <div className='left'>
            <div className='title'>
                <h2>Shopping Mall</h2>
            </div>
        </div>

        <div className='center'>
            <ul>
                <li><b>Woman</b></li>
                <li><b>Men</b></li>
                <li><b>Children</b></li>
                <li><b>Beauty</b></li>
            </ul>
        </div>
        <div className="search">
            <input type="text" placeholder='Search for products' />
        </div>
        <div className='right'>
            <div className='signin'><b>signin/signup</b></div>
            <div className='cart'><b>cart</b></div>
        </div>

    </div>
  )
}

export default Header