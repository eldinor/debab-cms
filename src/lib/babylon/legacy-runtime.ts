const BABYLON_CDN = "https://cdn.babylonjs.com/babylon.js";

declare global {
  interface Window {
    BABYLON?: unknown;
    engine?: {
      resize: () => void;
      stopRenderLoop: () => void;
      dispose: () => void;
      runRenderLoop: (cb: () => void) => void;
    };
    canvas?: HTMLCanvasElement;
  }
}

export type SceneModule = {
  createScene?: () => {
    dispose?: () => void;
    render?: () => void;
  };
};

export type LegacySceneFactory = () => {
  dispose?: () => void;
  render?: () => void;
};

async function ensureBabylonLoaded() {
  if (window.BABYLON) {
    return window.BABYLON;
  }

  await new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${BABYLON_CDN}"]`);
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Failed to load Babylon.js.")), { once: true });
      if (window.BABYLON) {
        resolve();
      }
      return;
    }

    const script = document.createElement("script");
    script.src = BABYLON_CDN;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Babylon.js from the CDN."));
    document.head.appendChild(script);
  });

  if (!window.BABYLON) {
    throw new Error("Babylon.js loaded without exposing the BABYLON global.");
  }

  return window.BABYLON;
}

export async function mountBabylonLegacyCanvas(options: {
  canvas: HTMLCanvasElement;
  errorTarget: HTMLElement;
  loadSceneFactory: (globals: {
    BABYLON: unknown;
    engine: NonNullable<Window["engine"]>;
    canvas: HTMLCanvasElement;
  }) => Promise<LegacySceneFactory>;
}) {
  const { canvas, errorTarget, loadSceneFactory } = options;
  let scene: { dispose?: () => void; render?: () => void } | undefined;
  let disposed = false;

  try {
    const BABYLON = await ensureBabylonLoaded();
    if (disposed) {
      return () => undefined;
    }

    const babylonNamespace = BABYLON as {
      Engine: new (canvasElement: HTMLCanvasElement, antialias: boolean) => Window["engine"];
    };

    window.BABYLON = BABYLON;
    window.canvas = canvas;
    const engine = new babylonNamespace.Engine(canvas, true) as NonNullable<Window["engine"]>;
    window.engine = engine;

    const createScene = await loadSceneFactory({ BABYLON, engine, canvas });
    scene = createScene();
    if (!scene) {
      throw new Error("createScene() did not return a scene.");
    }

    const onResize = () => window.engine?.resize();
    window.addEventListener("resize", onResize);
    engine.runRenderLoop(() => scene?.render?.());
    errorTarget.textContent = "";

    return () => {
      disposed = true;
      window.removeEventListener("resize", onResize);
      engine.stopRenderLoop();
      scene?.dispose?.();
      engine.dispose();
      if (window.canvas === canvas) {
        delete window.canvas;
      }
      delete window.engine;
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown Babylon runtime error.";
    errorTarget.textContent = `Demo failed to load: ${message}`;
    return () => {
      disposed = true;
      scene?.dispose?.();
      window.engine?.dispose();
      if (window.canvas === canvas) {
        delete window.canvas;
      }
      delete window.engine;
    };
  }
}
