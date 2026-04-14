import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  name = "Rajat";
  age = '';
  number1 = 11;
  number2 = 14;
  marks: number = 0;
  imageUrl: string = "https://tse2.mm.bing.net/th/id/OIP.dJRgtbtpJ827mCUmbDVeBAHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3";
  isDisabled = true;
  handle() {
    console.log("Print done");
  }

  value:string='';

  getValue(event:any){
    this.value=event.target.value;
  }

  text:string='';

  showText(value:string){
    this.text=value;
  }

  greeting:string='';

  showHello(value:string){
    this.greeting=value;
  }
}

