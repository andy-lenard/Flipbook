export type Screen = 'landing' | 'conversion' | 'editor' | 'viewer';

export interface EditorSettings {
  pageThickness: number;
  shadowIntensity: number;
  pageTurnSFX: boolean;
}

export interface PageProperties {
  bleed: string;
  finish: 'matte' | 'gloss';
}
