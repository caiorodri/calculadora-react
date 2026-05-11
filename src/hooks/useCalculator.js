import { useCallback, useEffect, useState } from 'react';

export function useCalculator() {

    const [displayValue, setDisplayValue] = useState('0');
    const [previousValue, setPreviousValue] = useState(null);
    const [operator, setOperator] = useState(null);
    const [waitingForNewValue, setWaitingForNewValue] = useState(false);

    const handleButtonClick = useCallback((label) => {

        if (!isNaN(label) || label === '.') {

            if (waitingForNewValue) {

                setDisplayValue(label === '.' ? '0.' : label);
                setWaitingForNewValue(false);

            } else {

                if (label === '.' && displayValue.includes('.')) return;

                setDisplayValue((prev) => {

                    if (prev === '0') {

                        if (label === '.') return '0.';
                        return label;

                    }

                    return prev + label;

                });
            }
        } else if (label === 'C') {
          
            setDisplayValue('0');
            setPreviousValue(null);
            setOperator(null);
            setWaitingForNewValue(false);
        
        } else if (['/', '*', '-', '+'].includes(label)) {

            setOperator(label);
            
            if(displayValue === 'Erro'){
                setDisplayValue('0');
            } else {
                setPreviousValue(displayValue);
            }

            setWaitingForNewValue(true);
        
        } else if (label === '%') {
          
            if (!previousValue) {
          
                setDisplayValue((prev) => String(parseFloat(prev) / 100));
          
            } else {
                setDisplayValue((prev) => {

                    const currentNumber = parseFloat(prev);
                    const baseNumber = parseFloat(previousValue);
                    return String(currentNumber * (baseNumber / 100));

                });
            }
        } 

        else if (label === '=') {

            if (operator && previousValue !== null) {

                const current = parseFloat(displayValue);
                const previous = parseFloat(previousValue);
                let result;

                switch (operator) {
                    case '+': result = previous + current; break;
                    case '-': result = previous - current; break;
                    case '*': result = previous * current; break;
                    case '/': 
                        result = current === 0 ? 'Erro' : previous / current;
                        break;
                    default: return;
                }

                let finalResult;
                
                operator === '/' ? finalResult = result : finalResult = Number(result.toFixed(8));
                
                setDisplayValue(String(finalResult));
                setPreviousValue(null);
                setOperator(null);
                setWaitingForNewValue(true);

            }
        } else if (label === '<=') {

            if (waitingForNewValue) return;

            if (displayValue.length === 1) {

                setDisplayValue('0');
            
            } else {
            
                setDisplayValue((prev) => prev.slice(0, -1));
            
            }
        }
    }, [displayValue, previousValue, operator, waitingForNewValue]);

    useEffect(() => {

        const handleKeyDown = (event) => {

            let { key } = event;

            if (key === 'Enter') key = '=';
            if (key === 'Escape') key = 'C';
            if (key === 'Backspace') key = '<=';
            if (key === ',') key = '.';

            const validKeys = [
                '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
                '+', '-', '*', '/', '.', '=', 'C', '%', '<='
            ];

            if(validKeys.includes(key)){

                event.preventDefault();
                handleButtonClick(key);

            }

        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {

            window.removeEventListener('keydown', handleKeyDown);

        };


    }, [handleButtonClick]);

    return {
        displayValue,
        handleButtonClick
    };
}