// Canonical V3 navigation. Existing means route exists, not feature complete.
// requiresAuth describes intended policy, not implemented enforcement.
export const navigation = {
  "createExplorer": {
    "id": "createExplorer",
    "label": "Create Your Explorer",
    "href": "/explorer/create",
    "description": "Create a digital explorer",
    "status": "existing",
    "requiresAuth": false
  },
  "buildAdventure": {
    "id": "buildAdventure",
    "label": "Build Your Adventure",
    "href": "/adventure/create",
    "description": "Design a virtual journey",
    "status": "existing",
    "requiresAuth": false
  },
  "exploreTogether": {
    "id": "exploreTogether",
    "label": "Explore Together",
    "href": "/adventure/together",
    "description": "Create and plan with friends",
    "status": "existing",
    "requiresAuth": true
  },
  "bringToLife": {
    "id": "bringToLife",
    "label": "Bring It to Life",
    "href": "/reality-transition",
    "description": "Continue from a virtual expedition to a real adventure",
    "status": "existing",
    "requiresAuth": false
  },
  "shareStory": {
    "id": "shareStory",
    "label": "Share Your Story",
    "href": "/story-studio",
    "description": "Create photos, posts and travel stories",
    "status": "existing",
    "requiresAuth": false
  },
  "home": {
    "id": "home",
    "label": "Home",
    "href": "/",
    "description": "Return home",
    "status": "existing",
    "requiresAuth": false
  },
  "myAdventures": {
    "id": "myAdventures",
    "label": "My Adventures",
    "href": "/my-adventures",
    "description": "Manage personal adventures",
    "status": "existing",
    "requiresAuth": true
  },
  "gearLab": {
    "id": "gearLab",
    "label": "Gear Lab",
    "href": "/gear-room",
    "description": "Enter Gear Room",
    "status": "existing",
    "requiresAuth": false
  },
  "myStories": {
    "id": "myStories",
    "label": "My Stories",
    "href": "/my-stories",
    "description": "Manage personal stories",
    "status": "existing",
    "requiresAuth": true
  },
  "expertCenter": {
    "id": "expertCenter",
    "label": "Expert Center",
    "href": "/expert-center",
    "description": "Explore future expert services",
    "status": "existing",
    "requiresAuth": false
  },
  "me": {
    "id": "me",
    "label": "Me",
    "href": "/me",
    "description": "Manage account and explorers",
    "status": "existing",
    "requiresAuth": true
  },
  "fieldLibrary": {"id":"fieldLibrary","label":"Field Library","href":"/field-library","description":"Explore outdoor knowledge","status":"existing","requiresAuth":false},
  "storyStudio": {"id":"storyStudio","label":"Story Studio","href":"/story-studio","description":"Create expedition stories","status":"existing","requiresAuth":false},
  "community": {"id":"community","label":"Community","href":"/community","description":"Connect with explorers","status":"existing","requiresAuth":false},
  "creatorStudio": {"id":"creatorStudio","label":"Creator Studio","href":"/creator-studio","description":"Explore creation tools","status":"existing","requiresAuth":false}
} as const;

export const globalMenu = [navigation.home, navigation.createExplorer, navigation.buildAdventure, navigation.exploreTogether, navigation.gearLab, navigation.fieldLibrary, navigation.expertCenter, navigation.storyStudio, navigation.community, navigation.creatorStudio, navigation.me] as const;
