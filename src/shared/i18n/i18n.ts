import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const en = {
  translation: {
    brand: "Chatty",
    signInTitle: "Speak Slovenian.",
    signInBody:
      "Continue the same practice on Telegram and the web. Your history and settings stay together.",
    telegram: "Continue with Telegram",
    google: "Continue with Google",
    providerMissing: "This sign-in method is not configured yet.",
    practice: "Practice",
    settings: "Settings",
    account: "Account",
    logout: "Log out",
    messagePlaceholder: "Write something in Slovenian",
    send: "Send",
    record: "Record voice",
    stop: "Stop",
    cancel: "Cancel",
    retry: "Try again",
    loadOlder: "Load older practice",
    emptyTitle: "Start where you are.",
    emptyBody: "Write a sentence or ask Chatty to open the conversation.",
    opener: "Give me an opener",
    telegramVoice: "Audio message sent via Telegram",
    webVoice: "Audio message sent via web",
    offline: "You are offline. Your draft is safe.",
    sessionExpired: "Your session expired. Sign in again.",
    saved: "Saved",
    save: "Save changes",
    reset: "Reset conversation",
    linked: "Linked sign-in methods",
    link: "Link",
    subscribe: "Subscribe",
    premiumActive: "Premium active",
    premiumInactive: "Free trial",
    trialUsage: "{{used}} of {{limit}} free practice messages used",
    onboardingTitle: "Make practice sound like you",
    onboardingBody: "A few choices help Chatty use the right level and Slovenian forms.",
    continue: "Continue",
    back: "Back",
    finish: "Start practicing",
  },
};

const sl = {
  translation: {
    ...en.translation,
    practice: "Vaja",
    settings: "Nastavitve",
    account: "Račun",
    logout: "Odjava",
    send: "Pošlji",
    cancel: "Prekliči",
    retry: "Poskusi znova",
    save: "Shrani spremembe",
  },
};
const ru = {
  translation: {
    ...en.translation,
    practice: "Практика",
    settings: "Настройки",
    account: "Аккаунт",
    logout: "Выйти",
    send: "Отправить",
    cancel: "Отмена",
    retry: "Повторить",
    save: "Сохранить",
  },
};

void i18n.use(initReactI18next).init({
  resources: { en, sl, ru },
  lng: localStorage.getItem("chatty-language") ?? "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
