import Svg, { Path, SvgProps } from "react-native-svg"
const FullScreen = (props: SvgProps) => (
  <Svg
    width={512}
    height={512}
    fill="#F0F6FC"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path d="M10 3H3v7h2V5h5zm0 16H5v-5H3v7h7zm11-5h-2v5h-5v2h7zm0-11h-7v2h5v5h2z" />
  </Svg>
)
export default FullScreen

