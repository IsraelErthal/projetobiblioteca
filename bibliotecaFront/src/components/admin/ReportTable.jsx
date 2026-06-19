import Card from '../common/Card';

export default function ReportTable({ rows = [] }) {
  return <Card><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="py-2">Item</th><th>Total</th><th>%</th></tr></thead><tbody>{rows.map((row) => <tr className="border-b last:border-0" key={row.label}><td className="py-2">{row.label}</td><td>{row.total}</td><td>{row.percentage}</td></tr>)}</tbody></table></Card>;
}
