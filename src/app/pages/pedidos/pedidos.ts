import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { PedidoService } from '../../services/pedido';
import { Pedido } from '../../model/pedido';
import { ProdutoCarrinho } from '../../model/produto-carrinho';

@Component({
  selector: 'app-pedidos',
  imports: [RouterLink],
  templateUrl: './pedidos.html',
  styleUrl: './pedidos.css',
})
export class Pedidos implements OnInit {
  pedidos: Pedido[] = [];
  abertos: (number | string)[] = [];

  constructor(
    public auth: AuthService,
    private pedidoService: PedidoService
  ) {}

  ngOnInit(): void {
    this.carregarPedidos();
  }

  carregarPedidos() {
    if (!this.auth.usuarioLogado) {
      this.pedidos = [];
      return;
    }

    const usuarioId = String(this.auth.usuarioLogado.id);
    this.pedidoService.listarPorUsuario(usuarioId).subscribe({
      next: (pedidos) => {
        this.pedidos = [...pedidos].reverse();
        this.abertos = [];
        if (this.pedidos.length > 0 && this.pedidos[0].id !== undefined) {
          this.abertos.push(this.pedidos[0].id);
        }
      },
      error: (erro) => {
        console.error('Erro ao carregar pedidos', erro);
      }
    });
  }

  estaAberto(id?: number | string): boolean {
    if (id === undefined) return false;
    return this.abertos.includes(id);
  }

  alternarPedido(id?: number | string) {
    if (id === undefined) return;
    if (this.estaAberto(id)) {
      this.abertos = this.abertos.filter((aberto) => aberto !== id);
    } else {
      this.abertos.push(id);
    }
  }

  contarItens(pedido: Pedido): number {
    let total = 0;
    for (let item of pedido.itens) {
      total += item.quantidade;
    }
    return total;
  }

  totalPecas(): number {
    let total = 0;
    for (let pedido of this.pedidos) {
      total += this.contarItens(pedido);
    }
    return total;
  }

  totalGasto(): number {
    let soma = 0;
    for (let pedido of this.pedidos) {
      soma += pedido.total;
    }
    return soma;
  }

  subtotalItem(item: ProdutoCarrinho): number {
    return item.produto.preco * item.quantidade;
  }

  formatarPreco(preco: number): string {
    return 'R$ ' + preco.toFixed(2).replace('.', ',');
  }

  formatarData(dataIso: string): string {
    const data = new Date(dataIso);
    if (isNaN(data.getTime())) {
      return dataIso;
    }
    const dia = data.toLocaleDateString('pt-BR');
    const hora = data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    return `${dia} às ${hora}`;
  }
}
