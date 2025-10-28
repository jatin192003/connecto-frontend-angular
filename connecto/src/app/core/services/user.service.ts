import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../models';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private currentUserId = '1';
  
  private usersSubject = new BehaviorSubject<User[]>(this.getMockUsers());
  public users$: Observable<User[]> = this.usersSubject.asObservable();

  private friendsSubject = new BehaviorSubject<string[]>(['2', '3', '4', '5', '6', '7']);
  public friends$: Observable<string[]> = this.friendsSubject.asObservable();

  constructor() { }

  getCurrentUser(): User {
    return this.getMockUsers().find(u => u.id === this.currentUserId)!;
  }

  getAllUsers(): Observable<User[]> {
    return this.users$;
  }

  getFriends(): Observable<User[]> {
    const friends = this.friendsSubject.value;
    const users = this.usersSubject.value;
    const friendUsers = users.filter(u => friends.includes(u.id));
    return new BehaviorSubject<User[]>(friendUsers).asObservable();
  }

  getNonFriends(): Observable<User[]> {
    const friends = this.friendsSubject.value;
    const users = this.usersSubject.value;
    const nonFriends = users.filter(u => u.id !== this.currentUserId && !friends.includes(u.id));
    return new BehaviorSubject<User[]>(nonFriends).asObservable();
  }

  getUserById(userId: string): User | undefined {
    return this.usersSubject.value.find(u => u.id === userId);
  }

  unfriend(userId: string): void {
    const friends = this.friendsSubject.value;
    const index = friends.indexOf(userId);
    
    if (index > -1) {
      friends.splice(index, 1);
      this.friendsSubject.next([...friends]);
    }
  }

  addFriend(userId: string): void {
    const friends = this.friendsSubject.value;
    
    if (!friends.includes(userId)) {
      friends.push(userId);
      this.friendsSubject.next([...friends]);
    }
  }

  isFriend(userId: string): boolean {
    return this.friendsSubject.value.includes(userId);
  }

  private getMockUsers(): User[] {
    return [
      {
        id: '1',
        name: 'Lily as Amanda',
        profilePicture: 'https://i.pravatar.cc/150?img=1',
        coverPhoto: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=800',
        bio: 'Software Developer | Travel Enthusiast',
        location: 'San Francisco, CA',
        email: 'lily.amanda@email.com'
      },
      {
        id: '2',
        name: 'Jasmine Dun',
        profilePicture: 'https://i.pravatar.cc/150?img=5',
        coverPhoto: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800',
        bio: 'Photography lover 📸',
        location: 'New York, NY'
      },
      {
        id: '3',
        name: 'Sarah Wilson',
        profilePicture: 'https://i.pravatar.cc/150?img=10',
        bio: 'Coffee addict ☕ | Web Developer',
        location: 'Seattle, WA'
      },
      {
        id: '4',
        name: 'David Martinez',
        profilePicture: 'https://i.pravatar.cc/150?img=14',
        bio: 'Entrepreneur | Tech Enthusiast',
        location: 'Austin, TX'
      },
      {
        id: '5',
        name: 'Emily Johnson',
        profilePicture: 'https://i.pravatar.cc/150?img=16',
        bio: 'Designer | Creative Thinker',
        location: 'Los Angeles, CA'
      },
      {
        id: '6',
        name: 'Alex Thompson',
        profilePicture: 'https://i.pravatar.cc/150?img=8',
        bio: 'Adventure Seeker 🏔️',
        location: 'Denver, CO'
      },
      {
        id: '7',
        name: 'Jessica Lee',
        profilePicture: 'https://i.pravatar.cc/150?img=9',
        bio: 'Book Lover 📚 | Writer',
        location: 'Boston, MA'
      },
      {
        id: '8',
        name: 'Michael Chen',
        profilePicture: 'https://i.pravatar.cc/150?img=12',
        bio: 'Fitness Coach | Nutrition Expert',
        location: 'Miami, FL'
      },
      {
        id: '9',
        name: 'Rachel Green',
        profilePicture: 'https://i.pravatar.cc/150?img=20',
        bio: 'Fashion Designer | Style Icon',
        location: 'Paris, France'
      },
      {
        id: '10',
        name: 'Tom Anderson',
        profilePicture: 'https://i.pravatar.cc/150?img=15',
        bio: 'Music Producer | DJ',
        location: 'London, UK'
      }
    ];
  }
}
