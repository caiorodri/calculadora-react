import './Calculator.css'
import { Button } from "./Button";
import { Display } from "./Display";
import { useCalculator } from '../hooks/useCalculator';

export function Calculator(){

    const { displayValue, handleButtonClick } = useCalculator();

    const buttonValues = [
    'C', '%', '/', '<=',
    '7', '8', '9', '*',
    '4', '5', '6', '-',
    '1', '2', '3', '+',
    '0', '.', '='
    ];

    return (
        <div className="calculator-container">

            <Display value={displayValue} />

            <div className="buttons-grid">
                {buttonValues.map((btnValue) => (
                    <Button 
                      key = {btnValue}
                      label = {btnValue}
                      onClick = {handleButtonClick}
                    />
                ))}

            </div>
        </div>
    )

}