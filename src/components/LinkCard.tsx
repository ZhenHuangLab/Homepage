import type { ComponentType } from "react";

import { cn } from "./ui/utils.ts";
import { Lucide } from "./icons";

type LinkCardProps = {
  title: string;
  description: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  url: string;
};

export default ({ title, description, icon: Icon, url }: LinkCardProps) => {
  return (
    <a
      href={url}
      target="_blank"
      className={cn(
        "group",
        "flex items-center justify-between gap-3 h-full px-4 py-3",
        "transition-colors duration-200 bg-neutral-2 hover:bg-neutral-3 active:bg-neutral-4",
        "outline-none border border-neutral-4 hover:border-primary-10 rounded-3xl",
        "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-8 focus-visible:ring-offset-neutral-1"
      )}
    >
      <div className="flex flex-row items-stretch gap-5 pl-2">
        <div className="flex items-center justify-center">
          <Icon
            size={24}
            className="transition duration-200 text-neutral-10 group-hover:text-neutral-11 group-hover:scale-110"
          />
        </div>

        <div>
          <h3 className="text-neutral-12 text-sm">{title}</h3>
          <div className="transition-colors duration-200 text-neutral-11 group-hover:text-neutral-12 text-xs">
            {description}
          </div>
        </div>
      </div>

      <div
        className={cn(
          "flex shrink-0 items-center justify-center size-8 rounded-xl",
          "transition-colors duration-200 bg-neutral-3 group-hover:bg-neutral-4 border border-neutral-6",
          "text-neutral-10 group-hover:text-primary-11 group-focus-visible:text-primary-11"
        )}
      >
        <Lucide.IconExternalLink />
      </div>
    </a>
  );
};
