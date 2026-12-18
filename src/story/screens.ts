import { layers } from "../data/story";
export function screens() {
  const css = getComputedStyle(document.documentElement);
  const color = (name: string) => css.getPropertyValue("--color-" + name).trim();
  const cyan = color("story"),
    pink = color("rim"),
    white = color("ink"),
    dark = color("surface-elevated");
  return layers.map(({ node }, i) => {
    const accent = i % 2 ? pink : cyan;
    const cards = [0, 1, 2, 3]
      .map(
        (n) => `<g transform="translate(${18 + (n % 2) * 104} ${144 + Math.floor(n / 2) * 122})">
<rect width="94" height="110" rx="10" fill="${dark}" stroke="${cyan}"/>
<path d="M27 29l20-10 20 10v28L47 67 27 57z M27 29l20 10 20-10 M47 39v28" stroke="${n % 3 ? cyan : pink}" stroke-width="3" fill="none"/>
<path d="M14 83h64m-64 12h34" stroke="${white}" stroke-width="4"/></g>`,
      )
      .join("");
    const designs = [
      `<text x="18" y="75" fill="${white}" font-weight="bold" font-size="30">Alfamind</text><rect x="18" y="95" width="198" height="32" rx="16" fill="${cyan}"/>${cards}`,
      `<path d="M20 66h190v50H20zM115 65v325" fill="none" stroke="${pink}" stroke-dasharray="6 4"/>${cards}`,
      `<path d="M116 135v70l-56 60v50m56-110 56 60v50" stroke="${white}" stroke-width="4" fill="none"/><text x="80" y="130" fill="${cyan}">LOAD</text><text x="40" y="345" fill="${cyan}">OK</text><text x="126" y="345" fill="${pink}">RETRY</text>`,
      `<path stroke="${cyan}" stroke-width="5" d="M65 125v192l-12-12m110 12V125l12 12"/><text x="85" y="105" fill="${white}">API</text><text x="61" y="365" fill="${pink}">Frappe</text>`,
      `<circle cx="50" cy="70" r="23" stroke="${cyan}"/><circle cx="50" cy="125" r="23" stroke="${cyan}"/><text x="95" y="242" fill="${white}">IR</text>`,
    ];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="464" height="920" viewBox="0 0 232 460" font-family="monospace" font-size="26"><rect x="3" y="3" width="226" height="454" rx="28" fill="${dark}" stroke="${accent}" stroke-width="6"/><rect x="85" y="14" width="62" height="12" rx="6"/>${designs[i]}<text x="116" y="421" text-anchor="middle" font-size="20" fill="${accent}">${node}</text></svg>`;
    return "data:image/svg+xml," + encodeURIComponent(svg);
  });
}
