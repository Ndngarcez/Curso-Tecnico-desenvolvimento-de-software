import { Component } from '@angular/core';
import { Avatar } from '../avatar/avatar';
import { RouterLink } from '@angular/router';

@Component({
  imports: [Avatar, RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {



  
}
