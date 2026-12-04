import { PageShell, Placeholder } from "../../../../components/shared/RoamShell";

export default function Page() {
  return <PageShell title="My Loadouts" activePath="/gear-room"><Placeholder description="Organize equipment for your expeditions." backHref="/gear-room/my-gear" /></PageShell>;
}
