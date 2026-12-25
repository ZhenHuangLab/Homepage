import LinkCard from "./LinkCard.tsx";
import { Simple } from "./icons";

const stacks = [
  {
    name: "Homepage",
    category: "This page!",
    icon: Simple.IconHomepage,
    url: "https://zhenhuang.top",
  },
  {
    name: "Blog",
    category: "Personal Blog",
    icon: Simple.IconBlog,
    url: "https://blog.zhenhuang.top",
  },
  {
    name: "Webslides",
    category: "Public WebSlides",
    icon: Simple.IconWebslides,
    url: "https://webslides.zhenhuang.top",
  },
  {
    name: "Kirastar",
    category: "天文摄影笔记",
    icon: Simple.IconKirastar,
    url: "https://kirastar.zhenhuang.top",
  },
  {
    name: "Class Notes",
    category: "Notes in Notion",
    icon: Simple.IconNotion,
    url: "https://notion.zhenhuang.top",
  },
  {
    name: "Uptime Status",
    category: "Website Uptime Status page",
    icon: Simple.IconStatus,
    url: "https://status.zhenhuang.top",
  },
];

export default () => {
  return (
    <div>
      <h2 className="font-medium text-xl mb-3">Stacks</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-1">
        {stacks.map((stack) => (
          <li key={stack.name}>
            <LinkCard title={stack.name} description={stack.category} icon={stack.icon} url={stack.url} />
          </li>
        ))}
      </ul>
    </div>
  );
};
