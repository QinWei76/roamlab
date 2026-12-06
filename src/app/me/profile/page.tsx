import { PageShell, Placeholder } from "../../../components/shared/RoamShell";
export default function Page() { return <PageShell title="My Profile" activePath="/me"><Placeholder description="Manage your personal profile." backHref="/me" /></PageShell>; }
