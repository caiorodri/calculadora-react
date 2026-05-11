export function Button(props) {

    const isZero = props.label === '0' ? 'button-0' : '';

    return (
        <button className={`calc-button ${isZero}`} onClick={() => props.onClick(props.label)}>
            {props.label}
        </button>
    )

}