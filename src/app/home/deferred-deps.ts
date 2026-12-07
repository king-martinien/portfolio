// Dependencies used only inside the home's @defer blocks. Angular loads them with a dynamic import;
// importing this small file (not '@lucide/angular' itself) keeps that import tree-shakable.
export { LucideArrowRight, LucideBadgeCheck, LucideGraduationCap } from '@lucide/angular';
export { RouterLink } from '@angular/router';
