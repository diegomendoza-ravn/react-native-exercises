import { StyleSheet } from 'react-native-unistyles';

const breakpoints = {
  base: 0, // <-- make sure to register one breakpoint with value 0
  // TODO: add breakpoint
};

type AppBreakpoints = typeof breakpoints;

declare module 'react-native-unistyles' {
  export interface UnistylesBreakpoints extends AppBreakpoints {}
}

StyleSheet.configure({ breakpoints });
