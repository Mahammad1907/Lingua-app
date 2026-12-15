import { Image as NativeImage } from 'react-native';
import { Image } from 'expo-image';
import type { ReusableSceneId } from './packetScene';
// 15 Dec 2026 (owner): no 3D art in the app. The 3D classroom and scene pictures were deleted; the board is drawn
// in code (LessonSurface ClassroomScene). New 2D scene pictures are mapped here by their stable id when they exist.
export const lessonSceneSources: Partial<Record<ReusableSceneId, number>> = {};
const warmed = new Set<string>();
export async function warmLessonArtwork(sources: readonly number[] = Object.values(lessonSceneSources)) {
  await Promise.all([...new Set(sources)].map(async source => {
    let uri: string | undefined;
    try {
      const resolved = NativeImage.resolveAssetSource?.(source) || source;
      uri = typeof resolved === 'object' && resolved ? resolved.uri : undefined;
      if (!uri || warmed.has(uri)) return;
      warmed.add(uri);
      if (!await Image.prefetch(uri, 'memory-disk')) warmed.delete(uri);
    } catch { if (uri) warmed.delete(uri); }
  }));
}
