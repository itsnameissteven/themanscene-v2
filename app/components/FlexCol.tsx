import cn from "classnames"

export const FlexCol = ({ children, className }: WrapperWithChildren) => {
  return <div className={cn("flex flex-col items-center justify-center", className)}>{children}</div>
}