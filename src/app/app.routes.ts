import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home.page';
import { ArticlesPageComponent } from './pages/articles/articles.page';
import { ArticleDetailPageComponent } from './pages/article-detail/article-detail.page';
import { CategoriesPageComponent } from './pages/categories/categories.page';
import { CategoryDetailPageComponent } from './pages/category-detail/category-detail.page';
import { TagsPageComponent } from './pages/tags/tags.page';
import { TagDetailPageComponent } from './pages/tag-detail/tag-detail.page';
import { AboutPageComponent } from './pages/about/about.page';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'articles', component: ArticlesPageComponent },
  { path: 'articles/:id', component: ArticleDetailPageComponent },
  { path: 'categories', component: CategoriesPageComponent },
  { path: 'categories/:id', component: CategoryDetailPageComponent },
  { path: 'tags', component: TagsPageComponent },
  { path: 'tags/:id', component: TagDetailPageComponent },
  { path: 'about', component: AboutPageComponent },
];
