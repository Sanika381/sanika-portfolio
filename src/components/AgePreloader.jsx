
// import { useEffect, useState } from "react";
// import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// function calculateAge() {
//     const birthDate = new Date(2003, 0, 1);
//     const today = new Date();

//     let age = today.getFullYear() - birthDate.getFullYear();

//     const birthdayNotReached =
//         today.getMonth() < birthDate.getMonth() ||
//         (today.getMonth() === birthDate.getMonth() &&
//             today.getDate() < birthDate.getDate());

//     if (birthdayNotReached) age--;

//     return age;
// }

// export default function AgePreloader({ onComplete }) {
//     const age = calculateAge();
//     const [count, setCount] = useState(0);
//     const [finished, setFinished] = useState(false);
//     const shouldReduceMotion = useReducedMotion();

//     useEffect(() => {
//         if (shouldReduceMotion) {
//             setCount(age);
//             const timeout = setTimeout(onComplete, 500);
//             return () => clearTimeout(timeout);
//         }

//         const interval = setInterval(() => {
//             setCount((previous) => {
//                 const next = previous + 1;

//                 if (next >= age) {
//                     clearInterval(interval);

//                     setTimeout(() => setFinished(true), 500);
//                     setTimeout(onComplete, 1100);

//                     return age;
//                 }

//                 return next;
//             });
//         }, 75);

//         return () => clearInterval(interval);
//     }, [age, onComplete, shouldReduceMotion]);

//     return (
//         <AnimatePresence>
//             {!finished && (
//                 <motion.div
//                     className="preloader"
//                     initial={{ opacity: 1 }}
//                     exit={{ opacity: 0, y: -30 }}
//                     transition={{ duration: 0.8 }}
//                 >
//                     <motion.div
//                         className="preloader-content"
//                         initial={{ scale: 0.8, opacity: 0 }}
//                         animate={{ scale: 1, opacity: 1 }}
//                         transition={{ duration: 0.5 }}
//                     >
//                         <span className="preloader-label">
//                             GROWING THROUGH CODE
//                         </span>

//                         <motion.h1
//                             key={count}
//                             className="age-number"
//                             initial={{ y: 25, opacity: 0 }}
//                             animate={{ y: 0, opacity: 1 }}
//                             transition={{ duration: 0.15 }}
//                         >
//                             {String(count).padStart(2, "0")}
//                         </motion.h1>

//                         <span className="preloader-footer">
//                             SANIKA SURVE®
//                         </span>
//                     </motion.div>
//                 </motion.div>
//             )}
//         </AnimatePresence>
//     );
// }

import { useEffect, useRef, useState } from "react";
import {
    AnimatePresence,
    motion,
    useReducedMotion,
} from "framer-motion";

function calculateAge() {
    const birthDate = new Date(2003, 0, 1);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const birthdayNotReached =
        today.getMonth() < birthDate.getMonth() ||
        (
            today.getMonth() === birthDate.getMonth() &&
            today.getDate() < birthDate.getDate()
        );

    if (birthdayNotReached) age--;

    return age;
}

export default function AgePreloader({ onComplete }) {
    const age = calculateAge();

    const [count, setCount] = useState(0);
    const [finished, setFinished] = useState(false);

    const shouldReduceMotion = useReducedMotion();

    const completedRef = useRef(false);

    useEffect(() => {
        let intervalId = null;
        let finishTimeoutId = null;
        let completeTimeoutId = null;

        completedRef.current = false;

        const completePreloader = () => {
            if (completedRef.current) return;

            completedRef.current = true;
            setFinished(true);
            onComplete();
        };

        if (shouldReduceMotion) {
            setCount(age);

            completeTimeoutId = window.setTimeout(() => {
                completePreloader();
            }, 500);

            return () => {
                clearTimeout(completeTimeoutId);
            };
        }

        let currentCount = 0;

        intervalId = window.setInterval(() => {
            currentCount += 1;

            setCount(Math.min(currentCount, age));

            if (currentCount >= age) {
                clearInterval(intervalId);
                intervalId = null;

                finishTimeoutId = window.setTimeout(() => {
                    completePreloader();
                }, 1100);
            }
        }, 75);

        return () => {
            if (intervalId !== null) {
                clearInterval(intervalId);
            }

            if (finishTimeoutId !== null) {
                clearTimeout(finishTimeoutId);
            }

            if (completeTimeoutId !== null) {
                clearTimeout(completeTimeoutId);
            }
        };
    }, [age, onComplete, shouldReduceMotion]);

    return (
        <AnimatePresence>
            {!finished && (
                <motion.div
                    className="preloader"
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        y: -30,
                    }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        className="preloader-content"
                        initial={{
                            scale: 0.8,
                            opacity: 0,
                        }}
                        animate={{
                            scale: 1,
                            opacity: 1,
                        }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="preloader-label">
                            GROWING THROUGH CODE
                        </span>

                        <motion.h1
                            key={count}
                            className="age-number"
                            initial={{
                                y: 25,
                                opacity: 0,
                            }}
                            animate={{
                                y: 0,
                                opacity: 1,
                            }}
                            transition={{ duration: 0.15 }}
                        >
                            {String(count).padStart(2, "0")}
                        </motion.h1>

                        <span className="preloader-footer">
                            SANIKA SURVE®
                        </span>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
