import { afterNextRender, Component, DOCUMENT, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { motionAllowed } from './motion/motion';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  constructor() {
    const doc = inject(DOCUMENT);
    afterNextRender(() => {
      if (motionAllowed(window)) doc.documentElement.classList.add('motion-ok');
    });
  }
}
