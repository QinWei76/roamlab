// RoamLab 11A: inventory only; not used by runtime navigation.
// Route presence does not establish functionality or successful deployment.
export type DevelopmentStatus = "planned" | "placeholder" | "prototype" | "implemented" | "tested" | "locked" | "unverified";
export type RouteDomain = "home" | "adventure" | "explorer" | "reality" | "gear" | "knowledge" | "stories" | "community" | "expert" | "account" | "commerce" | "legal" | "internal";
export interface RouteEntry {
  path: string;
  domain: RouteDomain;
  presence: "present" | "planned";
  status: DevelopmentStatus;
  visual: DevelopmentStatus;
  interaction: DevelopmentStatus;
  data: DevelopmentStatus;
  requiresAuth: boolean | "unverified"; // intended policy, not enforcement
  priority: "core" | "planned" | "reserved" | "future";
  legacy?: boolean;
  internal?: boolean;
  note?: string;
}
const existing = (path: string, domain: RouteDomain, options: Partial<Omit<RouteEntry, "path" | "domain" | "presence">> = {}): RouteEntry => ({
  path, domain, presence: "present", status: "unverified", visual: "unverified", interaction: "unverified", data: "unverified", requiresAuth: "unverified", priority: "core", ...options
});
export const routeRegistry: readonly RouteEntry[] = [
  existing("/adventure/create", "adventure", {}),
  existing("/adventure/together", "adventure", {"requiresAuth":true}),
  existing("/badges", "account", {"legacy":true}),
  existing("/digireal-preview", "adventure", {}),
  existing("/disclosure", "legal", {}),
  existing("/explorer/3d-preview", "explorer", {}),
  existing("/explorer/create", "explorer", {}),
  existing("/explorer/face-test", "explorer", {"internal":true,"priority":"planned"}),
  existing("/explorer/glb-diagnostic", "explorer", {"internal":true,"priority":"planned"}),
  existing("/explorer/male-test", "explorer", {"internal":true,"priority":"planned"}),
  existing("/explorer/network-test", "explorer", {"internal":true,"priority":"planned"}),
  existing("/explorer/pipeline-test", "explorer", {"internal":true,"priority":"planned"}),
  existing("/explorer/rig-test", "explorer", {"internal":true,"priority":"planned"}),
  existing("/explorer/v2", "explorer", {}),
  existing("/gear-builder/budget", "gear", {"legacy":true}),
  existing("/gear-builder", "gear", {"legacy":true}),
  existing("/gear-builder/result", "gear", {"legacy":true}),
  existing("/gear-builder/setup", "gear", {"legacy":true}),
  existing("/gear-room/my-gear", "gear", {"visual":"locked","note":"Mobile visual accepted; preserve accepted warm glow. Full feature acceptance not implied."}),
  existing("/gear-room", "gear", {"visual":"locked","note":"Mobile visual accepted; preserve accepted warm glow. Full feature acceptance not implied."}),
  existing("/gear/[category]", "gear", {"legacy":true}),
  existing("/gear", "gear", {"legacy":true}),
  existing("/gear/power", "gear", {"legacy":true}),
  existing("/gear/product/[slug]", "gear", {"legacy":true}),
  existing("/gear/product/compact-power", "gear", {"legacy":true}),
  existing("/gear/product/mid-size-power", "gear", {"legacy":true}),
  existing("/journal", "stories", {}),
  existing("/learn", "knowledge", {}),
  existing("/me", "account", {"requiresAuth":true}),
  existing("/menu", "account", {}),
  existing("/my-adventures", "adventure", {"requiresAuth":true}),
  existing("/my-stories", "stories", {"requiresAuth":true}),
  existing("/", "home", {"visual":"locked","note":"Mobile visual accepted; preserve accepted warm glow. Full feature acceptance not implied."}),
  existing("/prepare", "gear", {}),
  existing("/safety", "knowledge", {}),
  existing("/start-here/discover/matches", "reality", {"legacy":true}),
  existing("/start-here/discover", "reality", {"legacy":true}),
  existing("/start-here", "reality", {"legacy":true}),
  existing("/stories/create", "stories", {}),
  existing("/test-dependency", "internal", {"internal":true,"priority":"planned"}),
  existing("/test-power-action", "internal", {"internal":true,"priority":"planned"}),
  existing("/test-power-mission", "internal", {"internal":true,"priority":"planned"}),
  existing("/test-power", "internal", {"internal":true,"priority":"planned"}),
  existing("/ways-in/drive/budget", "reality", {"legacy":true}),
  existing("/ways-in/drive/crew", "reality", {"legacy":true}),
  existing("/ways-in/drive/duration", "reality", {"legacy":true}),
  existing("/ways-in/drive/gear", "reality", {"legacy":true}),
  existing("/ways-in/drive", "reality", {"legacy":true}),
  existing("/ways-in/drive/setup", "reality", {"legacy":true}),
  existing("/ways-in", "reality", {"legacy":true}),
  existing("/wild-plan/advisor", "reality", {"legacy":true}),
  existing("/wild-plan/advisor/prepare", "reality", {"legacy":true}),
  existing("/wild-plan/advisor/profile", "reality", {"legacy":true}),
  existing("/wild-plan/budget", "reality", {"legacy":true}),
  existing("/wild-plan/destination/intelligence", "reality", {"legacy":true}),
  existing("/wild-plan/destination", "reality", {"legacy":true}),
  existing("/wild-plan", "reality", {"legacy":true}),
  existing("/wild-plan/route", "reality", {"legacy":true}),
  existing("/my-worlds", "adventure", {status:"placeholder",visual:"placeholder",interaction:"unverified",data:"planned",requiresAuth:true,note:"11C skeleton only; authentication policy not enforced."}),
  existing("/adventure/intelligence", "adventure", {status:"placeholder",visual:"placeholder",interaction:"unverified",data:"planned",requiresAuth:true,note:"11C skeleton only; authentication policy not enforced."}),
  existing("/adventure/prepare", "adventure", {status:"placeholder",visual:"placeholder",interaction:"unverified",data:"planned",requiresAuth:true,note:"11C skeleton only; authentication policy not enforced."}),
  existing("/adventure/journey", "adventure", {status:"placeholder",visual:"placeholder",interaction:"unverified",data:"planned",requiresAuth:true,note:"11C skeleton only; authentication policy not enforced."}),
  existing("/adventure/debrief", "adventure", {status:"placeholder",visual:"placeholder",interaction:"unverified",data:"planned",requiresAuth:true,note:"11C skeleton only; authentication policy not enforced."}),
  existing("/reality", "reality", {status:"placeholder",visual:"placeholder",interaction:"unverified",data:"planned",requiresAuth:true,note:"11C skeleton only; authentication policy not enforced."}),
  existing("/my-real-trips", "reality", {status:"placeholder",visual:"placeholder",interaction:"unverified",data:"planned",requiresAuth:true,note:"11C skeleton only; authentication policy not enforced."}),
];
// Future routes are intentionally not assigned URLs until the corresponding
// skeleton batch approves them. Do not expose unimplemented links.
