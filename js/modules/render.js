function el(tag, { className, text, attrs } = {}) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    for (const [key, value] of Object.entries(attrs ?? {})) node.setAttribute(key, value);
    return node;
}

function faviconUrl({ icon, iconDomain, url }) {
    if (icon) return icon;
    const domain = iconDomain ?? new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`;
}

export function renderSocialLinks(container, links) {
    for (const link of links) {
        const { label, url } = link;
        const anchor = el("a", {
            className: "social-link",
            attrs: { href: url, target: "_blank", rel: "noopener noreferrer", "data-bar-surface": "", "data-bar-shadow": "" },
        });

        const icon = el("img", {
            className: "social-link__icon",
            attrs: { src: faviconUrl(link), alt: "", width: "28", height: "28", loading: "lazy" },
        });
        icon.addEventListener("error", () => {
            const fallback = el("span", {
                className: "social-link__icon social-link__icon--fallback",
                text: label[0],
                attrs: { "aria-hidden": "true" },
            });
            icon.replaceWith(fallback);
        });

        anchor.append(icon, el("span", { className: "social-link__label", text: label }));
        const item = el("li");
        item.appendChild(anchor);
        container.appendChild(item);
    }
}
