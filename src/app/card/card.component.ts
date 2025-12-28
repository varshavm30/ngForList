import { getLocaleEraNames } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Icard } from '../models/card';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent {
  productCards:Icard[] =[
    {
    title:"HTML",
    content:"sdfgo;okjhgfghjkl;kjhgfdghjk"
  },

    {
    title:"HTML",
    content:"sdfgo;okjhgfghjkl;kjhgfdghjk"
  },
    {
    title:"HTML",
    content:"sdfgo;okjhgfghjkl;kjhgfdghjk"
  
  }
  

]
}


