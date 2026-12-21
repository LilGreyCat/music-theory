// No top-level import/export here: this file must stay a global script so
// that `declare module` declares the module instead of augmenting it.
declare module '@stellarogs/tonejs-instruments' {
  export interface SampleLibraryOptions {
    instruments: string | string[];
    baseUrl?: string;
  }
  export const SampleLibrary: {
    load(options: SampleLibraryOptions): Promise<import('tone').Sampler>;
  };
}
