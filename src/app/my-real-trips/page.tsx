import { PageShell, Placeholder } from "../../components/shared/RoamShell";

export default function Page() {
  return <PageShell title="My Real Trips" activePath="/my-real-trips"><Placeholder description="Manage your real-world expedition plans and records." backHref="/me" /></PageShell>;
}
