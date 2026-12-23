import { FloatingDock } from "./FloatingDock";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
  IconHome,
  IconUser,
  IconCode,
} from "@tabler/icons-react";

const FloatingDockDemo = () => {
  const links = [
    {
      title: "Home",
      icon: <IconHome className="h-full w-full" />,
      href: "#home",
    },
    {
      title: "About",
      icon: <IconUser className="h-full w-full" />,
      href: "#about",
    },
    {
      title: "Projects",
      icon: <IconCode className="h-full w-full" />,
      href: "#projects",
    },
    {
      title: "GitHub",
      icon: <IconBrandGithub className="h-full w-full" />,
      href: "https://github.com/Mahesh0843",
    },
    {
      title: "LinkedIn",
      icon: <IconBrandLinkedin className="h-full w-full" />,
      href: "https://www.linkedin.com/in/mahesh-chandra-singuluri-27349a25a/",
    },
    {
      title: "Contact",
      icon: <IconMail className="h-full w-full" />,
      href: "mailto:mahesh.singuluri53@gmail.com",
    },
  ];

  return (
    <FloatingDock
      items={links}
      desktopClassName="z-50"
      mobileClassName="z-50"
    />
  );
};

export default FloatingDockDemo;