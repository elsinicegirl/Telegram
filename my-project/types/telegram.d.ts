interface TelegramWebApp {
  initData: string;
  initDataUnsafe: any;
  ready(): void;
  expand(): void;
}

interface Window {
  Telegram?: {
    WebApp: TelegramWebApp;
  };
}