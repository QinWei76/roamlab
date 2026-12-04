import { PageShell, Placeholder } from "../../../../components/shared/RoamShell";

export default function Page() {
  return <PageShell title="My Field Manual" activePath="/gear-room"><Placeholder description="Collect field knowledge, observations and lessons learned." backHref="/gear-room/my-gear" /></PageShell>;
}
