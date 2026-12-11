function ColorPicking({selectedColor,takenColor ,onPick}) {
    const colors = ["red", "yellow", "green", "orange", "purple", "pink", "cyan"]
    return (
        <div className="color-picker">
            {
                colors.map(color => (
                    <button type="button" key={color}
                            className={"color-swatch color-" + color + (color === selectedColor ? " is-selected" : "")}
                            disabled={color === takenColor} onClick={()=>{onPick(color)}}>

                    </button>
                ))
            }
        </div>
    )
}export default ColorPicking
