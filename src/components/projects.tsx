"use client";
import Marquee from "react-marquee-slider";
import { CardBody, CardContainer, CardItem } from "./ui/3d-card";
import Image from "next/image";
import Link from "next/link";

export default function Projects() {
  const products = [
    {
      title: "SharePics",
      description:
        "SharePics is a modern web application that allows users to share pictures, create posts, and interact with other users' content. Built with Next.js and featuring robust authentication through Kinde.",
      link: "https://github.com/shhvva/SharePics",
      thumbnail: "/Sharepics.png",
    },
    {
      title: "Predicting Drug Drug Interaction",
      description:
        "Developed a web app for predicting drug-drug interactions using naive bayes and SVMs to identify side effects and improved accuracy score by 30% from existing systems.",
      link: "https://github.com/shhvva/Predicting_Drug_Drug_Interactions",
      thumbnail: "/pddi.png",
    },
    {
      title: "Localnfo",
      description:
        "GDSC Hackathon project Localnfo is a web application that provides users with information about cities with just the name of a city, users can access a wealth of information about that location.",
      link: "https://github.com/shhvva/Localnfo",
      thumbnail: "/Localnfo.png",
    },
    {
      title: "MovieRevs",
      description:
        "MovieRevs is a responsive web application that provides users with information about movies. The app showcases my ability to implement component-based architecture, state management, and search feature.",
      link: "https://github.com/shhvva/MovieRevs",
      thumbnail: "/Movierevs.png",
    },
    {
      title: "Skill-HUB",
      description:
        "Users can add their coding platform accounts and track their progress and ratings in one place.Developed a website using Next JS, implemented authentication, and used the PostgreSQL database.",
      link: "https://github.com/shhvva/skill-hub",
      thumbnail: "/Skillhub.png",
    },
    {
      title: "YouTube Watch Party",
      description:
        "Built a YouTube watch party website leveraging WebSockets technology to synchronize video playback and control.",
      link: "https://github.com/shhvva/YTWatchparty",
      thumbnail: "/YTWatchparty.png",
    },
    {
      title: "Foodesc",
      description:
        "Deployed a responsive website using HTML, CSS, and JavaScript, integrating the Edamam API.The website returns six recipes and accurate calorie counts based on the user's food search.",
      link: "https://github.com/shhvva/FoodDesc",
      thumbnail: "/Foodesc.png",
    },
    {
      title: "Web Template",
      description:
        "This is a web template using Next 15, Kinde, and PostgreSQL using Prisma and Docker.This helps anyone get a jump start on building a website by skipping the setup process.",
      link: "https://github.com/shhvva/web-template",
      thumbnail: "/webtemplate.png",
    },
  ];

  return (
    <div>
      <Marquee
        velocity={15}
        scatterRandomly={false}
        direction="ltr"
        resetAfterTries={0}
        onInit={() => {}}
        onFinish={({ totalTries }) => void 0}
      >
        {products.map((product, index) => (
          <Link href={product.link} key={index}>
            <CardContainer className="inter-var">
              <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6 border  ">
                <CardItem
                  translateZ="50"
                  className="text-xl font-bold text-neutral-600 dark:text-white"
                >
                  {product.title}
                </CardItem>
                <CardItem
                  as="p"
                  translateZ="60"
                  className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
                >
                  {product.description}
                </CardItem>
                <CardItem translateZ="100" className="w-full mt-4">
                  <Image
                    src={product.thumbnail}
                    height="500"
                    width="500"
                    className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                    alt="thumbnail"
                  />
                </CardItem>
              </CardBody>
            </CardContainer>
          </Link>
        ))}
      </Marquee>
    </div>
  );
}
