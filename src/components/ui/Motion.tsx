"use client";

import { motion, HTMLMotionProps, Variants } from "framer-motion";
import React from "react";

export const MotionDiv = React.forwardRef<HTMLDivElement, HTMLMotionProps<"div">>(
    (props, ref) => <motion.div ref={ref} {...props} />
);
MotionDiv.displayName = "MotionDiv";

export const MotionSection = React.forwardRef<HTMLElement, HTMLMotionProps<"section">>(
    (props, ref) => <motion.section ref={ref} {...props} />
);
MotionSection.displayName = "MotionSection";

export const MotionHeader = React.forwardRef<HTMLElement, HTMLMotionProps<"header">>(
    (props, ref) => <motion.header ref={ref} {...props} />
);
MotionHeader.displayName = "MotionHeader";

export const MotionHeading1 = React.forwardRef<HTMLHeadingElement, HTMLMotionProps<"h1">>(
    (props, ref) => <motion.h1 ref={ref} {...props} />
);
MotionHeading1.displayName = "MotionHeading1";

export const MotionHeading2 = React.forwardRef<HTMLHeadingElement, HTMLMotionProps<"h2">>(
    (props, ref) => <motion.h2 ref={ref} {...props} />
);
MotionHeading2.displayName = "MotionHeading2";

export const MotionHeading3 = React.forwardRef<HTMLHeadingElement, HTMLMotionProps<"h3">>(
    (props, ref) => <motion.h3 ref={ref} {...props} />
);
MotionHeading3.displayName = "MotionHeading3";

export const MotionP = React.forwardRef<HTMLParagraphElement, HTMLMotionProps<"p">>(
    (props, ref) => <motion.p ref={ref} {...props} />
);
MotionP.displayName = "MotionP";

export const MotionSpan = React.forwardRef<HTMLSpanElement, HTMLMotionProps<"span">>(
    (props, ref) => <motion.span ref={ref} {...props} />
);
MotionSpan.displayName = "MotionSpan";

export const MotionButton = React.forwardRef<HTMLButtonElement, HTMLMotionProps<"button">>(
    (props, ref) => <motion.button ref={ref} {...props} />
);
MotionButton.displayName = "MotionButton";

export const MotionNav = React.forwardRef<HTMLElement, HTMLMotionProps<"nav">>(
    (props, ref) => <motion.nav ref={ref} {...props} />
);
MotionNav.displayName = "MotionNav";

// Reusable animation variants
export const fadeIn: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    }
};

export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};
