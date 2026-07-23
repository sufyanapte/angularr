import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { Singup } from './singup/singup';
import { Contact } from './contact/contact';
import { About } from './about/about';

export const routes: Routes = [{
    path: '',
   component :Home,
}, {
    path: 'login',
   component :Login,
},{
    path: 'signup',
   component :Singup,
},{
    path: 'contact',
    component :Contact,
},{
    path: 'about',
    component :About,
}];
