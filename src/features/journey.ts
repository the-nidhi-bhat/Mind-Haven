import { currentRecords } from "../lib/session";
export function checkHealingAccess(e: React.MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  const records = currentRecords();
  const raw = records.getItem("mh_stress_assessment");
  const currentUser =
    records.getItem("mh_user") || sessionStorage.getItem("mh_user");

  if (!raw) {
    window.location.href = "/assessment";
    return;
  }

  try {
    const data = JSON.parse(raw);
    // FORCE RETAKE if email missing or mismatch
    if (!data.userEmail || data.userEmail !== currentUser) {
      records.removeItem("mh_stress_assessment"); // Clean up
      window.location.href = "/assessment";
      return;
    }
    if (typeof data.totalScore !== "number") {
      window.location.href = "/assessment";
      return;
    }

    // Success
    window.location.href = "/healing-journey";
  } catch (err) {
    window.location.href = "/assessment";
  }
}
