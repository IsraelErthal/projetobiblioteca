import Spinner from '../common/Spinner';
import SpaceCard from './SpaceCard';

export default function SpaceGrid({ spaces = [], type, isLoading, onReserve, actionLabel }) {
  if (isLoading) return <div className="grid place-items-center py-16"><Spinner /></div>;
  return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{spaces.map((space) => <SpaceCard key={space.id} space={space} type={type} onReserve={onReserve} actionLabel={actionLabel} />)}</div>;
}
