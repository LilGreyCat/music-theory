import {Typography} from "@mui/material";

export const ScaleFetchingError = ({error}: {error: string}) => (
    <Typography variant="body1" sx={{ ml: 'auto', mr: 'auto' }} color="error">
      Error Loading scale {error}
    </Typography>
);
