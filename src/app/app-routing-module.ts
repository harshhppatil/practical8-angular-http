import { NgModule }             from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent }        from './components/home/home.component';
import { PostListComponent }    from './components/post-list/post-list.component';
import { PostDetailComponent }  from './components/post-detail/post-detail.component';
import { PostFormComponent }    from './components/post-form/post-form.component';
import { UserListComponent }    from './components/user-list/user-list.component';
import { NotFoundComponent }    from './components/not-found/not-found.component';

const routes: Routes = [
  // 1. Redirect empty path to home [cite: 154]
  { path: '',              redirectTo: 'home', pathMatch: 'full' },
  
  // 2. Standard static routes [cite: 155-157, 159]
  { path: 'home',          component: HomeComponent },
  { path: 'posts',         component: PostListComponent },
  { path: 'posts/create',  component: PostFormComponent },
  { path: 'users',         component: UserListComponent },

  // 3. Dynamic route with parameter :id [cite: 158]
  { path: 'posts/:id',     component: PostDetailComponent },

  // 4. Wildcard route for 404 errors — must be LAST [cite: 160]
  { path: '**',            component: NotFoundComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}