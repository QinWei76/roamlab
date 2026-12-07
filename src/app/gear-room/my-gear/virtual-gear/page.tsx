import { PageShell, Placeholder } from "../../../../components/shared/RoamShell";

export default async function Page({ searchParams }: { searchParams: Promise<{ from?: string | string[] }> }) {
  const { from } = await searchParams;
  return <PageShell title="My Virtual Gear" activePath={from === "me" ? "/me" : "/gear-room"}><Placeholder description="Manage your virtual expedition equipment." backHref={from === "me" ? "/me" : "/gear-room/my-gear"} /></PageShell>;
}
