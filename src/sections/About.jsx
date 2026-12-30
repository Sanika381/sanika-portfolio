
// import { motion } from "framer-motion";
// import {
//     FiArrowUpRight,
//     FiMapPin,
//     FiCode,
//     FiLayers,
//     FiActivity,
// } from "react-icons/fi";

// const profileDetails = [
//     {
//         icon: FiCode,
//         label: "ROLE",
//         value: "Full-Stack Developer",
//     },
//     {
//         icon: FiLayers,
//         label: "FOCUS",
//         value: "Backend & System Design",
//     },
//     {
//         icon: FiMapPin,
//         label: "LOCATION",
//         value: "India",
//     },
// ];

// const About = () => {
//     return (
//         <section className="about-section" id="about">
//             <div className="about-container">

//                 {/* SECTION IDENTIFIER */}

//                 <div className="about-label">
//                     <span>01</span>
//                     <span>— SYSTEM PROFILE</span>
//                     <span className="about-status">
//                         <i />
//                         AVAILABLE TO EXPLORE
//                     </span>
//                 </div>

//                 {/* HEADING */}

//                 <div className="about-heading">
//                     <div className="about-heading-top">
//                         <span>THE PERSON BEHIND THE CODE</span>
//                         <span>PROFILE / 001</span>
//                     </div>

//                     <h2>
//                         BEHIND THE
//                         <br />
//                         <span>SYSTEM.</span>
//                     </h2>
//                 </div>

//                 {/* PROFILE CONTENT */}

//                 <div className="about-content">

//                     {/* IMAGE PANEL */}

//                     <motion.div
//                         className="about-image-wrapper"
//                         initial={{ opacity: 0, y: 35 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         transition={{ duration: 0.8 }}
//                     >
//                         <div className="about-image-number">
//                             FIG. 01
//                         </div>

//                         <img
//                             src="/images/about-visual.jpg"
//                             alt="Abstract architectural sculpture"
//                         />

//                         <div className="about-image-caption">
//                             <span>CREATIVE THINKING</span>
//                             <FiArrowUpRight />
//                         </div>

//                         <div className="about-image-coordinate">
//                             19° N / 73° E
//                         </div>
//                     </motion.div>

//                     {/* PROFILE INFORMATION */}

//                     <motion.div
//                         className="about-text"
//                         initial={{ opacity: 0, y: 35 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         transition={{ duration: 0.8, delay: 0.2 }}
//                     >
//                         <div className="about-intro-label">
//                             <FiActivity />
//                             <span>INTRODUCING MYSELF</span>
//                         </div>

//                         <p className="about-greeting">
//                             Hello, I'm Sanika.
//                         </p>

//                         <h3>
//                             I turn ideas into
//                             <span> digital experiences.</span>
//                         </h3>

//                         <p className="about-description">
//                             I'm a Full-Stack Developer who enjoys designing
//                             scalable backend systems and building meaningful
//                             digital experiences.

//                             I love understanding how things work, solving
//                             complex problems, and turning ideas into reliable
//                             products.
//                         </p>

//                         {/* PROFILE DETAILS */}

//                         <div className="about-profile-details">
//                             {profileDetails.map((detail, index) => {
//                                 const Icon = detail.icon;

//                                 return (
//                                     <div
//                                         className="about-detail-row"
//                                         key={detail.label}
//                                     >
//                                         <div className="about-detail-icon">
//                                             <Icon />
//                                         </div>

//                                         <div className="about-detail-info">
//                                             <span>{detail.label}</span>
//                                             <strong>{detail.value}</strong>
//                                         </div>

//                                         <span className="about-detail-number">
//                                             0{index + 1}
//                                         </span>
//                                     </div>
//                                 );
//                             })}
//                         </div>

//                         {/* HIGHLIGHTS */}

//                         <div className="about-highlights">
//                             <div>
//                                 <strong>01+</strong>
//                                 <span>YEAR EXPERIENCE</span>
//                             </div>

//                             <div>
//                                 <strong>MCA</strong>
//                                 <span>EDUCATION</span>
//                             </div>
//                         </div>

//                     </motion.div>
//                 </div>

//                 {/* BOTTOM IDENTIFIER */}

//                 <div className="about-footer">
//                     <span>END OF PROFILE</span>
//                     <span>01 / 05</span>
//                 </div>

//             </div>
//         </section>
//     );
// };

// export default About;


import { motion } from "framer-motion";
import {
    FiArrowUpRight,
    FiMapPin,
    FiCode,
    FiLayers,
    FiActivity,
} from "react-icons/fi";
import photo from "../assets/photo.png";

// =====================================
// PROFILE DETAILS
// =====================================

const profileDetails = {
    role: {
        icon: FiCode,
        label: "ROLE",
        value: "Full-Stack Developer",
    },

    focus: {
        icon: FiLayers,
        label: "FOCUS",
        value: "Backend & System Design",
    },

    location: {
        icon: FiMapPin,
        label: "LOCATION",
        value: "India",
    },
};

