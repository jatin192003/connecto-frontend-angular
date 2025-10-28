import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import type { Post } from '@core/models/post.model';
import { PostService } from '@core/services/post.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  posts$!: Observable<Post[]>;

  constructor(private postService: PostService) { }

  ngOnInit(): void {
    this.posts$ = this.postService.getPosts();
  }
}
