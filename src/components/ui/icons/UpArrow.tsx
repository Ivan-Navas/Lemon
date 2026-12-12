import Svg, { Path, SvgProps } from "react-native-svg"
const UpArrow = (props: SvgProps) => (
  <Svg
    width={512}
    height={512}
    fill="#F0F6FC"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path d="M12.82 5.43c-.38-.54-1.26-.54-1.64 0l-7 10c-.21.31-.24.7-.07 1.04.17.33.51.54.89.54h14c.37 0 .71-.21.89-.54a1 1 0 0 0-.07-1.04z" />
  </Svg>
)
export default UpArrow

