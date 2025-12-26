import React from 'react'

import profile from "../assets/profile.jpg"

const Mobnav = () => {
    return (
        <section className='mobNav'>
            <i class="ri-home-3-fill"></i>
            <i class="ri-compass-line"></i>
            <i class="ri-bookmark-line"></i>
            <i class="ri-folder-open-line"></i>
            <img src={profile} alt="profile image" />
        </section>
    )
}

export default Mobnav