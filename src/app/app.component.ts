import { Component, OnInit } from '@angular/core';
import { PrimeNGConfig } from 'primeng/api';
import { ThemeService } from './services/theme/theme.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'contacts-manager-site';

  constructor(private primengConfig: PrimeNGConfig, private theme: ThemeService) { }

  ngOnInit() {
    this.primengConfig.ripple = true;
  }
}
