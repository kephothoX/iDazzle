import { Component, signal } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-header",
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: "./header.component.html",
  styleUrl: "./header.component.scss"
})
export class HeaderComponent {
  isScrolled = signal(false);
  isMenuOpen = signal(false);

  constructor() {
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", () => {
        this.isScrolled.set(window.scrollY > 50);
      });
    }
  }

  toggleMenu(): void {
    this.isMenuOpen.update((value) => !value);
  }
}
