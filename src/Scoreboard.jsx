function Scoreboard({player,playerColors,player1TokenCount,player2TokenCount}) {
    return (
        <div className="scoreboard">
            <div className={"score-card" + (player === 1 ? " is-current" : "") }>
                <div className={"score-token color-" + playerColors[1] }></div>
                <span className={"score-name"}>
                player {1}
            </span>
                <span className={"score-points"}>
                {player1TokenCount}
            </span>
            </div>
            <div className={"score-card" + (player === 2 ? " is-current" : "") }>
                <div className={"score-token color-" + playerColors[2] }></div>
                <span className={"score-name"}>
                player {2}
            </span>
                <span className={"score-points"}>
                {player2TokenCount}
            </span>
            </div>
        </div>

    )
} export default Scoreboard;

