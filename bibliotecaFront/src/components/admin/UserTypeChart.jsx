import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import Card from '../common/Card';

export default function UserTypeChart({ data = [] }) {
  return <Card className="h-80"><ResponsiveContainer><PieChart><Pie data={data} dataKey="total" nameKey="label" fill="#F97316" label /><Tooltip /></PieChart></ResponsiveContainer></Card>;
}
