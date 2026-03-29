# AI Agent Specs: Babylon.js Blog with Legacy Playground Compatibility + Decap CMS (No iFrames)

## Objective

Build a Babylon.js blog platform where each article:

- keeps Babylon.js Playground code as close as possible to the original
- does not use iFrames
- supports legacy Playground-style code for backward compatibility
- allows adding normal blog content such as title, intro, explanation, and code blocks
- includes a CMS-like editing experience for posts and pages
- uses **Decap CMS** as the content editor
- can gradually support newer Babylon.js module-based examples later

---

## Recommended Stack

### Primary stack

- **Astro**
- **MDX**
- **Decap CMS**
- **TypeScript**
- **Babylon.js legacy UMD/CDN support**
- Optional: **Tailwind CSS**
- Deployment: Git-based publishing enabled

### Why this stack

- Astro is ideal for content-heavy sites such as blogs
- MDX allows mixing article content with embedded components
- Decap CMS provides a Git-backed admin editor for posts and pages
- Legacy Babylon Playground code can run with minimal rewriting by exposing:
  - `BABYLON`
  - `engine`
  - `canvas`
- Newer examples can later be added using modern ES modules without breaking older posts

---

## Core Requirement

The system must support this legacy Babylon Playground pattern with minimal or no logic changes:

```js
export const createScene = function () {
  var scene = new BABYLON.Scene(engine);
  var camera = new BABYLON.FreeCamera("camera1", new BABYLON.Vector3(0, 5, -10), scene);
  camera.setTarget(BABYLON.Vector3.Zero());
  camera.attachControl(canvas, true);
  var light = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(0, 1, 0), scene);
  light.intensity = 0.7;
  var sphere = BABYLON.MeshBuilder.CreateSphere("sphere", { diameter: 2, segments: 32 }, scene);
  sphere.position.y = 1;
  var ground = BABYLON.MeshBuilder.CreateGround("ground", { width: 6, height: 6 }, scene);
  return scene;
};
```

The blog platform must run code like this directly inside a page canvas, without using an iframe.

---

## Architecture

### Rendering modes

Implement two rendering modes:

1. **Legacy mode**
   - For Babylon Playground-style snippets using global `BABYLON`
   - Uses Babylon UMD/CDN script loading
   - Supplies `canvas` and `engine` globals
   - Runs pasted code with minimal transformation

2. **Modern mode**
   - For new Babylon examples written with npm packages and ES modules
   - Uses `@babylonjs/core`
   - Optional for future expansion
   - Not required for initial MVP

The initial implementation should prioritize **legacy mode**.

---

## CMS Requirement: Decap CMS

### CMS objective

Editors must be able to create and edit:

- blog posts
- standalone pages
- metadata fields
- tags
- descriptions
- publish state
- scene file references

### CMS choice

Use **Decap CMS** as the editor layer for Astro content.

### CMS expectations

- Admin panel available at `/admin`
- Git-backed content editing
- Markdown/MDX file editing through UI
- Media upload support
- Editorial workflow optional
- Content changes saved back to the Git repository
- Astro rebuild triggered after content changes

### Important implementation note

Decap CMS should manage content files and page files, but Babylon scene files may be handled in one of two ways:

1. **Reference-based approach**
   - Editors select or enter a scene file path in frontmatter
   - Developers maintain scene JS files separately

2. **Embedded code approach**
   - Editors paste Babylon legacy code into a CMS field
   - Build/runtime step writes or evaluates the code into a scene module format

For the initial implementation, prefer the **reference-based approach** because it is simpler and safer.

---

## Functional Requirements

### Blog content

Each post must support:

- title
- slug
- publish date
- summary/description
- author name
- tags
- article body content in Markdown/MDX
- a live Babylon.js example rendered inline on the page
- optional source code block display below the demo
- draft/published state

### Pages

Each page must support:

- title
- slug
- description
- body content
- optional custom layout
- draft/published state

### Demo embedding

Each post must be able to render a Babylon example:

- directly in a `<canvas>`
- without iframe usage
- without requiring a full rewrite of old Playground code

### Legacy code compatibility

The system must support code that assumes:

- `BABYLON` is globally available
- `engine` is available in scope
- `canvas` is available in scope
- a `createScene()` function returns a Babylon scene

### Minimal editor workflow

The editor workflow for a new post should be:

1. Open `/admin`
2. Create a new blog post entry
3. Fill in metadata fields
4. Write article body
5. Set renderer type
6. Set scene file reference
7. Save and publish

---

## Non-Functional Requirements

- Fast static page generation
- Good SEO
- Minimal client-side JavaScript outside demo areas
- Clean separation between blog content and demo runtime
- Easy deployment
- Backward compatibility first
- Simple enough for repeated CMS-based publishing workflow
- Content must remain human-readable in Git
- Editors should not need to touch application code for normal post/page editing

