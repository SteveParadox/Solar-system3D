import { useEffect, useState } from "react";
import * as THREE from "three";

export default function usePlanetTexture(texturePath) {
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    if (!texturePath) {
      setTexture(null);
      return undefined;
    }

    let cancelled = false;
    const loader = new THREE.TextureLoader();

    loader.load(
      texturePath,
      (loadedTexture) => {
        if (cancelled) return;

        loadedTexture.colorSpace = THREE.SRGBColorSpace;
        loadedTexture.anisotropy = 8;
        setTexture(loadedTexture);
      },
      undefined,
      () => {
        if (cancelled) return;
        setTexture(null);
      }
    );

    return () => {
      cancelled = true;
    };
  }, [texturePath]);

  return texture;
}