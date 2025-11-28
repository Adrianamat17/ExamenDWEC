import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-personajes-component',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './personajes-component.html',
  styleUrls: ['./personajes-component.css'],
})
export class PersonajesComponent implements OnInit {
  
  characters: any[] = [];
  loading: boolean = false;
  currentPage: number = 1;
  totalPages: number = 1;
  nextPageUrl: string | null = null;
  previousPageUrl: string | null = null;
  error: string = '';

  constructor(private cdr: ChangeDetectorRef) {}

  async ngOnInit(): Promise<void> {
    await this.loadCharacters();
  }

  async loadCharacters(page: number = 1): Promise<void> {
    this.loading = true;
    this.error = '';
    
    try {
      console.log('Loading characters page:', page);
      
      // Intentamos cargar de la API
      const response = await fetch(`https://dragonball-api.com/api/characters?page=${page}&limit=10`);
      
      if (response.ok) {
        const data = await response.json();
        this.characters = data.items;
        this.currentPage = data.meta.currentPage;
        this.totalPages = data.meta.totalPages;
        this.nextPageUrl = data.links.next;
        this.previousPageUrl = data.links.previous;
        console.log('Characters loaded from API:', this.characters);
      } else {
        throw new Error(`API error: ${response.status}`);
      }
      
    } catch (error) {
      console.error('Error loading characters:', error);
      this.error = 'Error al cargar los personajes';
      // Usamos datos de prueba como fallback y paginamos localmente
      const localData = this.getTestCharacters();
      const pageSize = 10;
      const computedTotal = Math.max(1, Math.ceil(localData.length / pageSize));
      const requestedPage = Math.min(Math.max(1, page), computedTotal);
      const start = (requestedPage - 1) * pageSize;
      const end = start + pageSize;
      this.characters = localData.slice(start, end);
      this.totalPages = computedTotal;
      this.currentPage = requestedPage;
      this.nextPageUrl = this.currentPage < this.totalPages ? 'local' : null;
      this.previousPageUrl = this.currentPage > 1 ? 'local' : null;
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  private getTestCharacters(): any[] {
    // Datos de prueba para cuando la API falle
    return [
      {
        id: 1,
        name: 'Goku',
        race: 'Saiyan',
        gender: 'Male',
        affiliation: 'Z Fighter',
        ki: '9000',
        maxKi: '1000000',
        description: 'El guerrero más fuerte de la Tierra. Siempre busca superar sus límites.',
        image: 'https://static.wikia.nocookie.net/dragonball/images/6/6c/GokuManga1.png',
        originPlanet: {
          name: 'Vegeta',
          description: 'Planeta natal de los Saiyans, destruido por Freezer'
        },
        transformations: [
          {
            id: 1,
            name: 'Super Saiyan',
            image: 'https://static.wikia.nocookie.net/dragonball/images/thumb/8/8b/GokuSSJ.png',
            ki: '150000000'
          },
          {
            id: 2,
            name: 'Super Saiyan 2',
            image: 'https://static.wikia.nocookie.net/dragonball/images/thumb/3/35/Goku_ssj2.png',
            ki: '300000000'
          }
        ]
      },
      {
        id: 2,
        name: 'Vegeta',
        race: 'Saiyan', 
        gender: 'Male',
        affiliation: 'Z Fighter',
        ki: '8500',
        maxKi: '900000',
        description: 'El príncipe de los Saiyans. Orgulloso y poderoso.',
        image: 'https://static.wikia.nocookie.net/dragonball/images/9/9e/VegetaDBManga.png',
        originPlanet: {
          name: 'Vegeta',
          description: 'Planeta natal de los Saiyans'
        },
        transformations: [
          {
            id: 3,
            name: 'Super Saiyan',
            image: 'https://static.wikia.nocookie.net/dragonball/images/thumb/a/a5/Vegeta_ssj.png',
            ki: '120000000'
          }
        ]
      },
      {
        id: 3,
        name: 'Gohan',
        race: 'Half-Saiyan',
        gender: 'Male',
        affiliation: 'Z Fighter',
        ki: '5000',
        maxKi: '500000',
        description: 'Hijo de Goku. Tiene un potencial oculto enorme.',
        image: 'https://static.wikia.nocookie.net/dragonball/images/4/4f/KidGohanManga.png',
        originPlanet: {
          name: 'Tierra',
          description: 'Planeta donde nació y creció Gohan'
        },
        transformations: [
          {
            id: 4,
            name: 'Super Saiyan',
            image: 'https://static.wikia.nocookie.net/dragonball/images/thumb/0/00/Gohan_ssj.png',
            ki: '100000000'
          },
          {
            id: 5,
            name: 'Super Saiyan 2',
            image: 'https://static.wikia.nocookie.net/dragonball/images/thumb/8/8c/Gohan_ssj2.png',
            ki: '250000000'
          }
        ]
      }
    ];
  }

 

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.loadCharacters(this.currentPage + 1);
    }
  }


  previousPage(): void {
    if (this.currentPage > 1) {
      this.loadCharacters(this.currentPage - 1);
    }
  }



}