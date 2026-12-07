import { PageShell, Placeholder } from "../../components/shared/RoamShell";

export default function Page() {
  return <PageShell title="My Worlds" activePath="/my-worlds"><Placeholder description="Your persistent virtual worlds will appear here." backHref="/me" /></PageShell>;
}
