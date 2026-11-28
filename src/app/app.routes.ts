import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { ForgotPassword } from './pages/forgot-password/forgot-password';
import { User } from './pages/user/user';
import { Catalogo } from './pages/catalogo/catalogo';
import { PaginaProduto } from './pages/produto/produto';
import { Pesquisa } from './pages/pesquisa/pesquisa';
import { Admin } from './pages/admin/admin';
import { Carrinho } from './pages/carrinho/carrinho';
import { Pedidos } from './pages/pedidos/pedidos';


export const routes: Routes = [
    { path: '', component: Home, title: 'F.Company' },
    { path: 'login', component: Login, title: 'Login' },
    { path: 'register', component: Register, title: 'Criar conta' },
    { path: 'forgot-password', component: ForgotPassword, title: 'Esqueci a senha' },
    { path: 'perfil', component: User, title: 'Meu perfil' },
    { path: 'pedidos', component: Pedidos, title: 'Meus pedidos' },
    { path: 'camisetas', component: Catalogo, title: 'Camisetas' },
    { path: 'calcas', component: Catalogo, title: 'Calças' },
    { path: 'shorts', component: Catalogo, title: 'Shorts' },
    { path: 'conjuntos', component: Catalogo, title: 'Conjuntos' },
    { path: 'acessorios', component: Catalogo, title: 'Acessórios' },
    { path: 'produto/:id', component: PaginaProduto, title: 'Produto' },
    { path: 'pesquisa', component:Pesquisa, title: 'Pesquisa' },
    { path: 'admin', component: Admin, title: 'Painel Administrativo' },
    {path: 'admin-produto-editar/:id', component: Admin, title: 'Editar produto' },
    {path: 'carrinho', component: Carrinho, title: 'carrinho'}

];