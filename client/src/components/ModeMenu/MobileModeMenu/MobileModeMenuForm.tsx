import {
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    OutlinedInput
} from '@mui/material'
import type { SelectChangeEvent } from '@mui/material'
import { MODES, MODES_SHORT, COLORS } from '../constants'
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
            {MODES.map((mode, idx) => (
              <MenuItem
                key={mode}
                value={mode}
                sx={{ color: COLORS[idx] }}
              >
                { MODES_SHORT[MODES.indexOf(mode)] + '. ' + mode }
              </MenuItem>
            ))}
          </Select>
        </FormControl>
    )
};
    
