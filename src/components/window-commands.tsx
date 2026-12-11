import { CopyIcon, MinusIcon, SquareIcon, XIcon } from "lucide-react";

import Button from "@/components/ui/button";

type WindowCommandsProps = {
  onMinimize?: () => void;
  onMaximize?: () => void;
  onClose?: () => void;
  isMaximized?: boolean;
};

const WindowCommands = ({
  onMinimize,
  onMaximize,
  onClose,
  isMaximized = false,
}: WindowCommandsProps) => {
  return (
    <div aria-label="Window commands" className="flex">
      <Button
        aria-label="Minimize"
        className="h-8 w-11.5 rounded-none"
        onClick={onMinimize}
        size="icon-xs"
        title="Minimize"
        type="button"
        variant="ghost"
      >
        <MinusIcon aria-hidden="true" />
      </Button>
      <Button
        aria-label={isMaximized ? "Restore" : "Maximize"}
        className="h-8 w-11.5 rounded-none"
        onClick={onMaximize}
        size="icon-xs"
        title={isMaximized ? "Restore" : "Maximize"}
        type="button"
        variant="ghost"
      >
        {isMaximized ? <CopyIcon aria-hidden="true" /> : <SquareIcon aria-hidden="true" />}
      </Button>
      <Button
        aria-label="Close"
        className="h-8 w-11.5 rounded-none"
        onClick={onClose}
        size="icon-xs"
        title="Close"
        type="button"
        variant="ghost"
      >
        <XIcon aria-hidden="true" />
      </Button>
    </div>
  );
};
export default WindowCommands;
