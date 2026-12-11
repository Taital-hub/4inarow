function StatusBar ({player, result , playerColors}) {

    if (result === 1|| result === 2){
        return (
            <div className="status-bar is-win">
                <div className={"status-token color-" + playerColors[result]}/>
                player {result} wins!
            </div>
        )
    }

    if (result === -1){
        return (
            <div className="status-bar is-draw">
                It's a draw!
            </div>
        )
    }

    return(
     <div className="status-bar">
         <div className={"status-token color-" + playerColors[player] }/>
         Player {player}'s turn
     </div>
    )

} export default StatusBar;

