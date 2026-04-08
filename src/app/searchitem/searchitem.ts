import { Component, OnInit } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-search-item',
  templateUrl: './search-item.component.html',
  styleUrls: ['./search-item.component.css']
})
export class SearchitemComponent implements OnInit {
  
  private allUsernames: string[] = ['გიორგი', 'ნიკა', 'ანო', 'მარიამი', 'დავითი', 'ლუკა'];
  
  
  usernames$: Observable<string[]>;
  

  private searchSubject = new BehaviorSubject<string>('');

  constructor() {

    this.usernames$ = this.searchSubject.pipe(
      map(searchText => 
        this.allUsernames.filter(name => 
          name.toLowerCase().includes(searchText.toLowerCase())
        )
      )
    );
  }

  ngOnInit(): void {}

  
  findtxt(event: any): void {
    const value = event.target.value;
    this.searchSubject.next(value);
  }
}
