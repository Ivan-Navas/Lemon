import Svg, { Path, SvgProps } from "react-native-svg"
const HistoryIcon = (props: SvgProps) => (
  <Svg
    width={512}
    height={512}
    fill="#838383"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8" />
    <Path d="M13 7h-2v6h6v-2h-4z" />
  </Svg>
)
export default HistoryIcon

