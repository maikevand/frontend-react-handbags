function Button({type, onClick, handleClick, disabled, buttonText}) {
    function handleClick(text) {
        console.log(text);
    }

    return (
        <button type="button" onClick={() => handleClick(buttonText)}
                disabled={disabled}
        >
            {buttonText}
        </button>
    )
}

export default Button;
