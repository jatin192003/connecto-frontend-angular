import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import type { User } from '@core/models/user.model';
import { UserService } from '@core/services/user.service';
import { FriendRequestService } from '@core/services/friend-request.service';

@Component({
  selector: 'app-find-friends',
  standalone: false,
  templateUrl: './find-friends.component.html',
  styleUrls: ['./find-friends.component.scss']
})
export class FindFriendsComponent implements OnInit {
  nonFriends$!: Observable<User[]>;
  sentRequests$!: Observable<string[]>;

  constructor(
    private userService: UserService,
    private friendRequestService: FriendRequestService
  ) { }

  ngOnInit(): void {
    this.nonFriends$ = this.userService.getNonFriends();
    this.sentRequests$ = this.friendRequestService.getSentRequests();
  }

  hasRequestSent(userId: string): boolean {
    return this.friendRequestService.hasSentRequest(userId);
  }

  sendFriendRequest(user: User): void {
    this.friendRequestService.sendFriendRequest(user.id, user.name, user.profilePicture);
  }

  cancelRequest(userId: string): void {
    this.friendRequestService.cancelFriendRequest(userId);
  }
}
