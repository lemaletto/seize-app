import 'dayjs';

declare module 'dayjs' {
  interface Dayjs {
    fromNow();
  }
}

declare module '@env' {
  export const API_BASE: string;
}
