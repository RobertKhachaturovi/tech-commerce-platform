import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet, ActivatedRoute } from '@angular/router';
import { HeaderComponent } from '@shared/layout/header/header.component';
import { FooterComponent } from '@shared/layout/footer/footer.component';
import { FormsModule } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FooterComponent, HeaderComponent, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private translate: TranslateService
  ) {}

  ngOnInit() {
    this.router.events.subscribe(() => {
      const child = this.route.firstChild;
      if (child) {
        const lang = child.snapshot.params['lang'] || 'ka';
        this.translate.use(lang);
      }
    });
  }

  changeLanguage(lang: string) {
    const current = this.router.url.split('/').slice(2).join('/');
    this.router.navigate(['/' + lang + '/' + current]);
  }
}