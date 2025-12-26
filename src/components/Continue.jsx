import React from 'react'

import ContCard from './contComponents/ContCard'

const Continue = () => {
    let cardObj = [
        {
            title: "Courier",
            time: "2h 26m",
            progress: "40",
            url: "https://i.pinimg.com/1200x/36/90/df/3690df6b1361e1a70d44f403786fb839.jpg"
        },
        {
            title: "Shutter Island",
            time: "2h 28m",
            progress: "85",
            url: "https://i.pinimg.com/736x/50/0f/de/500fde3faa6bb08a470adcde20973603.jpg"
        },
        {
            title: "Interstellar",
            time: "2h 49m",
            progress: "70",
            url: "https://i.pinimg.com/736x/f1/7b/f8/f17bf8beb6a4279267d8ab9393c9254e.jpg"
        },
        {
            title: "The Dark Knight",
            time: "2h 32m",
            progress: "60",
            url: "https://i.pinimg.com/736x/94/21/5d/94215d63086d09bc466c668ca3f78da9.jpg"
        },
        {
            title: "Salaar",
            time: "3h 2m",
            progress: "90",
            url: "https://i.pinimg.com/1200x/35/2e/4f/352e4f083e6a479fb91b9c615a7d5831.jpg"
        },
        {
            title: "Spider-Man: No Way Home",
            time: "2h 28m",
            progress: "60",
            url: "https://i.pinimg.com/736x/bc/48/08/bc480898d946c6a73920bf184b7c0bbd.jpg"
        },
        {
            title: "Bahubali",
            time: "2h 49m",
            progress: "40",
            url: "https://i.pinimg.com/1200x/77/2f/9d/772f9d6eecb4ec7f822e6755859cc1bf.jpg"
        },
        {
            title: "Animal",
            time: "2h 26m",
            progress: "75",
            url: "https://i.pinimg.com/1200x/5a/e3/60/5ae360e6dba1a1c1b4bcabd57c6cd7ba.jpg"
        },
        {
            title: "Master",
            time: "2h 50m",
            progress: "30",
            url: "https://i.pinimg.com/1200x/fb/c3/6e/fbc36e4ec021ba3dda1bc41e1b00ecf9.jpg"
        },
        {
            title: "Leo",
            time: "2h 41m",
            progress: "95",
            url: "https://i.pinimg.com/736x/16/24/f6/1624f61347243f3f369610448ee84e95.jpg"
        },
        {
            title: "Retro",
            time: "2h 39m",
            progress: "80",
            url: "https://i.pinimg.com/736x/94/cd/5f/94cd5f578a9dc6418f23577c7c5b47fd.jpg"
        },
        {
            title: "Coolie",
            time: "2h 47m",
            progress: "65",
            url: "https://i.pinimg.com/1200x/ff/10/ca/ff10ca8a2c6dca0bcefc3111b7b8b31b.jpg"
        },
        {
            title: "Vikram",
            time: "3h",
            progress: "55",
            url: "https://i.pinimg.com/1200x/ac/50/3a/ac503a07787527553eea8f7e9adf2101.jpg"
        },
        {
            title: "KGF Chapter 1",
            time: "2h 35m",
            progress: "90",
            url: "https://i.pinimg.com/736x/63/d9/dc/63d9dc1da5b6e8337a69f019efe13bf4.jpg"
        },
        {
            title: "KGF Chapter 2",
            time: "2h 48m",
            progress: "30",
            url: "https://i.pinimg.com/1200x/a1/8b/55/a18b555dbde4a7fde6131f6d68abe892.jpg"
        }
    ];


    return (
        <section className='continue'>
            <h2>Continue watching</h2>
            <div className="cardGrp">
                {
                    cardObj.map(el => {
                        return <ContCard title={el.title} time={el.time} progress={el.progress} url={el.url} />
                    })
                }

            </div>

        </section>
    )
}

export default Continue