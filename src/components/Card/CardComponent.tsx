import { PropsWithChildren, ReactElement } from "react";

import clsx from "clsx";

type CardComponentProps = PropsWithChildren<{
  className?: string;
  title?: string;
}>;

const CardComponent = ({
  title,
  children,
  className,
}: CardComponentProps): ReactElement => {
  return (
    <div className="grid gap-1">
      <div className="text-500 font-bold">{title}</div>
      <div
        className={clsx(
          "bg-surface-700 shadow-400 rounded-base p-4",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
};
export default CardComponent;
