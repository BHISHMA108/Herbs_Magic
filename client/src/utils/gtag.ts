export {}; // Add this line to make the file a module

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}
