import Column from "./Column.jsx"

function Board({ board , handelClick , playerColors }) {
    return (
        <div className={"board cols-" + board[0].length + " rows-" + board.length}>
            {
                board[0].map((_, columnIndex) => (
                <Column key={columnIndex}  columnIndex={columnIndex} board={board} handelClick = {handelClick} playerColors={playerColors} />))
            }
        </div>
    );
} export default Board;

