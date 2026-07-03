import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-manager',
  standalone: true,
  imports: [],
  templateUrl: './manager.component.html',
  styleUrl: './manager.component.css'
})
export class ManagerComponent {

  constructor(private authService: AuthService,
    private router: Router
  ){

  }

  goToRoster(){
    this.router.navigate(['/roster']);
  }

  goToAttendance(){
    this.router.navigate(['/attendance']);
  }

  logout(){
    this.authService.logout();
    this.router.navigate(['/login']);
  }

}
