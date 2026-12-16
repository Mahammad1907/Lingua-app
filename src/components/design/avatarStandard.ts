/** BilTalk avatar standard (owner, 16 Dec 2026: no face is cropped by eye, one rule for every character).
 *  The head box of each picture is measured from its pixels by scripts/measure-faces.py (src/data/faceBoxes.json):
 *  top of the hair, the chin, the face's centre line. Every round avatar then shows the head the same way:
 *  hair top to chin fills HEAD of the circle's diameter, with TOP of the diameter free above the hair, centred on the face.
 *  check-avatars.cjs keeps the measurements in step with the pictures. */
import boxes from '../../data/faceBoxes.json';

export const AVATAR_STANDARD = { HEAD: 0.7, TOP: 0.1 } as const;

export type FaceBox = { file: string; w: number; h: number; top: number; chin: number; axis: number; sha1: string };
export const FACE_BOXES: Record<string, FaceBox> = boxes;

/** Where to draw the picture inside a round avatar of `size` px: its offset and scaled size. */
export function faceCrop(box: FaceBox, size: number) {
  const side = (box.chin - box.top) / AVATAR_STANDARD.HEAD;
  const k = size / side;
  return { left: -(box.axis - side / 2) * k, top: -(box.top - AVATAR_STANDARD.TOP * side) * k, width: box.w * k, height: box.h * k };
}
