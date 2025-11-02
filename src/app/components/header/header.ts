import { Component } from '@angular/core';
import { BentoTilt } from "../bento-tilt/bento-tilt";
import { BentoCard } from "../bento-card/bento-card";

@Component({
  selector: 'app-header',
  imports: [BentoTilt, BentoCard],
  templateUrl: './header.html',
  styles: ``,
})
export class Header {

}
