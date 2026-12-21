// No top-level import/export here: this file must stay a global script so
// that `declare module` declares the module instead of augmenting it.
declare module '@stellarogs/tonejs-instruments' {
  export interface SampleLibraryOptions {
    instruments: string | string[];
    baseUrl?: string;
    ext?: string;
    minify?: boolean;
    onload?: () => void;
  }
  export const SampleLibrary: {
    // Synchronous: completion is signalled through `onload`.
    load(options: SampleLibraryOptions): import('tone').Sampler;
  };
}
