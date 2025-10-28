import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Post, Comment } from '../models';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private currentUserId = '1'; // Current logged-in user
  
  private postsSubject = new BehaviorSubject<Post[]>(this.getMockPosts());
  public posts$: Observable<Post[]> = this.postsSubject.asObservable();

  constructor() { }

  getPosts(): Observable<Post[]> {
    return this.posts$;
  }

  likePost(postId: string): void {
    const posts = this.postsSubject.value;
    const post = posts.find(p => p.id === postId);
    
    if (post) {
      const likeIndex = post.likes.indexOf(this.currentUserId);
      
      if (likeIndex > -1) {
        // Unlike the post
        post.likes.splice(likeIndex, 1);
      } else {
        // Like the post
        post.likes.push(this.currentUserId);
      }
      
      this.postsSubject.next([...posts]);
    }
  }

  addComment(postId: string, content: string): void {
    const posts = this.postsSubject.value;
    const post = posts.find(p => p.id === postId);
    
    if (post) {
      const newComment: Comment = {
        id: Date.now().toString(),
        userId: this.currentUserId,
        userName: 'Lily as Amanda',
        userProfilePicture: 'https://i.pravatar.cc/150?img=1',
        content,
        timestamp: new Date()
      };
      
      post.comments.push(newComment);
      this.postsSubject.next([...posts]);
    }
  }

  isPostLikedByCurrentUser(postId: string): boolean {
    const posts = this.postsSubject.value;
    const post = posts.find(p => p.id === postId);
    return post ? post.likes.includes(this.currentUserId) : false;
  }

  private getMockPosts(): Post[] {
    return [
      {
        id: '1',
        userId: '2',
        userName: 'Jasmine Dun',
        userProfilePicture: 'https://i.pravatar.cc/150?img=5',
        content: 'Just discovered this amazing sunset view! Nature never ceases to amaze me. 🌅',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
        timestamp: new Date('2024-10-28T10:30:00'),
        likes: ['3', '4', '5'],
        comments: [
          {
            id: 'c1',
            userId: '3',
            userName: 'Michael Chen',
            userProfilePicture: 'https://i.pravatar.cc/150?img=12',
            content: 'Absolutely stunning! 😍',
            timestamp: new Date('2024-10-28T11:00:00')
          }
        ]
      },
      {
        id: '2',
        userId: '3',
        userName: 'Sarah Wilson',
        userProfilePicture: 'https://i.pravatar.cc/150?img=10',
        content: 'Coffee and coding - the perfect combination for a productive Monday! ☕💻',
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600',
        timestamp: new Date('2024-10-28T09:15:00'),
        likes: ['1', '2', '4'],
        comments: []
      },
      {
        id: '3',
        userId: '4',
        userName: 'David Martinez',
        userProfilePicture: 'https://i.pravatar.cc/150?img=14',
        content: 'Excited to announce that I just launched my new project! Check it out and let me know what you think. 🚀',
        timestamp: new Date('2024-10-28T08:45:00'),
        likes: ['1', '2', '3', '5'],
        comments: [
          {
            id: 'c2',
            userId: '2',
            userName: 'Jasmine Dun',
            userProfilePicture: 'https://i.pravatar.cc/150?img=5',
            content: 'Congratulations! This looks amazing!',
            timestamp: new Date('2024-10-28T09:00:00')
          },
          {
            id: 'c3',
            userId: '5',
            userName: 'Emily Johnson',
            userProfilePicture: 'https://i.pravatar.cc/150?img=16',
            content: 'Well done! Can\'t wait to try it out',
            timestamp: new Date('2024-10-28T09:30:00')
          }
        ]
      },
      {
        id: '4',
        userId: '5',
        userName: 'Emily Johnson',
        userProfilePicture: 'https://i.pravatar.cc/150?img=16',
        content: 'Weekend vibes! Spending quality time with friends and family. Life is good! 🎉',
        image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600',
        timestamp: new Date('2024-10-27T18:20:00'),
        likes: ['1', '3'],
        comments: []
      },
      {
        id: '5',
        userId: '6',
        userName: 'Alex Thompson',
        userProfilePicture: 'https://i.pravatar.cc/150?img=8',
        content: 'Exploring the mountains this weekend. The views are absolutely breathtaking! 🏔️',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
        timestamp: new Date('2024-10-27T15:10:00'),
        likes: ['2', '4', '5'],
        comments: [
          {
            id: 'c4',
            userId: '4',
            userName: 'David Martinez',
            userProfilePicture: 'https://i.pravatar.cc/150?img=14',
            content: 'Wow! Where is this?',
            timestamp: new Date('2024-10-27T16:00:00')
          }
        ]
      },
      {
        id: '6',
        userId: '7',
        userName: 'Jessica Lee',
        userProfilePicture: 'https://i.pravatar.cc/150?img=9',
        content: 'Just finished reading an amazing book! Highly recommend "The Midnight Library" 📚',
        timestamp: new Date('2024-10-27T12:30:00'),
        likes: ['1', '2', '3', '4', '5'],
        comments: []
      }
    ];
  }
}
