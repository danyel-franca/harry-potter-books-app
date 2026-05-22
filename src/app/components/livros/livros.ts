import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LivroHarryPotterService } from '../../services/livro-harry-potter';
import { LivroHarryPotter } from '../../models/livro-harry-potter.model';

@Component({
  selector: 'app-livros',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './livros.html',
  styleUrl: './livros.css',
})

export class Livros implements OnInit {
  livros: LivroHarryPotter[] = [];

  constructor(private livroService: LivroHarryPotterService) {}

ngOnInit(): void {

  this.livroService.listarLivros().subscribe((resposta) => {

    console.log(resposta);

    this.livros = resposta;

  });

}
}
