import { useEffect, useState } from "react";
import { apiRequest } from "./services/api";
import { Header, Sidebar } from "./components/Layout";
import { ConfirmDialog, Toast } from "./components/Feedback";
import {
  PlatformModal,
  SurveyProfileModal,
  TransactionModal,
} from "./components/Modals";
import { Loader } from "./components/Common";
import DashboardPage from "./pages/DashboardPage";
import PlatformsPage from "./pages/PlatformsPage";
import TransactionsPage from "./pages/TransactionsPage";
import StatisticsPage from "./pages/StatisticsPage";
import ConversionPage from "./pages/ConversionPage";
import SettingsPage from "./pages/SettingsPage";

export default function Workspace({ token, user, onLogout }) {
  const [page, setPage] = useState("dashboard"),
    [platforms, setPlatforms] = useState([]),
    [transactions, setTransactions] = useState([]),
    [summary, setSummary] = useState({}),
    [loading, setLoading] = useState(true),
    [modal, setModal] = useState(null),
    [toast, setToast] = useState(""),
    [confirmation, setConfirmation] = useState(null),
    [mobileNav, setMobileNav] = useState(false);
  const load = async () => {
    setLoading(true);
    try {
      const [platformData, transactionData, dashboardData] = await Promise.all([
        apiRequest("/platforms", {}, token),
        apiRequest("/transactions", {}, token),
        apiRequest("/dashboard", {}, token),
      ]);
      setPlatforms(platformData);
      setTransactions(transactionData.data);
      setSummary(dashboardData);
    } catch (error) {
      if (error.message.includes("Unauthenticated")) onLogout();
      else setToast({ type: "error", message: error.message });
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, []);
  useEffect(() => {
    if (toast) {
      const id = setTimeout(() => setToast(""), 2600);
      return () => clearTimeout(id);
    }
  }, [toast]);
  useEffect(() => {
    if (!mobileNav) return;
    function closeOnEscape(event) {
      if (event.key === "Escape") setMobileNav(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileNav]);
  const navigate = (target) => {
    setPage(target);
    setMobileNav(false);
  };
  const save = async (path, body) => {
    try {
      await apiRequest(
        path,
        { method: "POST", body: JSON.stringify(body) },
        token,
      );
      setModal(null);
      setToast({ type: "success", message: "Data berhasil disimpan." });
      load();
    } catch (error) {
      setToast({ type: "error", message: error.message });
    }
  };
  const requestRemove = (type, id) => {
    const item =
      type === "platforms"
        ? platforms.find((entry) => entry.id === id)
        : transactions.find((entry) => entry.id === id);
    setConfirmation({
      type,
      id,
      name:
        type === "platforms"
          ? item?.name
          : item?.description || "transaksi ini",
    });
  };
  const confirmRemove = async () => {
    if (!confirmation) return;
    const target = confirmation;
    setConfirmation({ ...target, loading: true });
    try {
      await apiRequest(
        `/${target.type}/${target.id}`,
        { method: "DELETE" },
        token,
      );
      setConfirmation(null);
      setToast({ type: "success", message: "Data berhasil dihapus." });
      load();
    } catch (error) {
      setConfirmation(null);
      setToast({ type: "error", message: error.message });
    }
  };
  const toggleCheckIn = async (id) => {
    setPlatforms((items) =>
      items.map((item) =>
        item.id === id ? { ...item, check_in_loading: true } : item,
      ),
    );
    try {
      const result = await apiRequest(
        `/platforms/${id}/check-in`,
        { method: "POST" },
        token,
      );
      setPlatforms((items) =>
        items.map((item) =>
          item.id === id
            ? {
                ...item,
                checked_in_today: result.checked_in_today,
                last_check_in_date: result.checked_in_today
                  ? result.check_in_date
                  : item.last_check_in_date,
                check_in_loading: false,
              }
            : item,
        ),
      );
      setToast({
        type: result.checked_in_today ? "success" : "info",
        message: result.checked_in_today
          ? "Check-in hari ini berhasil dicatat."
          : "Check-in hari ini dibatalkan.",
      });
    } catch (error) {
      setPlatforms((items) =>
        items.map((item) =>
          item.id === id ? { ...item, check_in_loading: false } : item,
        ),
      );
      setToast({ type: "error", message: error.message });
    }
  };
  const saveSurveyProfile = async (platform, profile) => {
    try {
      const updated = await apiRequest(
        `/platforms/${platform.id}/survey-profile`,
        { method: "PUT", body: JSON.stringify(profile) },
        token,
      );
      setPlatforms((items) =>
        items.map((item) =>
          item.id === updated.id ? { ...item, ...updated } : item,
        ),
      );
      setModal(null);
      setToast({
        type: "success",
        message: "Profil survei berhasil disimpan.",
      });
    } catch (error) {
      setToast({ type: "error", message: error.message });
    }
  };
  const shared = {
    onSaveTarget: async (target) => {
      const dashboard = await apiRequest(
        "/income-target",
        {
          method: "PUT",
          body: JSON.stringify(target),
        },
        token,
      );
      setSummary(dashboard);
      setToast({
        type: "success",
        message: "Target penghasilan berhasil disimpan.",
      });
    },
    summary,
    platforms,
    transactions,
    onAdd: () => setModal("transaction"),
    navigate,
    onCheckIn: toggleCheckIn,
  };
  return (
    <div className="app-shell">
      {mobileNav && <div className="nav-backdrop" onClick={() => setMobileNav(false)} />}
      <Sidebar
        page={page}
        navigate={navigate}
        onLogout={onLogout}
        open={mobileNav}
      />
      <div className="content">
        <Header
          page={page}
          user={user}
          summary={summary}
          menuOpen={mobileNav}
          onMenu={() => setMobileNav(!mobileNav)}
          onAdd={() => setModal("transaction")}
          onSettings={() => navigate("settings")}
        />
        {loading ? (
          <Loader />
        ) : (
          <>
            {page === "dashboard" && <DashboardPage {...shared} />}{" "}
            {page === "platforms" && (
              <PlatformsPage
                items={platforms}
                onAdd={() => setModal("platform")}
                onDelete={(id) => requestRemove("platforms", id)}
                onCheckIn={toggleCheckIn}
                onSurveyProfile={(platform) =>
                  setModal({ type: "survey-profile", platform })
                }
              />
            )}{" "}
            {page === "transactions" && (
              <TransactionsPage
                items={transactions}
                onAdd={() => setModal("transaction")}
                onDelete={(id) => requestRemove("transactions", id)}
              />
            )}{" "}
            {page === "statistics" && <StatisticsPage token={token} />}{" "}
            {page === "conversion" && <ConversionPage token={token} />}{" "}
            {page === "settings" && (
              <SettingsPage user={user} token={token} onSaved={setToast} />
            )}
          </>
        )}
      </div>
      {modal === "platform" && (
        <PlatformModal
          close={() => setModal(null)}
          save={(body) => save("/platforms", body)}
        />
      )}{" "}
      {modal === "transaction" && (
        <TransactionModal
          platforms={platforms}
          close={() => setModal(null)}
          save={(body) => save("/transactions", body)}
          onNeedPlatform={() => setModal("platform")}
        />
      )}{" "}
      {modal?.type === "survey-profile" && (
        <SurveyProfileModal
          platform={modal.platform}
          close={() => setModal(null)}
          save={(profile) => saveSurveyProfile(modal.platform, profile)}
        />
      )}{" "}
      {confirmation && (
        <ConfirmDialog
          item={confirmation}
          onCancel={() => setConfirmation(null)}
          onConfirm={confirmRemove}
        />
      )}{" "}
      {toast && <Toast notification={toast} onClose={() => setToast("")} />}
    </div>
  );
}
