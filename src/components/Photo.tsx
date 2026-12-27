import { Image } from 'react-native';
import { IS_WEB } from '../pageScroll';

type Props = { uri: string; eager?: boolean };

export default function Photo({ uri, eager }: Props) {
  if (IS_WEB) {
    return (
      <img
        src={uri}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />
    );
  }

  return (
    <Image source={{ uri }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
  );
}
