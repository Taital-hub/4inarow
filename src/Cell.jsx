function Cell ({cell , rowIndex, playerColors}) {
    return (
        <div className="cell">
            {
                cell.playerNum !== null &&
                <div className={"token color-"
                + playerColors[cell.playerNum] + " drop-"+ rowIndex}/>
            }
        </div>
    )
} export default Cell;

