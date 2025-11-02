import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./components/navbar/navbar";
import { Header } from "./components/header/header";
import { About } from "./components/about/about";
import { Features } from "./components/features/features";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Header, About, Features],
  templateUrl: './app.html',
  styles: [],
})
export class App {
  protected readonly title = signal('my-city');
}
