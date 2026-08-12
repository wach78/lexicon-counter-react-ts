import { MAX_COUNTER_VALUE } from '../Constants';

interface CounterProps {
    value: number;
    disabled: boolean;
    onIncrease: () => void;
}

const Counter = ({
    value,
    disabled,
    onIncrease
}: CounterProps) => {

    const buttonText = disabled ? "Max uppnått" : "Öka värde";

    return (
        <>
            <p 
                className = "text-center mb-6"
            >    
                <span className="text-emerald-400 text-3xl">{value}</span>
                <span className="text-slate-400">/{MAX_COUNTER_VALUE}</span>
            </p>

            <button 
                onClick={onIncrease}
                disabled={disabled}
                className="mb-1 w-full rounded-lg bg-emerald-500 px-4 py-2 font-semibold text-white hover:bg-emerald-600 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
                >

                {buttonText}
            </button>
        </>
    );
};

export default Counter;