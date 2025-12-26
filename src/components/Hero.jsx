import React from 'react'

const Hero = () => {
  return (
    <section className='hero'>
      <div className="movie">
        <p className='movieTitle'>Kick</p>
        <p className='movieDesc'>Kick (2014) is a Bollywood action-comedy film starring Salman Khan. It follows Devi Lal Singh, a thrill-seeking man who believes life should be lived with excitement (“kick”). His adventurous...</p>
        <div className="btnGrp">
          <button className='btn'><i class="ri-play-fill"></i> Watch Now</button>
          <button className='tspBtn'><i class="ri-download-line"></i></button>
          <button className='tspBtn'><i class="ri-more-line"></i></button>
        </div>
      </div>
    </section>
  )
}

export default Hero