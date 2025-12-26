import React from 'react'

const ContCard = (props) => {
    return (
        <div className='card' style={{ background: `linear-gradient(#1503151a, #150315),url(${props.url})`, backgroundSize: "cover" }}>
            <div className="grp">
                <p className="title">{props.title}</p>
                <div className="timers">{props.time}</div>
            </div>

            <div className="progress">
                <div className="track" style={{width: `${props.progress}%`}}></div>
            </div>
        </div>
    )
}

export default ContCard