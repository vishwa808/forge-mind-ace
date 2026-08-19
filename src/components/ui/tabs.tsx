import * as React from "react";

const Tabs = ({
  defaultIndex = 0,
  className,
  ...props
}: {
  defaultIndex?: number;
  className?: string;
}) => {
  const [activeIndex, setActiveIndex] = React.useState(defaultIndex);

  return (
    <div className={cn("tabs", className)} {...props}>
      <div className="tabs-nav">
        {React.Children.toArray(children).map((child, index) => {
          const isActive = index === activeIndex;
          return React.cloneElement(child, {
            "data-state": isActive ? "active" : "inactive",
            "data-index": index,
            onClick: () => setActiveIndex(index),
            key: index,
          });
        })}
      </div>
      <div className="tabs-content">
        {React.Children.toArray(children).map((child, index) => {
          return React.cloneElement(child, {
            "data-state": index === activeIndex ? "active" : "inactive",
            key: index,
          });
        })}
      </div>
    </div>
  );
};

export { Tabs };