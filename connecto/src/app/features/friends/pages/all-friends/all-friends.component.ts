import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import type { User } from '@core/models/user.model';
import { UserService } from '@core/services/user.service';

@Component({
  selector: 'app-all-friends',
  standalone: false,
  templateUrl: './all-friends.component.html',
  styleUrls: ['./all-friends.component.scss']
})
export class AllFriendsComponent implements OnInit {
  friends$!: Observable<User[]>;

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.friends$ = this.userService.getFriends();
  }

  unfriend(userId: string): void {
    if (confirm('Are you sure you want to unfriend this person?')) {
      this.userService.unfriend(userId);
    }
  }

  viewProfile(userId: string): void {
    console.log('View profile:', userId);
    // This would typically navigate to user profile
    alert('Profile view feature - to be implemented');
  }
}
