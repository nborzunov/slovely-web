import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthScreen } from "./features/auth/AuthScreen";
import { GetPage } from "./features/get/GetPage";
import { PrivacyPage, TermsPage } from "./features/legal/LegalPage";
import { NotFoundPage } from "./features/not-found/NotFoundPage";

/* Authenticated web app is temporarily disabled. Uncomment when the web UI ships.
import { Gear, SignOut, UserCircle } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { NavLink, Navigate } from "react-router-dom";
import { AccountScreen } from "./features/account/AccountScreen";
import { needsOnboarding, Onboarding } from "./features/onboarding/Onboarding";
import { Practice } from "./features/practice/Practice";
import { SettingsScreen } from "./features/settings/SettingsScreen";
import { api } from "./shared/api/client";
import type { Settings } from "./shared/api/types";
import { useSession } from "./shared/session/SessionProvider";
import { Button } from "./shared/ui/Button";
import { Dialog } from "./shared/ui/Dialog";
import { Skeleton } from "./shared/ui/Feedback";

function AuthenticatedApp() {
  const { t } = useTranslation();
  const { user, logout, refreshUser } = useSession();
  const [settings, setSettings] = useState<Settings | null>(null);
  const [resetKey, setResetKey] = useState(0);
  useEffect(() => {
    if (user) void api.settings().then(setSettings);
  }, [user]);
  if (!user || !settings)
    return (
      <main className="loading-page" id="main">
        <Skeleton lines={4} />
      </main>
    );
  if (needsOnboarding(settings)) return <Onboarding settings={settings} onComplete={setSettings} />;
  const reset = async () => {
    const next = await api.reset();
    setSettings(next);
    setResetKey((value) => value + 1);
  };
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <aside className="side-nav">
        <div className="brand-mark compact">
          <span>č</span>Slovely
        </div>
        <nav aria-label="Primary">
          <NavLink to="/practice">{t("practice")}</NavLink>
          <NavLink to="/settings">
            <Gear />
            {t("settings")}
          </NavLink>
          <NavLink to="/account">
            <UserCircle />
            {t("account")}
          </NavLink>
        </nav>
        <Button variant="quiet" onClick={() => void logout()}>
          <SignOut />
          {t("logout")}
        </Button>
      </aside>
      <main id="main" className="app-main">
        <Routes>
          <Route
            path="/practice"
            element={
              <Practice
                key={resetKey}
                settings={settings}
                onSettingsChange={setSettings}
                onReset={() => {
                  if (window.confirm("Reset this conversation? Your settings stay saved."))
                    void reset();
                }}
              />
            }
          />
          <Route
            path="/settings"
            element={
              <>
                <SettingsScreen value={settings} onChange={setSettings} />
                <Dialog
                  trigger={<Button variant="danger">{t("reset")}</Button>}
                  title="Reset this conversation?"
                  description="Your learning preferences stay saved."
                >
                  <div className="dialog-actions">
                    <Button variant="danger" onClick={() => void reset()}>
                      Reset conversation
                    </Button>
                  </div>
                </Dialog>
              </>
            }
          />
          <Route path="/account" element={<AccountScreen user={user} onRefresh={refreshUser} />} />
          <Route path="*" element={<Navigate to="/practice" replace />} />
        </Routes>
      </main>
      <nav className="bottom-nav" aria-label="Mobile primary">
        <NavLink to="/practice">{t("practice")}</NavLink>
        <NavLink to="/settings">
          <Gear />
          <span className="sr-only">{t("settings")}</span>
        </NavLink>
        <NavLink to="/account">
          <UserCircle />
          <span className="sr-only">{t("account")}</span>
        </NavLink>
      </nav>
    </div>
  );
}
*/

export default function App() {
  // const { state } = useSession();
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthScreen />} />
        <Route path="/get" element={<GetPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/practice" element={<NotFoundPage />} />
        <Route path="/settings" element={<NotFoundPage />} />
        <Route path="/account" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {/* state === "signed-out" || state === "restoring" ? <AuthScreen /> : <AuthenticatedApp /> */}
    </BrowserRouter>
  );
}
