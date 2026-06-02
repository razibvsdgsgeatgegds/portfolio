import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
}

export function MRLogo({ className }: LogoProps) {
  return (
    <div className={cn("flex items-center font-bold text-primary", className)}>
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 bg-primary/10 rounded-full transform rotate-45"></div>
        <span className="relative z-10 text-2xl mr-1">M</span>
      </div>
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 bg-primary/10 rounded-full transform -rotate-45"></div>
        <span className="relative z-10 text-2xl">R</span>
      </div>
    </div>
  )
}
