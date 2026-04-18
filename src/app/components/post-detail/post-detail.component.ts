// ActivatedRoute reads :id from the URL.
// forkJoin fetches post + its comments in parallel.
import { Component, OnInit }  from '@angular/core';
import { ActivatedRoute }     from '@angular/router';
import { forkJoin }           from 'rxjs';
import { ApiService }         from '../../services/api';
import { Post, Comment }      from '../../models/api.models';

@Component({ selector: 'app-post-detail', templateUrl: './post-detail.html', standalone: false })
export class PostDetailComponent implements OnInit {
  post:     Post    | null = null;
  comments: Comment[]     = [];
  loading   = true;
  error     = '';

  constructor(
    private route: ActivatedRoute,
    private api:   ApiService,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    // Fetch post and its comments simultaneously
    forkJoin({
      post:     this.api.getPost(id),
      comments: this.api.getPostComments(id),
    }).subscribe({
      next: ({ post, comments }) => {
        this.post     = post;
        this.comments = comments;
        this.loading  = false;
      },
      error: (err) => { this.error = err.message; this.loading = false; },
    });
  }
}



