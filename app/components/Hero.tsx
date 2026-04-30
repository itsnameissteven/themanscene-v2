import cn from "classnames"

const COLORS = {
  red: "bg-red-500",
  blue: "bg-blue-500",
  yellow: "bg-yellow-500",
  black: "bg-black"
} as const;

export const Hero = () => {
  return (

    <div className="grid grid-cols-8 w-full  aspect-[8/9]">
      <Pedal direction="down" color="red" />
      <Pedal direction="up" color="red" />
      <Pedal direction="down" color="red" />
      <Pedal direction="up" color="red" />
      <Pedal direction="up" color="blue" size={2} />
      <Pedal direction="up" color="red" size={2} />
      <HalfCircle direction="up" color="black" size={2} />
      <HalfCircle direction="up" color="black" size={2} />
      <HalfCircle direction="down" color="blue" size={2} />
      <HalfCircle direction="down" color="blue" size={2} />
      <Pedal direction="up" color="red" size={2} />
      <Pedal direction="up" color="blue" size={2} />
      <HalfCircle direction="up" color="blue" size={2} />
      <HalfCircle direction="up" color="blue" size={2} />
      <Pedal direction="down" color="yellow" size={2} />
      <Pedal direction="up" color="yellow" size={2} />
      <Circle color="red" size={2} />
      <Circle color="red" size={2} />
      <Pedal direction="up" color="yellow" size={2} />
      <Pedal direction="down" color="yellow" size={2} />
      <Circle color="red" size={2} />
      <Circle color="red" size={2} />
      <Circle color="blue" />
      <Circle color="blue" />
      <Circle color="blue" />
      <Circle color="blue" />
      <HalfCircle direction="down" color="black" size={2} />
      <HalfCircle direction="down" color="black" size={2} />
    </div>
  )
}

interface ShapeProps {
  color: keyof typeof COLORS
  size?: number
  direction: 'down' | 'up'
}

const Pedal = ({ color, size = 1, direction }: ShapeProps) => {
  const dir = direction === "up" ? "rounded-br-[50%] rounded-tl-[50%]" : "rounded-tr-[50%] rounded-bl-[50%]";
  const span = `row-span-${size} col-span-${size}`;
  return < div className={cn(COLORS[color], dir, span)} />
}

const HalfCircle = ({ color, size = 1, direction }: ShapeProps) => {
  const dir = direction === "up" ? "rounded-tr-[150px] rounded-tl-[150px]" : "rounded-br-[150px] rounded-bl-[150px]";
  const span = `col-span-${size}`;
  return <div className={cn(COLORS[color], dir, span)} />
}

const Circle = ({ color, size = 1 }: Omit<ShapeProps, "direction">) => {
  const span = `row-span-${size} col-span-${size}`;
  return <div className={cn(COLORS[color], span, "rounded-[100%]")} />
}