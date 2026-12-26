import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'br.com.manausfood.entregador',
  appName: 'ManausFood Entregador',
  webDir: 'www',
  android: { allowMixedContent: false },
  plugins: {
    LocalNotifications: { smallIcon: 'ic_stat_mf', iconColor: '#EF4D24' },
    BackgroundGeolocation: { backgroundTitle: 'ManausFood', backgroundMessage: 'GPS ativo durante a entrega' }
  }
};
export default config;
