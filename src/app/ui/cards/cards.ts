import { Component, Input,  } from '@angular/core';

@Component({
  selector: 'app-cards',
  imports: [],
  templateUrl: './cards.html',
  styleUrl: './cards.css'
})
export class Cards {
  @Input() title = 'title';
  @Input() description = 'description';
  @Input() imglink='imglink';

}
