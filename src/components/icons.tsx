import Svg, { Path, Rect } from 'react-native-svg';

const RED = '#E31E24';
const GREY = '#999';

export function HomeIcon({ focused }: { focused: boolean }) {
  const color = focused ? RED : GREY;
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 12L12 3L21 12"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M5 10V20C5 20.5523 5.44772 21 6 21H9V16H15V21H18C18.5523 21 19 20.5523 19 20V10"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function DeviceIcon({ focused }: { focused: boolean }) {
  const color = focused ? RED : GREY;
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Rect
        x={5}
        y={1}
        width={14}
        height={22}
        rx={2}
        fill="none"
        stroke={color}
        strokeWidth={2}
      />
      <Rect
        x={9}
        y={18}
        width={6}
        height={2}
        rx={1}
        fill={color}
      />
    </Svg>
  );
}
