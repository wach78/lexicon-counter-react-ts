type ButtonVariant = "primary" | "danger" | "secondary";

interface ButtonProps {
    text: string;
    onClick: () => void;
    variant?: ButtonVariant;
}

const variantClasses = {
    primary: "bg-emerald-500 hover:bg-emerald-600",
    danger: "bg-red-500 hover:bg-red-600",
    secondary: "bg-slate-600 hover:bg-slate-700",
};

const Button = ({
    text,
    onClick,
    variant = "primary"
}: ButtonProps) => {
    return (
        <button 
            onClick={onClick} 
            className={`rounded-lg px-4 py-2 font-semibold text-white transition-colors ${variantClasses[variant]}`}
            >
                
            {text}
        
        </button>
    );
};

export default Button;