/**
 * Single async entry point for interaction feedback. Sound and haptics can be
 * muted, so keeping their code out of the initial bundle still defers the cost
 * until the first opted-in interaction.
 */
export { playClick } from "./audio";
export { pulseHaptic } from "./haptics";
