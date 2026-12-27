import { useRef, useState } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';
import Photo from './Photo';

const SWIPE_DISTANCE = 36;

type Props = { images: string[]; index: number; onSwipe: (step: number) => void };

export default function CardPhotos({ images, index, onSwipe }: Props) {
  const [seen, setSeen] = useState<number[]>([index]);
  const start = useRef<{ x: number; y: number } | null>(null);

  if (!seen.includes(index)) setSeen([...seen, index]);

  const onTouchStart = (e: GestureResponderEvent) => {
    const touch = e.nativeEvent.changedTouches[0];
    start.current = touch ? { x: touch.pageX, y: touch.pageY } : null;
  };

  const onTouchEnd = (e: GestureResponderEvent) => {
    const touch = e.nativeEvent.changedTouches[0];
    const from = start.current;
    start.current = null;
    if (!from || !touch || images.length < 2) return;
    const dx = touch.pageX - from.x;
    const dy = touch.pageY - from.y;
    if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy) * 1.5) {
      onSwipe(dx < 0 ? 1 : -1);
    }
  };

  return (
    <View
      style={[StyleSheet.absoluteFill, styles.surface]}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={() => {
        start.current = null;
      }}
    >
      {images.map((uri, i) =>
        seen.includes(i) ? (
          <View
            key={uri + i}
            style={[StyleSheet.absoluteFill, { zIndex: i === index ? 1 : 0 }]}
          >
            <Photo uri={uri} />
          </View>
        ) : null
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  surface: { touchAction: 'pan-y' } as object,
});
