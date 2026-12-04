import { PageShell, Placeholder } from "../../../../components/shared/RoamShell";

export default function Page() {
  return <PageShell title="My Real Gear" activePath="/gear-room"><Placeholder description="Manage your real-world outdoor equipment." backHref="/gear-room/my-gear" /></PageShell>;
}
