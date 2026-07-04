import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
import { AuthService } from '../../services/auth/auth-service';

@Component({
  selector: 'app-dashboard-component',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.scss',
})
export class DashboardComponent {


  private auth= inject(AuthService);


logOut():void{
    this.auth.logOut();
}

}
