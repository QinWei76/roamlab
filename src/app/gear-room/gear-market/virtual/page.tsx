import { PageShell, Placeholder } from "../../../../components/shared/RoamShell";

export default function Page() {
  return <PageShell title="Virtual Gear Market" activePath="/gear-room"><Placeholder description="Discover equipment for your virtual expeditions." backHref="/gear-room/gear-market" /></PageShell>;
}
