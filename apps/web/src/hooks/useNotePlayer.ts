import { useState } from "react";
import * as Tone from "tone";
import { SampleLibrary } from '@stellarogs/tonejs-instruments';


export const useNotePlayer = (
    notes: string[],
    instrument: string
) => {
    const [player, setPlayer] = useState<Tone.Sampler | null>(null);
    const [loading, setLoading] = useState(false);

    const handlePlay = async () => {
        await Tone.start();

        if (!player) {
            setLoading(true);
            const inst = await SampleLibrary.load({
                instruments: instrument,
                baseUrl: 'https://unpkg.com/@stellarogs/tonejs-instruments@latest/dist/'
            });
            inst.toDestination();
            setPlayer(inst);
            setLoading(false);
            return;
        }

        const now = Tone.now();
        notes.forEach((note, idx) => {
            player.triggerAttackRelease(
                note,
                '8n',
                now + idx * 0.4
            );
        })
    };

    return { loading, play: handlePlay };
};
