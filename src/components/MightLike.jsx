import React from 'react'

import MightCard from './mightLikeComponents/MightCard'

const MightLike = () => {
    let cardObj = [
        {
            title: "100days of Love",
            time: "2h 26m",
            url: "https://i.pinimg.com/1200x/3a/11/96/3a11969b6f59a245594f9f70635ebbae.jpg"
        },
        {
            title: "Prince",
            time: "2h 28m",
            url: "https://i.pinimg.com/1200x/57/f0/36/57f036db82b5f83fcf5517f78c0c7c54.jpg"
        },
        {
            title: "Interstellar",
            time: "2h 49m",
            url: "https://i.pinimg.com/1200x/21/37/92/2137925653fcb239512301821fd8cdbb.jpg"
        },
        {
            title: "The Dark Knight",
            time: "2h 32m",
            url: "https://i.pinimg.com/736x/cd/01/da/cd01da13e987da625780ce1daa59b7aa.jpg"
        },
        {
            title: "Salaar",
            time: "3h 2m",
            url: "https://i.pinimg.com/1200x/6e/35/ea/6e35ea530104e44146e4af25df3b2bba.jpg"
        },
        {
            title: "Spider-Man: No Way Home",
            time: "2h 28m",
            url: "https://i.pinimg.com/736x/c8/54/cc/c854ccce48c3dbbeb16a834046bce01c.jpg"
        },
        {
            title: "Bahubali",
            time: "2h 49m",
            url: "https://i.pinimg.com/1200x/59/4d/ee/594dee721f7ef97677dff948dfbab13a.jpg"
        },
        {
            title: "Animal",
            time: "2h 26m",
            url: "https://i.pinimg.com/1200x/be/2d/8c/be2d8c568fa2f1ed6c6185cc78ebbdbb.jpg"
        },
        {
            title: "Master",
            time: "2h 50m",
            url: "https://i.pinimg.com/1200x/b9/8c/3a/b98c3ab471e7b1a864962445a3e86c18.jpg"
        },
        {
            title: "Leo",
            time: "2h 41m",
            url: "https://i.pinimg.com/736x/d8/fe/f1/d8fef12a7a882c14407449dc8247320f.jpg"
        },
        {
            title: "Blade Runner",
            time: "2h 39m",
            url: "https://i.pinimg.com/736x/f1/b1/d6/f1b1d6a84d8c44f3d67007c5f460b7cb.jpg"
        },
        {
            title: "Coolie",
            time: "2h 47m",
            url: "https://i.pinimg.com/736x/04/f1/02/04f102c613cd7d2540b9308861fb44fe.jpg"
        },
        {
            title: "Vikram",
            time: "3h",
            url: "https://i.pinimg.com/1200x/34/bd/e3/34bde3aeafe749896b54c34f11349811.jpg"
        },
        {
            title: "KGF Chapter 1",
            time: "2h 35m",
            url: "https://i.pinimg.com/736x/d5/dd/ff/d5ddff624e547303880b687b8dc60a68.jpg"
        },
        {
            title: "KGF Chapter 2",
            time: "2h 48m",
            url: "https://i.pinimg.com/1200x/aa/72/43/aa724363e2c26dc6b2fdacf61cee4303.jpg"
        }
    ];


    return (
        <section className='mightLike'>
            <h2>You Might Like</h2>

            <div className="cardGrp">
                {
                    cardObj.map(el => {
                        return <MightCard title={el.title} time={el.time} url={el.url}/>
                    })
                }

            </div>
        </section>
    )
}

export default MightLike