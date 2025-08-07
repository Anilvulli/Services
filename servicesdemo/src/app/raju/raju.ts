import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Common } from '../common';

@Component({
  selector: 'app-raju',
  imports: [FormsModule],
  templateUrl: './raju.html',
  styleUrl: './raju.css'
})
export class Raju {
  rajuMsg:string='';receiveMsg1=''
  constructor (public c:Common){
  }
  send() {
    this.c.msg = this.rajuMsg;
  }
  receive1() {
    this.receiveMsg1 = this.c.msg1
  }
}
