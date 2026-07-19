import { useState } from "react"
import { useNavigate } from "react-router-dom"
import trashIcon from '../assets/trash-icon.svg'

function Containers({ litersPerDay, setShowContainers, setShowOnboarding }) {
    const navigate = useNavigate()

    const [drinkVolumes, setDrinkVolumes] = useState([])
    
    const [userVolumes, setUserVolumes] = useState([])
    const [userVolumeName, setUserVolumeName] = useState("")
    const [userVolume, setUserVolume] = useState("")

    const allVolumes = [...drinkVolumes, ...userVolumes]

    return (
        <div className="containers">
            <form>
                <div className="header">
                    <h2>Оберіть посудини</h2>
                    <p>Виберіть або додайте свої типи посудин</p>
                </div>

                <div className="main">
                    <div className="drink-options">
                        <div className="drink-option">
                            <input type="checkbox" onChange={(e) => {
                                const { checked } = e.target

                                if (checked) {
                                    setDrinkVolumes((drinkVolumes) => [
                                        ...drinkVolumes,
                                        {
                                            name: "Пляшка",
                                            volume: 0.5
                                        }
                                    ])
                                } else {
                                    setDrinkVolumes((drinkVolumes) => {
                                        return drinkVolumes.filter((item) => {
                                            return !(item.name === "Пляшка" && item.volume === 0.5)
                                        })
                                    })
                                }
                            }}/>
                            <p>Пляшка <span className="gray-smaller">0,5 л</span></p>
                        </div>

                        <div className="drink-option">
                            <input type="checkbox" onChange={(e) => {
                                const { checked } = e.target

                                if (checked) {
                                    setDrinkVolumes((drinkVolumes) => [
                                        ...drinkVolumes,
                                        {
                                            name: "Пляшка",
                                            volume: 1
                                        }
                                    ])
                                } else {
                                    setDrinkVolumes((drinkVolumes) => {
                                        return drinkVolumes.filter((item) => {
                                            return !(item.name === "Пляшка" && item.volume === 1)
                                        })
                                    })
                                }
                            }}/>
                            <p>Пляшка <span className="gray-smaller">1 л</span></p>
                        </div>
                    </div>

                    {userVolumes.length ? <div className="added-drink-volumes">
                        <p className="own-dishes-lable">Власні посудини</p>
                        {userVolumes.map(item => {
                            return (
                                <div className="users-drink-volume">
                                    <div>
                                        <p>{item.name}</p>
                                        <p><span className="gray-smaller">{item.volume} л</span></p>
                                    </div>
                                    <button type="button" onClick={() => {
                                        setUserVolumes((userVolumes) => {
                                            return userVolumes.filter((subItem) => {
                                                return subItem.name !== item.name
                                            })
                                        })
                                    }}>
                                        <img src={trashIcon} />
                                    </button>
                                </div>
                            )
                        })}
                    </div> : null}

                    <div className="add-drink-volume">
                        <p>Нова посудина</p>
                        <div>
                            <input type="text" onChange={(e) => setUserVolumeName(e.target.value)} placeholder="Назва" />
                            <input type="number" onChange={(e) => setUserVolume(e.target.value)} placeholder="л" />
                        </div>
                        <button type="button" onClick={() => {
                            setUserVolumes((userVolumes) => [
                                    ...userVolumes,
                                    {
                                        name: userVolumeName,
                                        volume: Number(userVolume)
                                    }
                                ])
                        }} disabled={(userVolumeName === "") || ((userVolume <= 0))}>Додати</button>
                    </div>
                </div>

                <div className="containers-form-buttons">
                    <button className="back-button" onClick={() => {
                        setShowContainers(false)
                        setShowOnboarding(true)
                    }} type="button">←</button>
                    <button className="done-button" disabled={!allVolumes.length} onClick={() => {
                        localStorage.setItem("liters-per-day", litersPerDay)
                        localStorage.setItem("drink-volumes", JSON.stringify(allVolumes))

                        navigate('/')
                    }} type="button">Готово</button>
                </div>
            </form>
        </div>
    )
}

export default Containers