---

## Suggested Project Structure

```txt
project/
  public/
    admin/
      config.yml
      index.html
  src/
    content/
      blog/
        rotating-box.mdx
        basic-scene.mdx
      pages/
        about.mdx
        home.mdx
    components/
      BabylonLegacyCanvas.astro
      BabylonModernCanvas.astro
    layouts/
      BlogPostLayout.astro
      PageLayout.astro
    lib/
      babylon/
        legacy-runtime.ts
        modern-runtime.ts
      scenes/
        legacy/
          basicScene.js
        modern/
          modernScene.ts
  astro.config.mjs
  package.json
```

---

## Content Model Spec

### Blog post frontmatter

Each blog post frontmatter should support:

```yaml
title: string
slug: string
date: string
description: string
tags: string[]
renderer: "legacy" | "modern"
scene: string
draft: boolean
author: string
```

Minimum required fields:

- `title`
- `slug`
- `date`
- `description`
- `renderer`
- `scene`

### Page frontmatter

Each page frontmatter should support:

```yaml
title: string
slug: string
description: string
draft: boolean
layout: string
```

Minimum required fields:

- `title`
- `slug`

---

## MDX Post Spec

Each post should look conceptually like this:

````mdx
---
title: "Babylon.js Basic Scene"
slug: "babylon-basic-scene"
date: "2026-03-25"
description: "A basic Babylon.js scene using legacy Playground-compatible code."
tags: ["babylonjs", "3d", "playground", "legacy"]
renderer: "legacy"
scene: "../../lib/scenes/legacy/basicScene.js"
draft: false
author: "Admin"
---

This post demonstrates a basic Babylon.js scene using legacy Playground-compatible code.

<BabylonLegacyCanvas sceneModule={frontmatter.scene} />

## Explanation

This example creates:

- a free camera
- a hemispheric light
- a sphere
- a ground plane

## Source Code

```js
// pasted example here
```
````

````

---

## Page Spec

A standalone page should look conceptually like this:

```mdx
---
title: "About"
slug: "about"
description: "About this Babylon.js blog"
draft: false
layout: "PageLayout"
---

This site publishes Babylon.js tutorials and examples with live demos.
````

---

## Decap CMS Config Spec

Create `public/admin/config.yml` with collections for:

- blog posts
- pages

### Required collections

#### Blog collection

Fields:

- title
- slug
- date
- description
- author
- tags
- renderer
- scene
- draft
- body

#### Pages collection

Fields:

- title
- slug
- description
- draft
- layout
- body

### Example Decap CMS config

```yaml
backend:
  name: git-gateway

media_folder: "public/uploads"
public_folder: "/uploads"

collections:
  - name: "blog"
    label: "Blog Posts"
    folder: "src/content/blog"
    create: true
    slug: "{{slug}}"
    extension: "mdx"
    format: "frontmatter"
    fields:
      - { label: "Title", name: "title", widget: "string" }
      - { label: "Slug", name: "slug", widget: "string" }
      - { label: "Date", name: "date", widget: "datetime" }
      - { label: "Description", name: "description", widget: "text" }
      - { label: "Author", name: "author", widget: "string", default: "Admin" }
      - { label: "Tags", name: "tags", widget: "list" }
      - { label: "Renderer", name: "renderer", widget: "select", options: ["legacy", "modern"], default: "legacy" }
      - { label: "Scene", name: "scene", widget: "string" }
      - { label: "Draft", name: "draft", widget: "boolean", default: false }
      - { label: "Body", name: "body", widget: "markdown" }

  - name: "pages"
    label: "Pages"
    folder: "src/content/pages"
    create: true
    slug: "{{slug}}"
    extension: "mdx"
    format: "frontmatter"
    fields:
      - { label: "Title", name: "title", widget: "string" }
      - { label: "Slug", name: "slug", widget: "string" }
      - { label: "Description", name: "description", widget: "text", required: false }
      - { label: "Layout", name: "layout", widget: "string", default: "PageLayout" }
      - { label: "Draft", name: "draft", widget: "boolean", default: false }
      - { label: "Body", name: "body", widget: "markdown" }
