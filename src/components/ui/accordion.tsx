import * as React from "react";

const Accordion = ({
  type = "multiple",
  collapsible,
  className,
  ...props
}: {
  type?: "single" | "multiple";
  collapsible?: boolean;
  className?: string;
}) => {
  return (
    <div className={cn("accordion", className)} {...props}>
      {children}
    </div>
  );
};

const AccordionItem = ({
  value,
  children,
  className,
}: {
  value: string;
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("accordion-item", className)} {...props}>
      {children}
    </div>
  );
};

const AccordionTrigger = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return <div className={cn("accordion-trigger", className)}>{children}</div>;
};

const AccordionContent = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return <div className={cn("accordion-content", className)}>{children}</div>;
};

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };