import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mathworld.app',
  appName: '数学世界',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
