import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Containers from "./Containers"

function Onboarding() {
    const navigate = useNavigate()

    const [litersPerDay, setLitersPerDay] = useState(Number)

    const [showContainers, setShowContainers] = useState(false)
    const [showOnboarding, setShowOnboarding] = useState(true)

    const onboardingContent = (
        <div className="onboarding">
            <h1>Drinkly</h1>

            <div className="liters-per-day">
                <p>Яка ваша щоденна ціль?</p>
                <div className="liters-input">
                    <input type="number" required value={litersPerDay} onChange={(e) => setLitersPerDay(Number(e.target.value))} />
                    <p>L</p>
                </div>
            </div>

            <button className="next-button" disabled={litersPerDay <= 0} onClick={() => {
                setShowOnboarding(false)
                setShowContainers(true)
                }} type="button">Далі</button>
        </div>
    )

    return (
        <>
            {showOnboarding && onboardingContent}

            {showContainers && <Containers litersPerDay={litersPerDay} setShowContainers={setShowContainers} setShowOnboarding={setShowOnboarding} />}
        </>
    )
}

export default Onboarding