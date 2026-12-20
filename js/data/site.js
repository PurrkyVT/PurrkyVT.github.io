export const site = {
    name: "PurrkyVT",
    subtitle: "",
    profileImage: "https://avatars.githubusercontent.com/u/371339028?v=4",
    cornerLink: { label: "My Minecraft Website", url: "https://femboysarecut3.github.io/" },
    music: {
        folder: "assets/music",
        tracks: [
        "ABBA - Lay All Your Love On Me",
        "Alphaville - Big in Japan",
        "Bananarama - Venus",
        "Blondie - Call me",
        "Double Vision - All Right (D-Play-Tended Mix)",
        "Madonna - Hung Up",
        "Maxx - Get a Way",
        "Maxx - No More",
        "Michael Sembello - Maniac (from Flashdance)",
        "Modern Talking - Brother Louie",
        "Modern Talking - Cheri Cheri Lady",
        "Modern Talking - Geronimos Cadillac",
        "Murray Head - One Night In Bangkok",
        "Paul Engemann - Push It to the Limit",
        "Tears For Fears - Shout - Remastered",
        "Yazoo - Dont Go",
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
