import { Component, EventEmitter, Output } from '@angular/core';
import { Book } from '../book';

@Component({
  selector: 'app-add-book',
  templateUrl: './add-book.component.html',
  styleUrls: ['./add-book.component.css']
})
export class AddBookComponent {
  showAddForm = false;

  newTitle = '';
  newAuthor = '';
  newPrice: number | null = null;

  @Output() bookAdded = new EventEmitter<Book>();

  addBookFromInputs() {
    if (this.newTitle && this.newAuthor && (this.newPrice ?? 0) > 0) {
      const book: Book = {
        title: this.newTitle.trim(),
        author: this.newAuthor.trim(),
        price: Number(this.newPrice),
        showDetails: false
      };
      this.bookAdded.emit(book);

      this.newTitle = '';
      this.newAuthor = '';
      this.newPrice = null;
      this.showAddForm = false;
    }
  }
}
