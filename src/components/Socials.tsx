import { cn } from "./ui/utils.ts";
import { Simple } from "./icons";

const socials = [
  {
    href: "https://github.com/ZhenHuangLab",
    name: "GitHub",
    icon: Simple.IconGitHub,
  },
  {
    href: "mailto: zhen.victor.huang@gmail.com",
    name: "Mail",
    icon: Simple.IconMail,
  },
  {
    href: "https://linux.do/u/zhenhuang/summary",
    name: "LINUX DO",
    icon: Simple.IconLinuxDo,
  },
  {
    href: "https://space.bilibili.com/37168500",
    name: "Bilibili",
    icon: Simple.IconBilibili,
  },
  {
    href: "https://www.xiaohongshu.com/user/profile/6475fc6f000000002a035be2",
    name: "Xiaohongshu",
    icon: Simple.IconXiaohongshu,
    iconClassName: "h-[29px] w-[43px] lg:h-8 lg:w-[50px]",
  },
  {
    href: "https://twitter.com/ZhenVictorHuang",
    name: "X",
    icon: Simple.IconX,
  },
  {
    href: "https://bgm.tv/user/zhenhuang",
    name: "Bangumi",
    icon: Simple.IconBangumi,
  },
];

export default () => {
  return (
    <div>
      <h2 className="font-medium text-xl mb-3">Socials</h2>
      <ul className="mx-auto flex max-w-[224px] flex-wrap justify-center gap-3 p-1 sm:max-w-none sm:gap-2">
        {socials.map((social) => {
          return (
            <li key={social.name}>
              <a
                href={social.href}
                className={cn(
                  "group",
                  "flex items-center justify-center w-16 h-16 lg:w-20 lg:h-20",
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
                    social.iconClassName ?? "size-1/3"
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
