import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-personaje-detalles-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './personaje-detalles-component.html',
  styleUrls: ['./personaje-detalles-component.css'],
})
export class PersonajeDetallesComponent implements OnInit {
  character: any = null;
  loading: boolean = false;
  error: string = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // First try to get passed character from navigation state to avoid extra fetch
    const navCharacter = (history && (history.state as any) && (history.state as any).character) ? (history.state as any).character : null;
    if (navCharacter) {
      this.character = navCharacter;
      this.loading = false;
      return;
    }

    this.loadCharacter();
  }

  async loadCharacter(): Promise<void> {
    this.loading = true;
    this.error = '';
    
    const id = this.route.snapshot.paramMap.get('id');
    console.log('Loading character with ID:', id);
    
    if (!id) {
      console.error('No id route param found');
      this.loading = false;
      return;
    }

    try {
      // Fetch character from API
      const response = await fetch(`https://dragonball-api.com/api/characters/${id}`);
      
      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }
      
      this.character = await response.json();
      console.log('Character data from API:', this.character);
      
      // Ensure originPlanet and transformations exist
      if (!this.character.originPlanet) {
        this.character.originPlanet = null;
      }
      if (!this.character.transformations) {
        this.character.transformations = [];
      }
      
    } catch (error) {
      console.error('Error loading character:', error);
      this.error = 'Error al cargar el personaje';
      // Datos de prueba como fallback (incluyen originPlanet y transformations)
      this.character = this.getTestCharacter(id);
    } finally {
      this.loading = false;
    }
  }

  private getTestCharacter(id: string): any {
    // Datos de prueba para cuando la API falle
    const testCharacters: { [key: string]: any } = {
      '1': {
        id: 1,
        name: 'Goku',
        ki: '9000',
        maxKi: '1000000000',
        race: 'Saiyan',
        gender: 'Male',
        description: 'El guerrero Saiyan más fuerte de la Tierra. Siempre busca superar sus límites para proteger a sus seres queridos.',
        image: 'https://static.wikia.nocookie.net/dragonball/images/6/6c/GokuManga1.png',
        affiliation: 'Z Fighter',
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
          },
          {
            id: 3,
            name: 'Super Saiyan 3',
            image: 'https://static.wikia.nocookie.net/dragonball/images/thumb/f/f8/Goku_ssj3.png',
            ki: '500000000'
          }
        ]
      },
      '2': {
        id: 2,
        name: 'Vegeta',
        ki: '8500',
        maxKi: '900000000',
        race: 'Saiyan',
        gender: 'Male',
        description: 'El príncipe de los Saiyans. Orgulloso y poderoso, siempre compite con Goku para ser el más fuerte.',
        image: 'https://static.wikia.nocookie.net/dragonball/images/9/9e/VegetaDBManga.png',
        affiliation: 'Z Fighter',
        originPlanet: {
          name: 'Vegeta',
          description: 'Planeta natal de los Saiyans'
        },
        transformations: [
          {
            id: 2,
            name: 'Super Saiyan',
            image: 'https://static.wikia.nocookie.net/dragonball/images/thumb/a/a5/Vegeta_ssj.png',
            ki: '120000000'
          },
          {
            id: 3,
            name: 'Super Saiyan 2',
            image: 'https://static.wikia.nocookie.net/dragonball/images/thumb/f/f4/Vegeta_ssj2.png',
            ki: '250000000'
          }
        ]
      }
    };
    
    return testCharacters[id] || null;
  }

  getKiPercentage(ki: string, maxKi: string): number {
    const kiNum = parseInt(ki) || 0;
    const maxKiNum = parseInt(maxKi) || 1;
    return maxKiNum > 0 ? (kiNum / maxKiNum) * 100 : 0;
  }
}