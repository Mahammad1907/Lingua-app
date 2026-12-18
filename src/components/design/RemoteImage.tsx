import React, { useState } from 'react';
import { StyleProp, ImageStyle } from 'react-native';
import { Image, ImageContentFit } from 'expo-image';
import { discardRemoteImage, remoteImagesVersion, useRemoteImage, useRemoteImagesVersion } from '../../utils/remoteImages';

/** A picture of the shared remote library (src/data/remoteImageFiles.ts). Not downloaded yet, offline, or damaged →
 *  `fallback` (default nothing); never an error for the learner and never part of an answer's verdict. Decorative:
 *  the task's text carries the meaning (screen readers skip it). */
export function RemoteImage({ id, style, contentFit = 'contain', fallback = null, onLoad }: {
  id: string; style?: StyleProp<ImageStyle>; contentFit?: ImageContentFit; fallback?: React.ReactNode;
  /** The picture is decoded and drawn (a screen showing several pictures together waits for all of them). */
  onLoad?: () => void;
}) {
  const uri = useRemoteImage(id);
  const [broken, setBroken] = useState<string | undefined>();
  // Broken = this file at this library version; after a fresh download (version changes) it is tried again.
  const at = `${uri}#${useRemoteImagesVersion()}`;
  if (!uri || broken === at) return <>{fallback}</>;
  return <Image source={{ uri }} style={style} contentFit={contentFit} accessible={false} onLoad={onLoad}
    onError={() => { discardRemoteImage(id); setBroken(`${uri}#${remoteImagesVersion()}`); }} />;
}
