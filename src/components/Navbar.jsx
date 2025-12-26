import React from 'react'

import profile from "../assets/profile.jpg"

const Navbar = () => {
    return (
        <nav>
            <div className="left">
                <p className="logo"><i class="ri-tv-2-fill"></i>Drameeo</p>

                <div className="search">
                    <i class="ri-search-2-line"></i>
                    <input type="text" placeholder='Search for movies, shows or actors...'/>
                </div>
            </div>

            <div className="icons">
                <i class="ri-search-2-line"></i>
                <i class="ri-notification-2-line"></i>

                <img src={profile} alt="profile image" />
            </div>
        </nav>
    )
}

export default Navbar