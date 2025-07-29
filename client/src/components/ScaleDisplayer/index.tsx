import { useScale } from "../../hooks/useScale"
import { CircularProgress } from "@mui/material"
import { ScaleFetchingError } from "./ScaleFetchingError"
import { Scale } from "./Scale"

export const ScaleDisplayer = () => {
    const {
        scale,
        loading,
        error,
        root,
        mode
    } = useScale('Scales');

    return (
        <>
            {error && <ScaleFetchingError error={error}/>}
            {scale && (
                <> {
                  loading
                    ? <CircularProgress sx={{ ml: 'auto', mr: 'auto' }}/>
                    : <Scale root={root} mode={mode} scale={scale}/>
                } </>
            )}
        </>
    )
};
