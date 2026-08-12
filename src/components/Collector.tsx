
interface CollectorProps {
    value: number;
}

const Collector = ({ value }: CollectorProps) => {
    return (
    <div>
        <p className="text-sm font-semibold text-emerald-400">SAMLAREN</p>
        <h2 className="my-2 text-5xl font-bold">{value}</h2>
        <p className="text-sm text-slate-400">Totala poäng insamlade</p>
    </div>
    );
};

export default Collector;
