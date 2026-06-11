import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'TD-Form-Task-5-B';
  
@ViewChild('reviewForm') reviewForm !: NgForm

constructor(
  private _matSnackBar : MatSnackBar

){}
  
  onAdd(){
    if(this.reviewForm.invalid){
      this.reviewForm.form.markAllAsTouched()
      return
    }else{
      console.log(this.reviewForm);
      console.log(this.reviewForm.value);
      this.reviewForm.reset()
      this._matSnackBar.open(`Review submitted successfully !!!`, 'close', {
        duration : 3000,
        horizontalPosition : 'left',
        verticalPosition : 'top'
      })
      
    }
  }

}
