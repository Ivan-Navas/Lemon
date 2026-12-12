import Svg, { Path, SvgProps } from "react-native-svg"
const ReturnIcon = (props: SvgProps) => (
  <Svg
    width={512}
    height={512}
    fill="#F0F6FC"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path d="m6 12 6 5v-4h6v-2h-6V7z" />
  </Svg>
)
export default ReturnIcon

