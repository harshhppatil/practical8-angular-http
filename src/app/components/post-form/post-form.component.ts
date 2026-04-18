// Submits a new post to JSONPlaceholder via HTTP POST.
// JSONPlaceholder returns a fake 201 response with id: 101.
import { Component }  from '@angular/core';
import { NgForm }     from '@angular/forms';
import { ApiService } from '../../services/api';

@Component({ selector: 'app-post-form', templateUrl: './post-form.html',standalone: false })
export class PostFormComponent {
  formData = { userId: 1, title: '', body: '' };
  submitted   = false;
  loading     = false;
  successMsg  = '';
  errorMsg    = '';

  constructor(private api: ApiService) {}

  onSubmit(form: NgForm): void {
    this.submitted = true;
    if (form.invalid) return;

    this.loading = true;
    this.api.createPost(this.formData).subscribe({
      next: (post) => {
        this.successMsg = `Post created with ID: ${post.id}`;
        this.loading    = false;
        form.resetForm();
        this.submitted  = false;
      },
      error: (err) => {
        this.errorMsg = err.message;
        this.loading  = false;
      },
    });
  }
}
