import './Button.css'

function Button(props) {
    function handleClick(text) {
        console.log(text);
    }

    return (
        <button type="button" onClick={() => handleClick(props.buttonText)}
                disabled={props.disabled}
        >
            {props.buttonText}
        </button>
    )
}

export default Button;
