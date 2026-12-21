import { ButtonBase, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'
import type { SxProps, Theme } from '@mui/material'
import { useNoteColor } from '../../hooks/useNoteColor'

interface ScaleStepProps {
  note: string
  role: string
  active?: boolean
  onPlay?: () => void
}

const LETTER_WORDS: Record<string, string> = {
  C: 'C', D: 'D', E: 'E', F: 'F', G: 'G', A: 'A', B: 'B',
}

const ACCIDENTAL_WORDS: Record<string, string> = {
  '#': 'sharp',
  '##': 'double sharp',
  b: 'flat',
  bb: 'double flat',
}

/** "Eb" -> "E flat", "C##" -> "C double sharp". */
const spokenName = (note: string): string => {
  const letter = LETTER_WORDS[note.charAt(0)] ?? note.charAt(0)
  const accidental = ACCIDENTAL_WORDS[note.slice(1)]
  return accidental ? `${letter} ${accidental}` : letter
}

const stepSx = (color: string, active: boolean): SxProps<Theme> => ({
  display: 'flex',
  flexDirection: {md: 'column'},
  alignItems: 'center',
  justifyContent: {md: 'center', xs: 'space-between'},
  bgcolor: 'background.paper',
  border: `1px solid`,
  borderColor: active ? color : alpha(color, 0.5),
  backgroundColor: alpha(color, active ? 0.35 : 0.1),
  borderRadius: '8px',
  p: 1,
  m: 0.5,
  minWidth: { md: 100, xs: '80%' },
  minHeight: 60,
  textAlign: 'center',
  color: color,
  cursor: 'pointer',
  '&.Mui-focusVisible': {
    outline: `2px solid ${color}`,
    outlineOffset: '2px',
  },
});

const roleSx = (color: string): SxProps<Theme> => ({
  width: {xs: '70px'},
  height: {xs: '40px'},
  display: {xs: 'flex'},
  alignItems: {xs: 'center'},
  justifyContent: {xs: 'center'},
  borderLeft: {xs: '1px solid', md: 'none'},
  borderColor: {xs: color, md: 'none'},
});

export const ScaleStep: React.FC<ScaleStepProps> = ({
  note, role, active = false, onPlay,
}) => {
  const color = useNoteColor(note);

  return (
    <ButtonBase
      component="button"
      type="button"
      onClick={onPlay}
      aria-label={`Play ${spokenName(note)}`}
      aria-current={active ? 'true' : undefined}
      sx={stepSx(color, active)}
    >
      <Typography variant="h6" sx={{width: {xs: '100%'}}} >
        {note.replaceAll('#', '♯').replaceAll('b', '♭')}
      </Typography>
      <Typography variant="caption" sx={roleSx(color)} color="text.secondary">
        {role}
      </Typography>
    </ButtonBase>
  );
};
