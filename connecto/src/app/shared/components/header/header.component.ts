import { Component } from '@angular/core';
import type { User } from '@core/models/user.model';
import { UserService } from '@core/services/user.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  currentUser: User;

  constructor(private userService: UserService) {
    this.currentUser = this.userService.getCurrentUser();
  }
}
