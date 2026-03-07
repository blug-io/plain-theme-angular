import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Article, Category, PaginatedResponse, Tag } from '@blug-io/sdk';
import { Observable } from 'rxjs';

export type ArticleDetail = Article & {
  content?: string;
  author_name?: string;
};

@Injectable({ providedIn: 'root' })
export class BlugApiService {
  #http = inject(HttpClient);

  listArticles(page = 1): Observable<PaginatedResponse<Article>> {
    return this.#http.get<PaginatedResponse<Article>>(`/api/articles?page=${page}`);
  }

  getArticle(id: string): Observable<ArticleDetail> {
    return this.#http.get<ArticleDetail>(`/api/articles/${id}`);
  }

  listCategories(page = 1): Observable<PaginatedResponse<Category>> {
    return this.#http.get<PaginatedResponse<Category>>(`/api/categories?page=${page}`);
  }

  getCategory(id: string): Observable<Category> {
    return this.#http.get<Category>(`/api/categories/${id}`);
  }

  listTags(page = 1): Observable<PaginatedResponse<Tag>> {
    return this.#http.get<PaginatedResponse<Tag>>(`/api/tags?page=${page}`);
  }

  getTag(id: string): Observable<Tag> {
    return this.#http.get<Tag>(`/api/tags/${id}`);
  }
}
