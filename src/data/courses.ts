export interface Course {
    id: string;
    name: string;
    shortName: string;
    description: string;
    color: string;
    colorRGB: string;
    contrastColor: string;
    contrastRGB: string;
    backgroundImage: string;
}

export const courses: Course[] = [
    {
        id: "ai",
        name: "Artificial Intelligence",
        shortName: "AI",
        description: "Master machine learning, neural networks, and AI systems. Build intelligent applications that transform industries.",
        color: "#F5B7B1",
        colorRGB: "245, 183, 177",
        contrastColor: "#1A0A08",
        contrastRGB: "26, 10, 8",
        backgroundImage: "/bg/ai-bg.webp"
    },
    {
        id: "cloud",
        name: "Cloud Computing",
        shortName: "Cloud",
        description: "Deploy scalable infrastructure on AWS, Azure, and GCP. Master containerization and serverless architecture.",
        color: "#A8E6CF",
        colorRGB: "168, 230, 207",
        contrastColor: "#0A2318",
        contrastRGB: "10, 35, 24",
        backgroundImage: "/bg/cloud-computing.webp"
    },
    {
        id: "cyber",
        name: "Cyber Security",
        shortName: "Security",
        description: "Protect systems from threats. Learn ethical hacking, penetration testing, and security architecture.",
        color: "#C9B1FF",
        colorRGB: "201, 177, 255",
        contrastColor: "#1A0F33",
        contrastRGB: "26, 15, 51",
        backgroundImage: "/bg/cyberSecurity-bg.webp"
    },
    {
        id: "mern",
        name: "MERN Stack",
        shortName: "MERN",
        description: "Full-stack mastery with MongoDB, Express, React, and Node.js. Build production-ready web applications.",
        color: "#FFD4A3",
        colorRGB: "255, 212, 163",
        contrastColor: "#33200A",
        contrastRGB: "51, 32, 10",
        backgroundImage: "/bg/mern-stack-bg.webp"
    },
    {
        id: "web3",
        name: "Web3 & Blockchain",
        shortName: "Web3",
        description: "Build decentralized applications on Ethereum and Solana. Master smart contracts and DeFi protocols.",
        color: "#DDA0DD",
        colorRGB: "221, 160, 221",
        contrastColor: "#2D0A2D",
        contrastRGB: "45, 10, 45",
        backgroundImage: "/bg/web3-bg.webp"
    }
];
