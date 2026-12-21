import {
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    OutlinedInput
} from '@mui/material'
import type { SelectChangeEvent } from '@mui/material'
import { MODES } from '../../../global/constants'
import type { ModeInfo } from '../../../global/constants'
import { useModeColor } from '../../../hooks/useModeColor'

interface MobileModeMenuFormProps {
    mode: string
    color: string
    setMode: (mode: string) => void
}

export const MobileModeMenuForm = ({
    mode,
    setMode
}: MobileModeMenuFormProps) => {
    const handleChange = (event: SelectChangeEvent<string>) => {
        const value = event.target.value
        setMode(value)
      }

    return (
        <FormControl sx={{ m: 1, minWidth: 120 }}>
          <InputLabel id="mode-label">MODE</InputLabel>
          <Select
            labelId="mode-label"
            id="mode"
            value={mode}
            onChange={handleChange}
            input={<OutlinedInput label="Mode" />}
            sx={{ color: useModeColor(mode) }}
          >
            {MODES.map((mode) => CreateMenuItem(mode))}
          </Select>
        </FormControl>
    )
};

const CreateMenuItem = (mode: ModeInfo) => {
  const color = useModeColor(mode.name)

  return (
    <MenuItem
      key={mode.name}
      value={mode.name}
      sx={{ color: color }}
    >
      { mode.short + '. ' + mode.name }
    </MenuItem>
  );
};    
