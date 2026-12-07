function StatusBar ({player, result}) {

    if (result === 1|| result === 2){
        return (
            <div className="status-bar is-win">
                <div className={"status-token " + (result === 1 ? "color-red" : "color-yellow")}/>
                player {result} wins!
            </div>
        )
    }

    if (result === -1){
        return (
            <div className="status-bar is-draw">
                its a draw!
            </div>
        )
    }

    return(
     <div className="status-bar">
         <div className={"status-token " + ( player === 1 ? "color-red" : "color-yellow" )}/>
         player {player}s turn
     </div>
    )

} export default StatusBar;
