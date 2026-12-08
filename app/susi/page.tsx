import { redirect } from "next/navigation";

// Legacy route is intentionally disabled: this project now serves regular admissions only.
export default function LegacyAdmissionsPage(): never {
  redirect("/");
}
