const Navbar = () => {
    return (
        <nav className='navbar' aria-label='Primary navigation'>
            <a className='brand' href='/'>
                <span className='brand-mark' aria-hidden='true'>S</span>
                <span>Simcha Search</span>
            </a>
            <div className='nav-links'>
                <a className='active' href='/'>Home</a>
                <a href='#categories'>Explore</a>
                <a href='#categories'>Wedding Traditions</a>
                <a href='#about'>About</a>
            </div>
        </nav>
    )
}

export default Navbar;