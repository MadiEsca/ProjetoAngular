import { Routes } from '@angular/router';
import { Jogos } from './views/jogos/jogos';
import { Home } from './views/home/home';
import { Contato } from './views/contato/contato';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        //Criando a rota para a página jogos
        path: 'jogos',
        component: Jogos
    },
    {
        //Criando a rota para a página de contato
        path: 'contato',
        component: Contato
    }
];