import Onboarding from './Onboarding'
import { useNavigate } from "react-router-dom";
import '../App.css'
import { useEffect, useState } from 'react';
import WaterProgress from './WaterProgress';

function Home() {
    const navigate = useNavigate()

    const [drinkStats, setDrinkStats] = useState(JSON.parse(localStorage.getItem("drink-stats")))
    const [drinkLog, setDrinkLog] = useState(JSON.parse(localStorage.getItem("drink-log")))

    const currentDate = new Date()
    const formattedDate = String(`${currentDate.getDate()}.${currentDate.getMonth() + 1}.${currentDate.getFullYear()}`)

    const dayOfWeek = currentDate.toLocaleDateString("uk-UA", {
        weekday: "long"
    })
    const capitalizedDayName = dayOfWeek.charAt(0).toUpperCase() + dayOfWeek.slice(1)

    const monthName = currentDate.toLocaleDateString("uk-UA", {
        month: "short"
    })

    const displayDate = String(`${capitalizedDayName}, ${currentDate.getDate()} ${monthName}`)

    const hasLitersPerDay = localStorage.getItem("liters-per-day") !== null
    const hasDrinkVolumes = localStorage.getItem("drink-volumes") !== null
    const isConfigured = hasLitersPerDay && hasDrinkVolumes

    const litersPerDay = Number(localStorage.getItem("liters-per-day"))
    const drinkVolumes = JSON.parse(localStorage.getItem("drink-volumes"))

    useEffect(() => {
        if (!isConfigured) {
            navigate('/configure')
        } else {
            const newDrinkStats = {
                date: formattedDate,
                liters_drunk: 0,
                liters_per_day: litersPerDay
            }

            if (drinkStats === null) {
                localStorage.setItem("drink-stats", JSON.stringify(newDrinkStats))
                setDrinkStats(newDrinkStats)
            }

            if ( (drinkStats !== null) && (formattedDate !== drinkStats.date) ) {
                localStorage.setItem("drink-stats", JSON.stringify(newDrinkStats))
                setDrinkStats(newDrinkStats)
            }

            if (drinkLog === null) {
                localStorage.setItem("drink-log", JSON.stringify([]))
                setDrinkLog([])
            }
        }
    },[isConfigured, formattedDate, navigate])

    if (drinkStats === null) {
        return <p>Завантаження...</p>;
    }

    const drunkPercents = (drinkStats.liters_drunk / litersPerDay) * 100

    if (drinkStats.liters_drunk < 0) {
        const newDrinkStats = {
            date: formattedDate,
            liters_drunk: 0,
            liters_per_day: litersPerDay
        }

        localStorage.setItem("drink-stats", JSON.stringify(newDrinkStats))

        setDrinkStats(newDrinkStats)
    }

    return (
        <div className='home'>
            <p className='gray'>{displayDate}</p>
            <div className='water-progress'>
                <WaterProgress litersDrunk={drinkStats.liters_drunk} litersPerDay={litersPerDay} />
            </div>
            <div className='quick-adding'>
                <div className='quick-adding-head'>
                    <p>Швидке додавання</p>
                    {(drinkStats.liters_drunk <= 0) || (drinkLog.length === 0) ? <></> : <button onClick={() => {
                        const lastDrink = drinkLog.at(-1)

                        const newDrinkStats = {
                            date: formattedDate,
                            liters_drunk: drinkStats.liters_drunk - Number(lastDrink.drunk_liters),
                            liters_per_day: litersPerDay
                        }

                        localStorage.setItem("drink-stats", JSON.stringify(newDrinkStats))

                        setDrinkStats(newDrinkStats)

                        const newDrinkLog = drinkLog.slice(0, -1)

                        localStorage.setItem("drink-log", JSON.stringify(newDrinkLog))

                        setDrinkLog(newDrinkLog)
                    }}>Скасувати</button>}
                </div>
                <div className='quick-adding-main'>
                    {drinkVolumes.map(item => {
                        return (
                            <button onClick={() => {
                                const newDrinkStats = {
                                    date: formattedDate,
                                    liters_drunk: drinkStats.liters_drunk + Number(item.volume),
                                    liters_per_day: litersPerDay
                                }

                                localStorage.setItem("drink-stats", JSON.stringify(newDrinkStats))

                                setDrinkStats(newDrinkStats)

                                const newDrinkLog = [
                                    ...drinkLog,
                                    {
                                        drunk_liters: item.volume
                                    }
                                ]

                                localStorage.setItem("drink-log", JSON.stringify(newDrinkLog))

                                setDrinkLog(newDrinkLog)
                            }}>
                                <p>{item.name}</p>
                                <p className='blue-bold'>+{item.volume} л</p>
                            </button>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default Home