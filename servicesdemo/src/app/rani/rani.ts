import { Component } from '@angular/core';
import { Common } from '../common';
import { FormsModule }  from '@angular/forms'
@Component({
  selector: 'app-rani',
  imports: [FormsModule],
  templateUrl: './rani.html',
  styleUrl: './rani.css'
})
export class Rani {
  raniMsg = '';receiveMsg=''
  constructor(public cs: Common) {
    
  }
  send() {
    this.cs.msg1 = this.raniMsg;
  }
  receive() {
    this.receiveMsg = this.cs.msg
  }
}
