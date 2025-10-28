import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { FriendRequest, FriendRequestStatus } from '../models';

@Injectable({
  providedIn: 'root'
})
export class FriendRequestService {
  private currentUserId = '1';
  
  private requestsSubject = new BehaviorSubject<FriendRequest[]>(this.getMockRequests());
  public requests$: Observable<FriendRequest[]> = this.requestsSubject.asObservable();

  private sentRequestsSubject = new BehaviorSubject<string[]>([]);
  public sentRequests$: Observable<string[]> = this.sentRequestsSubject.asObservable();

  constructor() { }

  getReceivedRequests(): Observable<FriendRequest[]> {
    const requests = this.requestsSubject.value;
    const receivedRequests = requests.filter(
      r => r.receiverId === this.currentUserId && r.status === FriendRequestStatus.PENDING
    );
    return new BehaviorSubject<FriendRequest[]>(receivedRequests).asObservable();
  }

  getSentRequests(): Observable<string[]> {
    return this.sentRequests$;
  }

  sendFriendRequest(receiverId: string, receiverName: string, receiverPicture: string): void {
    const requests = this.requestsSubject.value;
    const sentRequests = this.sentRequestsSubject.value;
    
    const newRequest: FriendRequest = {
      id: Date.now().toString(),
      senderId: this.currentUserId,
      senderName: 'Lily as Amanda',
      senderProfilePicture: 'https://i.pravatar.cc/150?img=1',
      receiverId: receiverId,
      status: FriendRequestStatus.PENDING,
      timestamp: new Date()
    };
    
    requests.push(newRequest);
    sentRequests.push(receiverId);
    
    this.requestsSubject.next([...requests]);
    this.sentRequestsSubject.next([...sentRequests]);
  }

  cancelFriendRequest(userId: string): void {
    const requests = this.requestsSubject.value;
    const sentRequests = this.sentRequestsSubject.value;
    
    const requestIndex = requests.findIndex(
      r => r.senderId === this.currentUserId && r.receiverId === userId && r.status === FriendRequestStatus.PENDING
    );
    
    if (requestIndex > -1) {
      requests.splice(requestIndex, 1);
      this.requestsSubject.next([...requests]);
    }
    
    const sentIndex = sentRequests.indexOf(userId);
    if (sentIndex > -1) {
      sentRequests.splice(sentIndex, 1);
      this.sentRequestsSubject.next([...sentRequests]);
    }
  }

  acceptFriendRequest(requestId: string): void {
    const requests = this.requestsSubject.value;
    const request = requests.find(r => r.id === requestId);
    
    if (request) {
      request.status = FriendRequestStatus.ACCEPTED;
      this.requestsSubject.next([...requests]);
    }
  }

  rejectFriendRequest(requestId: string): void {
    const requests = this.requestsSubject.value;
    const requestIndex = requests.findIndex(r => r.id === requestId);
    
    if (requestIndex > -1) {
      requests.splice(requestIndex, 1);
      this.requestsSubject.next([...requests]);
    }
  }

  hasSentRequest(userId: string): boolean {
    return this.sentRequestsSubject.value.includes(userId);
  }

  private getMockRequests(): FriendRequest[] {
    return [
      {
        id: 'req1',
        senderId: '8',
        senderName: 'Michael Chen',
        senderProfilePicture: 'https://i.pravatar.cc/150?img=12',
        receiverId: '1',
        status: FriendRequestStatus.PENDING,
        timestamp: new Date('2024-10-27T14:30:00')
      },
      {
        id: 'req2',
        senderId: '9',
        senderName: 'Rachel Green',
        senderProfilePicture: 'https://i.pravatar.cc/150?img=20',
        receiverId: '1',
        status: FriendRequestStatus.PENDING,
        timestamp: new Date('2024-10-27T10:15:00')
      },
      {
        id: 'req3',
        senderId: '10',
        senderName: 'Tom Anderson',
        senderProfilePicture: 'https://i.pravatar.cc/150?img=15',
        receiverId: '1',
        status: FriendRequestStatus.PENDING,
        timestamp: new Date('2024-10-26T16:45:00')
      }
    ];
  }
}
