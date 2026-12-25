import LinkCard from "./LinkCard.tsx";
import { Simple } from "./icons";

const sites = [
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
];

export default () => {
  return (
    <div>
      <h2 className="font-medium text-xl mb-3">Sites</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-1">
        {sites.map((site) => (
          <li key={site.name}>
            <LinkCard title={site.name} description={site.category} icon={site.icon} url={site.url} />
          </li>
        ))}
      </ul>
    </div>
  );
};
