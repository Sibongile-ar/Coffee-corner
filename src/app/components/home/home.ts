import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit, OnDestroy {

  images = [
    'slider/coffee1.jpg',
    'slider/coffee2.jpg',
    'slider/coffee3.jpg',
    'slider/coffee4.jpg'
  ];

  currentImage = 0;

  // Hero slider timer
  private sliderInterval: any;

  // Countdown timer
  private countdownInterval: any;

  hours = 12;
  minutes = 59;
  seconds = 59;

  ngOnInit() {
    this.startSlider();
    this.startCountdown();
  }

  ngOnDestroy() {
    this.stopSlider();
    clearInterval(this.countdownInterval);
  }

  // -----------------------------
  // Hero Slider
  // -----------------------------

  startSlider() {
    this.sliderInterval = setInterval(() => {
      this.nextImage();
    }, 4000);
  }

  stopSlider() {
    clearInterval(this.sliderInterval);
  }

  nextImage() {
    this.currentImage =
      (this.currentImage + 1) % this.images.length;
  }

  previousImage() {
    this.currentImage =
      (this.currentImage - 1 + this.images.length) %
      this.images.length;
  }

  // -----------------------------
  // Countdown
  // -----------------------------

  startCountdown() {

    this.countdownInterval = setInterval(() => {

      if (this.seconds > 0) {

        this.seconds--;

      } else {

        this.seconds = 59;

        if (this.minutes > 0) {

          this.minutes--;

        } else {

          this.minutes = 59;

          if (this.hours > 0) {

            this.hours--;

          }

        }

      }

    }, 1000);

  }

}