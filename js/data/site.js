export const site = {
    name: "PurrkyVT",
    subtitle: "",
    profileImage: "https://avatars.githubusercontent.com/u/371339028?v=4",
    cornerLink: { label: "My Minecraft Website", url: "https://femboysarecut3.github.io/" },
    music: {
        folder: "assets/music",
        tracks: [
            "Zachz Winner, Frozi, Joyful - Boogie Discoplug",
        ],
        volume: 60,
    },
};

export const socialLinks = [
    { label: "Discord", url: "https://discord.gg/ywQpFsVHfd", iconDomain: "discord.com" },
    { label: "YouTube", url: "https://www.youtube.com/@PurrkyVT", iconDomain: "youtube.com" },
    { label: "Twitch", url: "https://www.twitch.tv/purrkyvt", iconDomain: "twitch.tv" },
    { label: "TikTok", url: "https://www.tiktok.com/@purrkyvt", iconDomain: "tiktok.com" },
    { label: "Instagram", url: "https://www.instagram.com/purrkyvt/", iconDomain: "instagram.com" },
    { label: "X", url: "https://x.com/PurrkyVT", iconDomain: "x.com" },
];

const frameFiles = (prefix, count) =>
    Array.from({ length: count }, (_, i) => `assets/frames/${prefix}-${i + 1}.webp`);

export const frames = {
    intervalMs: 250,
    background: frameFiles("bg", 4),
    bars: frameFiles("bars", 4),
};
