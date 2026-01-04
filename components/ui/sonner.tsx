"use client"

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner 
      theme="dark"
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      toastOptions={{
        classNames: {
          toast: "bg-[var(--dark-1)] text-white border-[var(--dark-1)]",
          description: "text-white/80",
          actionButton: "bg-[var(--blue-1)] text-white",
          cancelButton: "bg-[var(--dark-3)] text-white",
          error: "bg-red-900 text-white border-red-900",
          success: "bg-green-900 text-white border-green-900",
          warning: "bg-yellow-900 text-white border-yellow-900",
          info: "bg-blue-900 text-white border-blue-900",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }