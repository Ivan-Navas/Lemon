import Svg, { Path, SvgProps } from "react-native-svg"
const Plus = (props: SvgProps) => (
  <Svg
    width={512}
    height={512}
    fill="#F0F6FC"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path d="M3 13h8v8h2v-8h8v-2h-8V3h-2v8H3z" />
  </Svg>
)
export default Plus

