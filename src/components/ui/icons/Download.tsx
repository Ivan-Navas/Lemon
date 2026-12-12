import Svg, { Path, SvgProps } from "react-native-svg"
const Download = (props: SvgProps) => (
  <Svg
    width={512}
    height={512}
    fill="#F0F6FC"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path d="m12 16.41 6.71-6.7-1.42-1.42-4.29 4.3V4h-2v8.59l-4.29-4.3-1.42 1.42zM4 18h16v2H4z" />
  </Svg>
)
export default Download

