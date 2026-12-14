// App-wide Text and TextInput with a font-size limit (3 Dec 2026, user): a phone set to a very large system font
// would otherwise push lesson cards, buttons and sheets off small screens (360×640). React 19 ignores
// `Text.defaultProps`, so the limit lives here and every screen imports Text/TextInput from this file instead of
// 'react-native'. A screen may still pass its own maxFontSizeMultiplier or allowFontScaling={false}.
import { forwardRef } from 'react';
import { Text as RNText, TextInput as RNTextInput, type TextInputProps, type TextProps } from 'react-native';

export const MAX_FONT_SCALE = 1.3;

export const Text = forwardRef<RNText, TextProps>(function Text(props, ref) {
  return <RNText ref={ref} maxFontSizeMultiplier={MAX_FONT_SCALE} {...props} />;
});
export type Text = RNText;

export const TextInput = forwardRef<RNTextInput, TextInputProps>(function TextInput(props, ref) {
  return <RNTextInput ref={ref} maxFontSizeMultiplier={MAX_FONT_SCALE} {...props} />;
});
export type TextInput = RNTextInput;
