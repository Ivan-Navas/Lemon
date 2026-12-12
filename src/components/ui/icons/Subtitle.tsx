import Svg, { Path, SvgProps } from "react-native-svg"
const Subtitle = (props: SvgProps) => (
  <Svg
    width={512}
    height={512}
    fill="#F0F6FC"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2M4 18V6h16v12z" />
    <Path d="M6 10h3v2H6zm5 0h7v2h-7zm4 4h3v2h-3zm-9 0h7v2H6z" />
  </Svg>
)
export default Subtitle

