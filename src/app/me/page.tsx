import AccountStatus from "../../components/auth/AccountStatus";
import { createClient } from "../../lib/supabase/server";
import { redirect } from "next/navigation";
import { PageShell, InteractiveButton } from "../../components/shared/RoamShell";
const groups = [
  {
    "title": "PERSONAL SPACE",
    "items": [
      {
        "label": "My Room",
        "href": "/me/room"
      },
      {
        "label": "Decorate My Room",
        "href": "/me/decorate"
      },
      {
        "label": "Decoration Market",
        "href": "/me/decoration-market"
      }
    ]
  },
  {
    "title": "MY IDENTITY",
    "items": [
      {
        "label": "My Profile",
        "href": "/me/profile"
      },
      {
        "label": "My Explorers",
        "href": "/me/explorers"
      },
      {
        "label": "My Membership",
        "href": "/me/membership"
      },
      {
        "label": "My Certifications",
        "href": "/me/certifications"
      }
    ]
  },
  {
    "title": "MY ADVENTURES",
    "items": [
      {
        "label": "My Worlds",
        "href": "/my-worlds"
      },
      {
        "label": "My Adventures",
        "href": "/my-adventures"
      },
      {
        "label": "My Real Trips",
        "href": "/my-real-trips"
      },
      {
        "label": "My Teams",
        "href": "/my-teams"
      }
    ]
  },
  {
    "title": "MY ASSETS",
    "items": [
      {
        "label": "My Real Gear",
        "href": "/gear-room/my-gear/real-gear?from=me"
      },
      {
        "label": "My Virtual Gear",
        "href": "/gear-room/my-gear/virtual-gear?from=me"
      },
      {
        "label": "My Loadouts",
        "href": "/gear-room/my-gear/loadouts?from=me"
      },
      {
        "label": "My Field Manual",
        "href": "/gear-room/my-gear/field-manual?from=me"
      }
    ]
  },
  {
    "title": "MY PROGRESSION",
    "items": [
      {
        "label": "Explorer Passport",
        "href": "/me/passport"
      },
      {
        "label": "My Crystal Vault",
        "href": "/me/crystal-vault"
      },
      {
        "label": "My Skills",
        "href": "/me/skills"
      },
      {
        "label": "My Discovery Collection",
        "href": "/me/discovery-collection"
      }
    ]
  },
  {
    "title": "MY CREATIONS",
    "items": [
      {
        "label": "My Stories",
        "href": "/my-stories"
      },
      {
        "label": "My Media",
        "href": "/me/media"
      },
      {
        "label": "My Creations",
        "href": "/me/creations"
      },
      {
        "label": "My Published Works",
        "href": "/me/published-works"
      }
    ]
  },
  {
    "title": "MY SERVICES",
    "items": [
      {
        "label": "My Consultations",
        "href": "/me/consultations"
      },
      {
        "label": "Expert Workspace",
        "href": "/me/expert-workspace"
      },
      {
        "label": "Creator Workspace",
        "href": "/me/creator-workspace"
      },
      {
        "label": "My Contributions",
        "href": "/me/contributions"
      }
    ]
  },
  {
    "title": "MY ACCOUNT",
    "items": [
      {
        "label": "My Orders",
        "href": "/me/orders"
      },
      {
        "label": "My Earnings",
        "href": "/me/earnings"
      },
      {
        "label": "My Entitlements",
        "href": "/me/entitlements"
      },
      {
        "label": "Settings",
        "href": "/me/settings"
      }
    ]
  }
];
export default async function Page() { const client=await createClient(); const {data:{user},error}=await client.auth.getUser(); if(error||!user)redirect("/login"); return <PageShell title="My RoamLab" activePath="/me"><p>Your explorer, adventures, collections and personal space.</p><AccountStatus email={user.email ?? "Explorer"}/>{groups.map(group => <section key={group.title} style={{marginTop:28}}><h2 style={{fontSize:14,letterSpacing:"0.12em",color:"#e8ad72",marginBottom:12}}>{group.title}</h2><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%, 145px),1fr))",gap:12}}>{group.items.map(item => <InteractiveButton key={item.href} href={item.href}>{item.label}</InteractiveButton>)}</div></section>)}</PageShell>; }