// =====================================
// ABOUT COMPONENT
// =====================================

const About = () => {
    return (
        <section className="about-section" id="about">
            <div className="about-container">

                {/* SECTION IDENTIFIER */}

                <div className="about-label">
                    <span>01</span>
                    <span>— SYSTEM PROFILE</span>

                    <span className="about-status">
                        <i />
                        AVAILABLE TO EXPLORE
                    </span>
                </div>

                {/* HEADING */}

                <div className="about-heading">
                    <div className="about-heading-top">
                        <span>THE PERSON BEHIND THE CODE</span>
                        <span>PROFILE / 001</span>
                    </div>

                    <h2>
                        BEHIND THE
                        <br />
                        <span>SYSTEM.</span>
                    </h2>
                </div>

                {/* PROFILE CONTENT */}

                <div className="about-content">

                    {/* IMAGE PANEL */}

                    <motion.div
                        className="about-image-wrapper"
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="about-image-number">
                            FIG. 01
                        </div>

                        <img
                            src={photo}
                            alt="Sanika Surve portrait"
                        />

                        <div className="about-image-caption">
                            <span>CREATIVE THINKING</span>
                            <FiArrowUpRight />
                        </div>

                        <div className="about-image-coordinate">
                            19° N / 73° E
                        </div>
                    </motion.div>

                    {/* PROFILE INFORMATION */}

                    <motion.div
                        className="about-text"
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.8,
                            delay: 0.2,
                        }}
                    >
                        <div className="about-intro-label">
                            <FiActivity />
                            <span>INTRODUCING MYSELF</span>
                        </div>

                        <p className="about-greeting">
                            Hello, I'm Sanika.
                        </p>

                        <h3>
                            I turn ideas into
                            <span> digital experiences.</span>
                        </h3>

                        <p className="about-description">
                            I'm a Full-Stack Developer who enjoys designing
                            scalable backend systems and building meaningful
                            digital experiences.

                            I love understanding how things work, solving
                            complex problems, and turning ideas into reliable
                            products.
                        </p>

                        {/* PROFILE DETAILS */}

                        {/* <div className="about-profile-details">
                            {Object.entries(profileDetails).map(
                                ([key, detail], index) => {
                                    const Icon = detail.icon;

                                    return (
                                        <div
                                            className="about-detail-row"
                                            key={key}
                                        >
                                            <div className="about-detail-icon">
                                                <Icon />
                                            </div>

                                            <div className="about-detail-info">
                                                <span>
                                                    {detail.label}
                                                </span>

                                                <strong>
                                                    {detail.value}
                                                </strong>
                                            </div>

                                            <span className="about-detail-number">
                                                0{index + 1}
                                            </span>
                                        </div>
                                    );
                                }
                            )}
                        </div> */}
                        {/* <div className="about-profile-details">
                            <div className="about-object-header">
                                <span>const</span> profile = {"{"}
                            </div>

                            <div className="about-object-content">
                                {Object.entries({
                                    role: "Full-Stack Developer",
                                    focus: "Backend & System Design",
                                    location: "India",
                                }).map(([key, value]) => (
                                    <div className="about-object-row" key={key}>
                                        <span className="about-object-key">{key}:</span>
                                        <span className="about-object-value">
                                            "{value}"
                                        </span>
                                        <span className="about-object-comma">,</span>
                                    </div>
                                ))}
                            </div>

                            <div className="about-object-footer">{"}"}</div>
                        </div> */}
                        <div className="about-profile-details">
                            <div className="about-object-header">
                                <span className="about-object-keyword">const</span>{" "}
                                profile = {"{"}
                            </div>

                            <div className="about-object-content">
                                {Object.entries(profileDetails).map(
                                    ([key, detail]) => {
                                        const Icon = detail.icon;

                                        return (
                                            <div className="about-object-row" key={key}>
                                                <Icon className="about-object-icon" />

                                                <span className="about-object-key">
                                                    {key}:
                                                </span>

                                                <span className="about-object-value">
                                                    "{detail.value}"
                                                </span>

                                                <span className="about-object-comma">
                                                    ,
                                                </span>
                                            </div>
                                        );
                                    }
                                )}
                            </div>

                            <div className="about-object-footer">{"}"}</div>
                        </div>
                        {/* HIGHLIGHTS */}

                        <div className="about-highlights">
                            <div>
                                <strong>01+</strong>
                                <span>YEAR EXPERIENCE</span>
                            </div>

                            <div>
                                <strong>MCA</strong>
                                <span>EDUCATION</span>
                            </div>
                        </div>

                    </motion.div>
                </div>

                {/* BOTTOM IDENTIFIER */}

                <div className="about-footer">
                    <span>END OF PROFILE</span>
                    <span>01 / 05</span>
                </div>

            </div>
        </section>
    );
};

export default About;