```

### Notes for AI agent

- Prefer `mdx` extension for both posts and pages
- Use `widget: "markdown"` for body unless a richer custom MDX editing plugin is introduced
- Keep scene selection as a plain string path initially
- Do not attempt to make Decap directly edit executable scene modules in the MVP unless explicitly requested

---

## Component Spec: BabylonLegacyCanvas

### Purpose

Render a Babylon.js scene in-page using a canvas and legacy Playground-compatible code.

### Responsibilities

- render a `<canvas>`
- load Babylon UMD/CDN script if needed
- create engine from canvas
- expose the following globals before scene creation:
  - `window.BABYLON`
  - `window.engine`
  - `window.canvas`
- import or evaluate the provided scene module
- call `createScene()`
- start render loop
- handle resize cleanup
- dispose engine and scene on teardown

### Required behavior

- must support a scene module exporting `createScene`
- must not require iframe
- must fail gracefully if scene creation throws an error
- should display a readable error message in the article if the demo fails

---

## Legacy Runtime Contract

Before invoking the user scene code, the runtime must ensure:

```js
window.canvas = canvasElement;
window.engine = new BABYLON.Engine(canvasElement, true);
window.BABYLON = window.BABYLON || loadedBabylonNamespace;
```

Then execute:

```js
const scene = createScene();
engine.runRenderLoop(() => {
  scene?.render();
});
```

Also handle:

```js
window.addEventListener("resize", () => engine.resize());
```

Cleanup on destroy:

- stop render loop
- dispose scene
- dispose engine
- remove listeners

---

## Scene File Contract

Legacy scene files should follow this format:

```js
export const createScene = function () {
  var scene = new BABYLON.Scene(engine);

  var camera = new BABYLON.FreeCamera("camera1", new BABYLON.Vector3(0, 5, -10), scene);
  camera.setTarget(BABYLON.Vector3.Zero());
  camera.attachControl(canvas, true);

  var light = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(0, 1, 0), scene);
  light.intensity = 0.7;

  var sphere = BABYLON.MeshBuilder.CreateSphere("sphere", { diameter: 2, segments: 32 }, scene);
  sphere.position.y = 1;

  var ground = BABYLON.MeshBuilder.CreateGround("ground", { width: 6, height: 6 }, scene);

  return scene;
};
```

The AI agent should preserve source code style as much as possible and avoid rewriting legacy examples unless required for runtime safety.

---

## AI Agent Tasks

The AI agent should be able to:

### Task 1: Create a new blog post

Input:

- post title
- description
- tags
- article body
- Babylon Playground code or scene file reference

Output:

- MDX blog post
- scene JS file for legacy runtime, if needed
- linked demo component usage

### Task 2: Create or edit a page

Input:

- page title
- description
- body content

Output:

- MDX page entry compatible with Decap CMS

### Task 3: Convert Playground example into blog assets

Input:

- raw Playground code

Output:

- one legacy scene file exporting `createScene`
- one MDX article referencing that scene

### Task 4: Preserve backward compatibility

Rules:

- do not convert `BABYLON.*` usage to ES module imports unless explicitly requested
- do not replace global `engine`/`canvas` assumptions unless runtime adapter handles them
- prefer adapter/wrapper changes over content rewrites

### Task 5: Maintain Decap CMS compatibility

Rules:

- keep content in MDX files with frontmatter
- keep field names aligned with `config.yml`
- do not introduce content schema drift without updating Decap config
- keep page and post paths consistent with collection folders

### Task 6: Support future migration

When requested:

- create a modern version alongside the legacy version
- do not break existing legacy posts

---

## Acceptance Criteria

A solution is acceptable if:

1. A Babylon.js blog post can be authored and edited from Decap CMS
2. A standalone page can be authored and edited from Decap CMS
3. Legacy Playground code can be pasted with minimal changes
4. The Babylon example renders inline on the page
5. No iframe is used
6. Normal blog content renders correctly around the demo
7. The runtime cleans up scene and engine correctly
8. The Decap CMS schema matches the Astro content structure
9. The system is easy to extend for future modern Babylon examples

---

## Recommended Initial MVP

### MVP scope

- Astro blog
- MDX posts and pages
- Decap CMS at `/admin`
- one blog collection
- one pages collection
- one `BabylonLegacyCanvas` component
- one legacy runtime adapter
- one sample post using the provided `createScene` code
- optional code block rendering below the live demo

### Do not prioritize yet

- comments
- search
- custom CMS widgets for scene code
- server-side rendering complexity
- automatic Playground import tooling
- modern Babylon module migration
- advanced visual page builder behavior

---

## Example Authoring Flow

### Editor flow

1. Open `/admin`
2. Create a blog post or page
3. Fill in content fields
4. Save draft or publish
5. Git commit is created
6. Astro site rebuilds and deploys

### Developer flow for a new Babylon demo

1. Create `src/lib/scenes/legacy/basicScene.js`
2. Paste Playground code into that file
3. In Decap CMS, create `src/content/blog/basic-scene.mdx`
4. Set `scene` to the scene file path
5. Publish

---

## Final Recommendation

Use:

**Astro + MDX + Decap CMS + Babylon legacy wrapper**

This is the best fit for:

- backward compatibility
- copy-paste Playground workflow
- no iframe requirement
- content-focused blog architecture
- Git-backed post and page editing
