import { Component, Input } from '@angular/core';
import type { Post } from '@core/models/post.model';
import { PostService } from '@core/services/post.service';

@Component({
  selector: 'app-post-card',
  standalone: false,
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent {
  @Input() post!: Post;
  showCommentInput = false;
  commentText = '';

  constructor(private postService: PostService) { }

  get isLiked(): boolean {
    return this.postService.isPostLikedByCurrentUser(this.post.id);
  }

  get likesCount(): number {
    return this.post.likes.length;
  }

  get commentsCount(): number {
    return this.post.comments.length;
  }

  toggleLike(): void {
    this.postService.likePost(this.post.id);
  }

  toggleCommentInput(): void {
    this.showCommentInput = !this.showCommentInput;
  }

  addComment(): void {
    if (this.commentText.trim()) {
      this.postService.addComment(this.post.id, this.commentText);
      this.commentText = '';
      this.showCommentInput = false;
    }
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
