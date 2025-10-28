import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FriendsComponent } from './friends.component';
import { FindFriendsComponent } from './pages/find-friends/find-friends.component';
import { FriendRequestsComponent } from './pages/friend-requests/friend-requests.component';
import { AllFriendsComponent } from './pages/all-friends/all-friends.component';

const routes: Routes = [
  { 
    path: '', 
    component: FriendsComponent,
    children: [
      { path: '', redirectTo: 'find-friends', pathMatch: 'full' },
      { path: 'find-friends', component: FindFriendsComponent },
      { path: 'friend-requests', component: FriendRequestsComponent },
      { path: 'all-friends', component: AllFriendsComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FriendsRoutingModule { }
