import { DEFAULT_INSTRUMENT, INSTRUMENTS, TOOL_NAME } from '../global/constants';
import { useQueryParam } from './useQueryParam';

const isInstrumentId = (id: string): boolean =>
  INSTRUMENTS.some((instrument) => instrument.id === id);

/** Selected instrument from `instrument_Scales`; unknown => default. */
export const useInstrument = () => {
  const [raw, setRaw] = useQueryParam(`instrument_${TOOL_NAME}`);
  const instrument = isInstrumentId(raw) ? raw : DEFAULT_INSTRUMENT;

  return { instrument, setInstrument: setRaw };
};
