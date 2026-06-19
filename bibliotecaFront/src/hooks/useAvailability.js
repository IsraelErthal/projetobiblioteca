import { useQuery } from '@tanstack/react-query';
import { computerAvailability } from '../api/computers';
import { roomAvailability } from '../api/rooms';

export default function useAvailability(spaceType, id, date) {
  return useQuery({
    queryKey: ['availability', spaceType, id, date],
    enabled: Boolean(id && date),
    queryFn: () => (spaceType === 'ROOM' ? roomAvailability(id, date) : computerAvailability(id, date))
  });
}
