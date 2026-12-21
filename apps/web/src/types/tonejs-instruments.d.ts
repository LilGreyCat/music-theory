import * as Tone from 'tone';

declare module '@stellarogs/tonejs-instruments' {
  export interface SampleLibraryOptions {
    instruments: string | string[];
    baseUrl?: string;
  }
  export class SampleLibrary {
    static load(options: SampleLibraryOptions): Promise<Tone.Sampler>;
  }
}
