import React from 'react'

const MightCard = (props) => {
    return (
        <div className='card' style={{ background: `linear-gradient(#1503151a, #150315),url(${props.url})`, backgroundSize: "cover" }}>
            <div className="det">
                <p className='title'>{props.title}</p>
                <p className='timers'>{props.time}</p>
            </div>
        </div>
    )
}

export default MightCard