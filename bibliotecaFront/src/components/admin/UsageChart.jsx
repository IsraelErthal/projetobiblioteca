import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Card from '../common/Card';

export default function UsageChart({ data = [] }) {
  return <Card className="h-80"><ResponsiveContainer><BarChart data={data}><XAxis dataKey="label" /><YAxis /><Tooltip /><Bar dataKey="total" fill="#1B3A6B" /></BarChart></ResponsiveContainer></Card>;
}
