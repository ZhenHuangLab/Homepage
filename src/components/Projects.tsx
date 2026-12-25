import LinkCard from "./LinkCard.tsx";
import { Simple } from "./icons";
import mypresentation_brats_2023 from "../assets/files/BraTS-Based-on-U-net-CV-Project-ICL-Winter-School-2023-zhenhuang-presentation.pdf";

const projects = [
  {
    title: "MemXTerminator",
    description: "A software for membrane analysis and subtraction in cryo-EM.",
    icon: Simple.IconCode,
    url: "https://memxterminator.github.io/wiki/",
  },
  {
    title: "Computer Vision Project",
    description: "Brain Tumor Segmentation (BraTS) Based on U-net - ICL Winter School 2023",
    icon: Simple.IconCode,
    url: mypresentation_brats_2023,
  },
  {
    title: "Research Article",
    description: "Mutation in the BaeSR mediates cefiderocol resistance in A.baumannii",
    icon: Simple.IconMicroscope,
    url: "https://journals.asm.org/doi/10.1128/msystems.01291-22",
  },
  {
    title: "Astrophotography Gallery",
    description: "A selection of images taken by me.",
    icon: Simple.IconKirastar,
    url: "https://blog.zhenhuang.top/astrogallery/",
  },
];

export default () => {
  return (
    <div>
      <h2 className="font-medium text-xl mb-3">Selected Works</h2>
      <ul className="grid grid-cols-1 gap-3 p-1">
        {projects.map((project) => (
          <li key={project.title}>
            <LinkCard title={project.title} description={project.description} icon={project.icon} url={project.url} />
          </li>
        ))}
      </ul>
    </div>
  );
};
