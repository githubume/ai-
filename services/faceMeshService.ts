// Access the global FaceMesh loaded via script tag
declare global {
  interface Window {
    FaceMesh: any;
  }
}

// Singleton instance to prevent multiple loads
let faceMeshInstance: any = null;

export const initializeFaceMesh = (onResults: (results: any) => void) => {
  if (faceMeshInstance) {
    faceMeshInstance.onResults(onResults);
    return faceMeshInstance;
  }

  if (!window.FaceMesh) {
    console.error("FaceMesh script not loaded. Check index.html");
    return null;
  }

  const faceMesh = new window.FaceMesh({
    locateFile: (file: string) => {
      return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`;
    },
  });

  faceMesh.setOptions({
    maxNumFaces: 1,
    refineLandmarks: true,
    minDetectionConfidence: 0.5,
    minTrackingConfidence: 0.5,
  });

  faceMesh.onResults(onResults);
  faceMeshInstance = faceMesh;
  return faceMesh;
};