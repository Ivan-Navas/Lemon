import Svg, { Path, SvgProps } from "react-native-svg"
const InputSend = (props: SvgProps) => (
  <Svg
    width={512}
    height={512}
    fill="#F0F6FC"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path d="m21.47 11.12-17-9c-.31-.16-.68-.15-.98.03s-.48.51-.48.86v18c0 .35.18.68.48.86.16.1.34.14.52.14.16 0 .32-.04.47-.12l17-9c.33-.17.53-.51.53-.88s-.2-.71-.53-.88ZM5 4.66 16.97 11H5zM5 13h11.97L5 19.34z" />
  </Svg>
)
export default InputSend

