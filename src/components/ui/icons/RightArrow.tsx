import Svg, { Path, SvgProps } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    width={512}
    height={512}
    fill="#1f1f1f"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path d="M6 13h8.09l-3.3 3.29 1.42 1.42 5.7-5.71-5.7-5.71-1.42 1.42 3.3 3.29H6z" />
  </Svg>
)
export default SvgComponent

