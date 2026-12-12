import Svg, { Path, SvgProps } from "react-native-svg"
const ChevronRight = (props: SvgProps) => (
  <Svg
    width={512}
    height={512}
    fill="#838383"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path d="M10.21 6.29 8.8 7.7l4.29 4.29-4.29 4.29 1.41 1.41 5-5a.996.996 0 0 0 0-1.41l-5-5Z" />
  </Svg>
)
export default ChevronRight

