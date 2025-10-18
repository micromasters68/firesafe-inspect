"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Stepper Context
// ---------------

type StepperContextValue = {
  activeStep: number
  orientation: "horizontal" | "vertical"
  isLastStep: boolean
  isFirstStep: boolean
}

const StepperContext = React.createContext<StepperContextValue | null>(null)

function useStepper() {
  const context = React.useContext(StepperContext)
  if (!context) {
    throw new Error("useStepper must be used within a <Stepper />")
  }
  return context
}

// Stepper Item Context
// --------------------

type StepperItemContextValue = {
  isActive: boolean
  isCompleted: boolean
  isError: boolean
}

const StepperItemContext = React.createContext<StepperItemContextValue | null>(
  null
)

function useStepperItem() {
  const context = React.useContext(StepperItemContext)
  if (!context) {
    throw new Error("useStepperItem must be used within a <StepperItem />")
  }
  return context
}

// Stepper
// -------

const stepperVariants = cva("flex", {
  variants: {
    orientation: {
      horizontal: "flex-row gap-2",
      vertical: "flex-col gap-2",
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
})

const Stepper = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> &
    VariantProps<typeof stepperVariants> & {
      initialStep?: number
    }
>(
  (
    {
      className,
      children,
      orientation = "vertical",
      initialStep = 0,
      ...props
    },
    ref
  ) => {
    const [activeStep, setActiveStep] = React.useState(initialStep)
    const steps = React.Children.toArray(children)

    const isLastStep = activeStep === steps.length - 1
    const isFirstStep = activeStep === 0

    return (
      <StepperContext.Provider
        value={{
          activeStep,
          orientation,
          isLastStep,
          isFirstStep,
        }}
      >
        <div
          ref={ref}
          className={cn(stepperVariants({ orientation }), className)}
          {...props}
        >
          {React.Children.map(children, (child, index) => {
            if (!React.isValidElement(child)) return null

            const isActive = index === activeStep
            const isCompleted = index < activeStep

            return (
              <StepperItemContext.Provider
                value={{ isActive, isCompleted, isError: false }}
              >
                {React.cloneElement(
                  child as React.ReactElement<StepperItemProps>,
                  { onClick: () => setActiveStep(index) }
                )}
              </StepperItemContext.Provider>
            )
          })}
        </div>
      </StepperContext.Provider>
    )
  }
)
Stepper.displayName = "Stepper"

// Stepper Item
// ------------

interface StepperItemProps extends React.HTMLAttributes<HTMLDivElement> {}

const StepperItem = React.forwardRef<HTMLDivElement, StepperItemProps>(
  ({ className, children, ...props }, ref) => {
    const { orientation } = useStepper()
    return (
      <div
        ref={ref}
        className={cn(
          "stepper-item flex items-center gap-4",
          orientation === "vertical" && "flex-col items-start",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
StepperItem.displayName = "StepperItem"

// Stepper Trigger
// ---------------

const StepperTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, ...props }, ref) => {
  const { orientation } = useStepper()
  return (
    <button
      ref={ref}
      type="button"
      className={cn(
        "stepper-trigger inline-flex items-center gap-4",
        orientation === "vertical" ? "w-full text-left" : "",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
})
StepperTrigger.displayName = "StepperTrigger"

// Stepper Separator
// -----------------

const StepperSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { orientation } = useStepper()
  const { isCompleted } = useStepperItem()
  return (
    <div
      ref={ref}
      className={cn(
        "stepper-separator",
        "border-border",
        orientation === "horizontal"
          ? "ms-4 flex-1 border-t-2"
          : "ms-5 h-8 border-s-2",
        isCompleted
          ? "border-primary"
          : "border-dashed",
        className
      )}
      {...props}
    />
  )
})
StepperSeparator.displayName = "StepperSeparator"

// Stepper Indicator
// -----------------

const StepperIndicator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const { isActive, isCompleted } = useStepperItem()
  return (
    <div
      ref={ref}
      className={cn(
        "stepper-indicator inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-lg font-semibold",
        isActive
          ? "border-primary bg-primary/20 text-primary"
          : "border-border bg-transparent",
        isCompleted ? "border-primary bg-primary text-primary-foreground" : "",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
})
StepperIndicator.displayName = "StepperIndicator"

// Stepper Number
// --------------

const StepperNumber = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => {
  return (
    <span
      ref={ref}
      className={cn("stepper-number", className)}
      {...props}
    />
  )
})
StepperNumber.displayName = "StepperNumber"

// Stepper Title
// -------------

const StepperTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, children, ...props }, ref) => {
  const { isActive } = useStepperItem()
  return (
    <h3
      ref={ref}
      className={cn(
        "stepper-title text-base font-semibold",
        !isActive && "text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
    </h3>
  )
})
StepperTitle.displayName = "StepperTitle"

// Stepper Description
// -------------------

const StepperDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => {
  return (
    <p
      ref={ref}
      className={cn("stepper-description text-sm text-muted-foreground", className)}
      {...props}
    >
      {children}
    </p>
  )
})
StepperDescription.displayName = "StepperDescription"

// Stepper Content
// ---------------

const StepperContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const { isActive } = useStepperItem()
  return (
    <div
      ref={ref}
      className={cn(
        "stepper-content ps-14 pt-2",
        isActive ? "block" : "hidden",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
})
StepperContent.displayName = "StepperContent"

export {
  Stepper,
  StepperItem,
  StepperTrigger,
  StepperSeparator,
  StepperIndicator,
  StepperNumber,
  StepperTitle,
  StepperDescription,
  StepperContent,
  useStepper,
  useStepperItem,
}
