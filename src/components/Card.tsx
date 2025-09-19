type CardProps = {
  title: string;
  description: string;
  price?: string;
};

export default function Card({ title, description, price }: CardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-md p-4">
      <h3 className="text-base font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-sm text-slate-600">{description}</p>
      {price && <p className="mt-3 text-sm font-medium text-slate-900">{price}</p>}
      <button className="mt-3 text-sm text-blue-600 hover:text-blue-700">Detalhes</button>
    </div>
  );
}
