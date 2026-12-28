
import { motion, useReducedMotion } from "framer-motion";

import {
    SiNodedotjs,
    SiNextdotjs,
    SiReact,
    SiPostgresql,
    SiMongodb,
    SiGraphql,
    SiLangchain,
} from "react-icons/si";

const technologies = [
    {
        name: "Node.js",
        Icon: SiNodedotjs,
        color: "#5FA04E",
        position: "tech-node",
        duration: 5,
    },
    {
        name: "Next.js",
        Icon: SiNextdotjs,
        color: "#171717",
        position: "tech-next",
        duration: 6,
    },
    {
        name: "React",
        Icon: SiReact,
        color: "#61DAFB",
        position: "tech-react",
        duration: 7,
    },
    {
        name: "PostgreSQL",
        Icon: SiPostgresql,
        color: "#4169E1",
        position: "tech-postgres",
        duration: 5.5,
    },
    {
        name: "MongoDB",
        Icon: SiMongodb,
        color: "#47A248",
        position: "tech-mongo",
        duration: 6.5,
    },
    {
        name: "GraphQL",
        Icon: SiGraphql,
        color: "#E535AB",
        position: "tech-graphql",
        duration: 6,
    },
    {
        name: "LangChain",
        Icon: SiLangchain,
        color: "#1C7C54",
        position: "tech-langchain",
        duration: 7.5,
    },
];

export default function FloatingTechIcons() {
    const reduceMotion = useReducedMotion();

    return (
        <div className="floating-tech-container">
            {technologies.map(
                ({ name, Icon, color, position, duration }, index) => (
                    <motion.div
                        key={name}
                        className={`floating-tech ${position}`}
                        animate={
                            reduceMotion
                                ? {}
                                : {
                                    y: [0, -22, 0, 18, 0],
                                    x: [0, 12, -8, 5, 0],
                                    rotate: [0, 8, -5, 4, 0],
                                }
                        }
                        transition={{
                            duration,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: index * 0.3,
                        }}
                        title={name}
                        aria-label={name}
                    >
                        <Icon color={color} />
                    </motion.div>
                )
            )}
        </div>
    );
}
