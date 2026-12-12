import Svg, { Rect, SvgProps } from "react-native-svg"
const Pause = (props: SvgProps) => (
  <Svg
    width={512}
    height={512}
    fill="#F0F6FC"
    viewBox="0 0 24 24"
    {...props}
  >
    <Rect width={5} height={12} x={6} y={6} rx={1} ry={1} />
    <Rect width={5} height={12} x={13} y={6} rx={1} ry={1} />
  </Svg>
)
export default Pause

