import { PageShell, Placeholder } from "../../../../components/shared/RoamShell";

export default function Page() {
  return <PageShell title="My Virtual Gear" activePath="/gear-room"><Placeholder description="Manage your virtual expedition equipment." backHref="/gear-room/my-gear" /></PageShell>;
}
