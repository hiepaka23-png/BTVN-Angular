import { Component, signal,computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DrinkModel } from './models';
import { MOCK_DRINKS } from './mock-drinks';
import { JsonPipe } from '@angular/common';
import { DecimalPipe} from '@angular/common';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,JsonPipe,DecimalPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('bai-tap-tra-sua');
  protected readonly tenQuan = signal('Quán Trà Sữa 102');
  protected readonly selectedDrink=signal<DrinkModel>(MOCK_DRINKS[0]);
  protected readonly demSoLy=signal<number>(1);
  protected readonly tongTien=computed(()=>
    this.selectedDrink().giaCoBan*this.demSoLy()
  )
  protected readonly toppingCanDung=computed(()=>
    this.selectedDrink().toppings.map(topping=>({
      name: topping.name,
      quantity: topping.quantity*this.demSoLy(),
      unit: topping.unit,
    }))
  )
  protected chonTraSuaThaiXanh(): void{
    this.selectedDrink.set(MOCK_DRINKS[0]);
  }
  protected chonTraSuaTruyenThong(): void{
    this.selectedDrink.set(MOCK_DRINKS[1]);
  }
  protected chonTraSuaSiCuLa(): void{
    this.selectedDrink.set(MOCK_DRINKS[2]);
  }
  protected tangSoLy(): void{
    this.demSoLy.update((n)=>n+1);
  }
  protected giamSoLy(): void{
    this.demSoLy.update((n)=>n>1?n-1:1);
  }
  
  protected tongTienSauGiamGia=computed (() =>{
    let tienGoc=this.tongTien();

    if(this.demSoLy()>=5){
      tienGoc*=0.9;
    }
    return tienGoc;
  });
  protected readonly tongSoTopping=computed(()=>{
    return this.toppingCanDung().reduce((total: number, topping)=>{
      return total+=topping.quantity;
    },0)
  })
}
