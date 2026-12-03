import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

let registered = false;

/** Register every GSAP plugin once for the whole document. */
export function registerMotionPlugins(): void {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, Flip);
  registered = true;
}

registerMotionPlugins();

export { DrawSVGPlugin, Flip, gsap, ScrollTrigger, SplitText };
