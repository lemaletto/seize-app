import 'dayjs';

declare module 'dayjs' {
  interface Dayjs {
    fromNow();
  }
}

declare module '@env' {
  export const API_BASE: string;
  export const AWS_KEY_ID: string;
  export const AWS_SECRET: string;
  export const API_KEY: string;
}
