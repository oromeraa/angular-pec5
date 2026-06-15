import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { ListPageComponent } from './list-page/list-page.component';
import { ListRoutingModule } from './list-routing.module';

import { ScrollingModule } from '@angular/cdk/scrolling';
import { MatChipsModule } from '@angular/material/chips';

@NgModule({
  declarations: [ListPageComponent],
  imports: [CommonModule, ListRoutingModule, MatChipsModule, ScrollingModule],
})
export class ListModule {}
