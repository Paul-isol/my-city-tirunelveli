import { Component } from '@angular/core';
import { BentoTilt } from "../bento-tilt/bento-tilt";
import { BentoCard } from "../bento-card/bento-card";
import { NgxWordPullupComponent } from '@omnedia/ngx-word-pullup';
@Component({
  selector: 'app-header',
  imports: [BentoTilt, BentoCard, NgxWordPullupComponent],
  templateUrl: './header.html',
  styles: `
    .word-pullup-text {
  letter-spacing: -1px;
}
.next-preview-img {
  width: FULL;
  height: FULL;
  object-fit: cover;
  border: 2px solid rgba(255,255,255,0.3);
  box-shadow: 0 8px 25px rgba(0,0,0,0.35);
  transition: transform .4s ease, border-color .4s ease, opacity .6s ease;
  opacity: 0;
  animation: fadeIn .8s forwards;
}

.next-preview-img:hover {
  transform: scale(1.07);
  border-color: white;
}

@keyframes fadeIn {
  from { opacity: 0; transform: scale(.92); }
  to { opacity: 1; transform: scale(1); }
}


    `,
})
export class Header {
  bgImages: string[] = [
    'images/hero.jpg',
    'images/hero-2.jpg',
    'images/hero-1.jpg'
  ];

  currentIndex = 0;
currentBg = this.bgImages[0];

get nextIndex() {
  return (this.currentIndex + 1) % this.bgImages.length;
}

goToNextSlide() {
  this.currentIndex = this.nextIndex;
  this.currentBg = this.bgImages[this.currentIndex];
}

  ngOnInit(): void {
    setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.bgImages.length;
      this.currentBg = this.bgImages[this.currentIndex];
    }, 6000); // 4 seconds per slide
  }
}
