import { PageShell, Placeholder } from "../../../../components/shared/RoamShell";

export default async function Page({ searchParams }: { searchParams: Promise<{ from?: string | string[] }> }) {
  const { from } = await searchParams;
  const backHref = from === "field-library" ? "/field-library" : "/gear-room/my-gear";
  return <PageShell title="My Field Manual" activePath={from === "field-library" ? undefined : "/gear-room"}><Placeholder description="Collect field knowledge, observations and lessons learned." backHref={backHref} /></PageShell>;
}
