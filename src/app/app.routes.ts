import { Routes } from '@angular/router';
import { Jogos } from './views/jogos/jogos';
import { Home } from './views/home/home';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        //Criando a rota para a página jogos
        path: 'jogos',
        component: Jogos
    }
];