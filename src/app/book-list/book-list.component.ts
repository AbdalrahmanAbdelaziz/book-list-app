import { Component } from '@angular/core';
import { Book } from '../book';

@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})
export class BookListComponent {
  books: Book[] = [
    { title: 'Angular Basics',    author: 'John Doe',  price: 49.99, showDetails: false },
    { title: 'TypeScript Guide',  author: 'Jane Smith', price: 39.99, showDetails: false }
  ];

  // يستقبل الحدث من الابن
  onBookAdded(book: Book) {
    this.books.push({ ...book, showDetails: false });
  }

  toggleDetails(book: Book) {
    book.showDetails = !book.showDetails;
  }

  deleteBook(index: number) {
    this.books.splice(index, 1);
  }
}
