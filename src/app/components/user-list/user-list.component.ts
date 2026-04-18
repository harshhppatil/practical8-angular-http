// Subject bridges the (input) event to the RxJS pipeline.
// debounceTime(400) waits for typing to pause before searching.
// switchMap cancels the previous search Observable on each new term.
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, Subscription }        from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { ApiService }  from '../../services/api';
import { User }        from '../../models/api.models';

@Component({ selector: 'app-user-list', templateUrl: './user-list.html', standalone: false })
export class UserListComponent implements OnInit, OnDestroy {
  allUsers:   User[] = [];
  users:      User[] = [];
  searchTerm  = '';
  loading     = true;
  error       = '';

  // Subject emits a new value on every keystroke
  private search$ = new Subject<string>();
  private sub!:    Subscription;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    // Load all users once on init
    this.api.getUsers().subscribe({
      next:  (data) => { this.allUsers = data; this.users = data; this.loading = false; },
      error: (err)  => { this.error = err.message; this.loading = false; },
    });

    // Set up debounced search pipeline
    this.sub = this.search$.pipe(
      debounceTime(400),
      distinctUntilChanged(),
    ).subscribe((term) => {
      this.users = term
        ? this.allUsers.filter((u) =>
            u.name.toLowerCase().includes(term.toLowerCase()) ||
            u.email.toLowerCase().includes(term.toLowerCase()))
        : this.allUsers;
    });
  }

  onSearch(term: string): void {
    // Push value into Subject — triggers debounce pipeline
    this.search$.next(term);
  }

  // Unsubscribe on destroy to prevent memory leaks
  ngOnDestroy(): void { this.sub.unsubscribe(); }
}

