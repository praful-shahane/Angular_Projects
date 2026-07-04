import {
  NgModule,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Admin } from './pages/admin/admin';
import { Header } from './main-app/header/header';
import { Footer } from './main-app/footer/footer';
import { Courses } from './pages/courses/courses';
import { provideHttpClient } from '@angular/common/http';
import { HoverColor } from './directives/hoverColor/hover-color';

@NgModule({
  declarations: [
    App,
    Header,
    Footer,
    // HoverColor,
    // Courses,
    // Admin,
    //  Home,
    // About
  ],
  imports: [BrowserModule, AppRoutingModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    // provideZonelessChangeDetection()
  ],
  bootstrap: [App],
})
export class AppModule {}
