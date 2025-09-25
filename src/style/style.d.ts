import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    name: string;
    colors: {
      background: string;
      surface: string;
      primary: string;
      accent: string;
      text: string;
      muted: string;
      pokeball: string;
    };
    radii: {
      card: string;
    };
  }
}
