import React from 'react'

const Sidebar = () => {
  return (
    <section className='sidebar'>
      <div className="stickyWrap">
        <div className="box">
          <div className="links">
            <p><i class="ri-home-3-fill"></i> Home</p>
            <p><i class="ri-compass-line"></i> Explore</p>
            <p><i class="ri-stack-line"></i> Genres</p>
            <p><i class="ri-bookmark-line"></i> Favourite</p>
            <hr />
            <p><i class="ri-play-large-line"></i> Continue watching</p>
            <p><i class="ri-time-line"></i> Recently Added</p>
            <p><i class="ri-folder-open-line"></i> My Collections</p>
            <p><i class="ri-download-line"></i> Downloads</p>
          </div>

          <p><i class="ri-logout-box-line"></i> Logout</p>
        </div>

      </div>
    </section>
  )
}

export default Sidebar