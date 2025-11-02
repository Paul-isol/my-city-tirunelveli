import { Component } from '@angular/core';
import { BentoCard } from '../bento-card/bento-card';
import { BentoTilt } from "../bento-tilt/bento-tilt";

@Component({
  selector: 'app-features',
  imports: [BentoCard, BentoTilt],
  templateUrl: './features.html',
  styles: ``,
})
export class Features {
  getFeatureTitle(feature: number): string {
    const titles: { [key: number]: string } = {
      1: 'Temples',
      2: 'Highways',
      3: 'Foods',
      4: 'Culture'
    };
    return titles[feature] || '';
  }
}
