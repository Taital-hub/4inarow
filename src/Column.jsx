import Cell from "./Cell.jsx";

function Column ({columnIndex, board, handelClick, playerColors}) {
    return (
        <div className="column" onClick={() =>handelClick(columnIndex) }>
            {
                board.map((row, rowIndex) => (
                    <Cell key={rowIndex} cell={row[columnIndex]} rowIndex={rowIndex} playerColors={playerColors} />
                ))
            }
        </div>
    )
}export default Column

