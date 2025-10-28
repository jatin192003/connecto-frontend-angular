import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import type { FriendRequest } from '@core/models/friend-request.model';
import { FriendRequestService } from '@core/services/friend-request.service';
import { UserService } from '@core/services/user.service';

@Component({
  selector: 'app-friend-requests',
  standalone: false,
  templateUrl: './friend-requests.component.html',
  styleUrls: ['./friend-requests.component.scss']
})
export class FriendRequestsComponent implements OnInit {
  friendRequests$!: Observable<FriendRequest[]>;

  constructor(
    private friendRequestService: FriendRequestService,
    private userService: UserService
  ) { }

  ngOnInit(): void {
    this.friendRequests$ = this.friendRequestService.getReceivedRequests();
  }

  acceptRequest(request: FriendRequest): void {
    this.friendRequestService.acceptFriendRequest(request.id);
    this.userService.addFriend(request.senderId);
  }

  rejectRequest(requestId: string): void {
    this.friendRequestService.rejectFriendRequest(requestId);
  }

  getTimeAgo(date: Date): string {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  }
}
