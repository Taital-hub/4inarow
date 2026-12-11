function Scoreboard({player,playerColors,player1TokenCount,player2TokenCount}) {
    const playerNumber = [1,2]
    const totals = [null,player1TokenCount,player2TokenCount]
    return (
        <div className="scoreboard">
            {
                playerNumber.map((number)=>(
                    <div key={number} className={"score-card" + (player === number ? " is-current" : "") }>
                        <div className={"score-token color-" + playerColors[number] }></div>
                        <span className={"score-name"}>
                            player {number}
                        </span>
                        <span className={"score-points"}>
                            {totals[number]} points
                        </span>
                    </div>
                ))
            }
            </div>
    )
} export default Scoreboard;
