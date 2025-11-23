import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
import { memo } from "react"
const ShareIcon = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={50}
    height={50}
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path
      stroke="#FFF"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M20 13v4.5c0 3.058-4 3-8 3s-8 .058-8-3V13m8-10v12m0-12 4 4m-4-4L8 7"
    />
  </Svg>
)
const Memo = memo(ShareIcon)
export default Memo
