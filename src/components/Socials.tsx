import { cn } from "./ui/utils.ts";
import { socials } from "~/data/links.ts";

export default () => {
  return (
    <div>
      <h2 className="font-medium text-xl mb-3">Socials</h2>
      <ul className="grid grid-cols-5 gap-2 sm:gap-3 p-1">
        {socials.map((social) => {
          return (
            <li key={social.name}>
              <a
                href={social.href}
                className={cn(
                  "group",
                  "flex items-center justify-center h-16",
                  "transition-colors duration-200 bg-neutral-2 hover:bg-neutral-3",
                  "outline-none border border-neutral-4 hover:border-primary-10 rounded-3xl",
                  "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-7 focus-visible:ring-offset-neutral-1"
                )}
                target="_blank"
                aria-label={`Open ${social.name}`}
              >
                <social.icon
                  className={cn(
                    "transition duration-200 text-neutral-10 group-hover:text-neutral-11 group-hover:scale-110 group-focus-visible:text-neutral-11 group-focus-visible:scale-110",
                    social.iconClassName ?? "size-6"
                  )}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
