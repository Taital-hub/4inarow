function Cell ({cell , rowIndex}){
    return (
        <div className="cell">
            {
                cell.playerNum !== null &&
                <div className={"token "
                + ( cell.playerNum === 1 ? "color-red" : "color-yellow" ) + " drop-"+ rowIndex}/>
            }
        </div>
    )
} export default Cell;
