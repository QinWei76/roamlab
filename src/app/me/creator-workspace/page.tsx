import { PageShell, Placeholder, InteractiveButton } from "../../../components/shared/RoamShell";
export default function Page() { return <PageShell title="Creator Workspace" activePath="/me"><Placeholder description="Manage your creator activity." backHref="/me" /><InteractiveButton href="/creator-studio">Creator Studio</InteractiveButton></PageShell>; }
