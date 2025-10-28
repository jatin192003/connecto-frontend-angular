import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FriendsRoutingModule } from './friends-routing.module';
import { FriendsComponent } from './friends.component';
import { FindFriendsComponent } from './pages/find-friends/find-friends.component';
import { FriendRequestsComponent } from './pages/friend-requests/friend-requests.component';
import { AllFriendsComponent } from './pages/all-friends/all-friends.component';

@NgModule({
  declarations: [
    FriendsComponent,
    FindFriendsComponent,
    FriendRequestsComponent,
    AllFriendsComponent
  ],
  imports: [
    CommonModule,
    FriendsRoutingModule
  ]
})
export class FriendsModule { }
