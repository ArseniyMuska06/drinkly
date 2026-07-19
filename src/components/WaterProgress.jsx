function WaterProgress({ litersDrunk, litersPerDay }) {
    const percents = Math.min(((litersDrunk / litersPerDay) * 100), 100)

    const radius = 90
    const ference = 2 * Math.PI * radius

    const progressOffset = ference - (percents / 100) * ference

    return (
        <div className="water-progress-container">
            <div className="water-progress-desc">
                <h2>{percents}%</h2>
                <p className="liters-drunk"><span className="blue-bold">{litersDrunk}</span> л</p>
                <p className="per-day-liters">з {litersPerDay} л</p>
            </div>

            <svg className="water-progress-circle"
                viewBox = "0 0 220 220"
            > 
                <circle
                    cx={110}
                    cy={110}
                    r={radius}
                className="water-progress-gray-circle" />

                <circle
                    cx={110}
                    cy={110}
                    r={radius}
                    strokeDasharray={ference}
                    strokeDashoffset={progressOffset}
                className="water-progress-blue-circle" />
            </svg>
        </div>
    )
}

export default WaterProgress