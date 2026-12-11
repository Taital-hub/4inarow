function FeaturesInfo ({modalShowFalse}) {
    const demoCells = Array.from({length:16})
    const features = [
        {icon:"▦", name: "board size change", description:"In settings you can change the size of the board to whatever you like. " +
                "As long as the parameters are between 4 and 12, so the board can abide by the rules of 4 in a row"}
        ,{icon:"◐", name: "change player colors", description:"In settings, each player picks a token color. " +
                "A color taken by one player is blocked for the other until it's released."}
        ,{icon:"Σ", name: "scores", description:"At the end of each game, the tokens placed on the board by each player are " +
                "counted and added to that player's total." +
                " This tally encompasses every game played while the project is active. " +
                "Furthermore, should the players choose to change the colors or the size of the board, " +
                "the total remains intact—it is not erased and continues to update without interruption. "}
        ,{icon:"↓", name: "drop animation", description:"When you hover over the column where you want to place a token," +
                " clicking on it triggers an animation showing your player's unique token falling from the " +
                "top of the column to the first available empty space within it."}]
    return (
        <div className="modal-overlay">
            <div className="modal">
                <button className="modal-close" onClick={modalShowFalse}>
                    X
                </button>
                <h2 className="modal-title">
                    How to play
                </h2>

                <div className="modal-section">

                    <div className="how-to-layout">

                        <ol className="how-to-list">
                            <li>Players take turns dropping a token into a column.</li>
                            <li>The tokens fall to the lowest empty hole. </li>
                            <li>Get four of your tokens in a row (across, down, or diagonally) to win. </li>
                        </ol>

                        <div className="demo-wrap">
                            <div className="demo-board">
                                {
                                    demoCells.map((_,index) => {
                                        return <div key={index} className="demo-cell"/>
                                    })
                                }
                            </div>
                            <p className="demo-caption"/>
                        </div>

                    </div>

                </div>

                <div className="modal-section">
                    <div className="modal-subtitle">
                        what we added:
                    </div>

                    <div className="feature-grid">
                        {
                            features.map((feature) => {
                                return <div key={feature.name} className="feature-item">
                                    <div className="feature-icon">
                                        {feature.icon}
                                    </div>
                                    <span className="feature-name">
                                        {feature.name}
                                    </span>
                                    <span className="feature-desc">
                                        {feature.description}
                                    </span>
                                </div>
                            })
                        }
                    </div>

                </div>

            </div>
        </div>
    )
}export default FeaturesInfo

