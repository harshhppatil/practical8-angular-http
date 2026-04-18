import { Component, OnInit } from '@angular/core';
import { ApiService }        from '../../services/api';
import { Post }              from '../../models/api.models';

@Component({ selector: 'app-post-list', templateUrl: './post-list.html', standalone: false })
export class PostListComponent implements OnInit {
  allPosts:  Post[] = [];
  posts:     Post[] = [];
  searchTerm = '';
  loading    = true;
  error      = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getPosts().subscribe({
      next: (data) => {
        this.allPosts = data;
        this.posts    = data;
        this.loading  = false;
      },
      error: (err) => { this.error = err.message; this.loading = false; },
    });
  }

  onSearch(): void {
    const term = this.searchTerm.toLowerCase().trim();
    this.posts = term
      ? this.allPosts.filter((p) => p.title.toLowerCase().includes(term))
      : this.allPosts;
  }
}