import { PageShell, Placeholder } from "../../../../components/shared/RoamShell";

export default async function Page({ searchParams }: { searchParams: Promise<{ from?: string | string[] }> }) {
  const { from } = await searchParams;
  return <PageShell title="My Loadouts" activePath={from === "me" ? "/me" : "/gear-room"}><Placeholder description="Organize equipment for your expeditions." backHref={from === "me" ? "/me" : "/gear-room/my-gear"} /></PageShell>;
}
