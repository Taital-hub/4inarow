import Cell from "./Cell.jsx";

function Column ({columnIndex, board, handleClick, playerColors}) {
    return (
        <div className="column" onClick={() =>handleClick(columnIndex) }>
            {
                board.map((row, rowIndex) => (
                    <Cell key={rowIndex} cell={row[columnIndex]}
                          rowIndex={rowIndex} playerColors={playerColors} />
                ))
            }
        </div>
    )
}export default Column

