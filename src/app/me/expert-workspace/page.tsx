import { PageShell, Placeholder, InteractiveButton } from "../../../components/shared/RoamShell";
export default function Page() { return <PageShell title="Expert Workspace" activePath="/me"><Placeholder description="Expert tools will be available to authorized experts." backHref="/me" /><InteractiveButton href="/expert-center">Expert Center</InteractiveButton></PageShell>; }
