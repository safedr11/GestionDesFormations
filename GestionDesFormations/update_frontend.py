import os
import subprocess

# Paths
frontend_dir = "frontend"
os.chdir(frontend_dir)

# Run Angular CLI to generate components
subprocess.run("npx ng generate component components/dashboard --skip-tests", shell=True)
subprocess.run("npx ng generate component components/formations --skip-tests", shell=True)
subprocess.run("npx ng generate component components/participants --skip-tests", shell=True)

# Replace app.component.html
with open("src/app/app.component.html", "w") as f:
    f.write("""
<div class="dashboard-container">
  <aside class="sidebar">
    <div class="logo">
      <h2>Excellent Training</h2>
    </div>
    <ul class="nav-links">
      <li routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
        <a routerLink="/"><i class="fas fa-home"></i> Dashboard</a>
      </li>
      <li routerLinkActive="active">
        <a routerLink="/formations"><i class="fas fa-chalkboard-teacher"></i> Formations</a>
      </li>
      <li routerLinkActive="active">
        <a routerLink="/participants"><i class="fas fa-users"></i> Participants</a>
      </li>
      <li><a href="#"><i class="fas fa-user-tie"></i> Formateurs</a></li>
      <li><a href="#"><i class="fas fa-chart-pie"></i> Statistiques</a></li>
    </ul>
  </aside>

  <main class="main-content">
    <header>
      <div class="search-wrapper">
        <i class="fas fa-search"></i>
        <input type="search" placeholder="Search...">
      </div>
      <div class="user-wrapper">
        <img src="https://ui-avatars.com/api/?name=Admin&background=random" width="40px" height="40px" alt="">
        <div>
          <h4>Admin User</h4>
          <small>Administrateur</small>
        </div>
      </div>
    </header>

    <!-- Router Outlet for dynamic content -->
    <router-outlet></router-outlet>
  </main>
</div>
""")

# Replace app.component.ts
with open("src/app/app.component.ts", "w") as f:
    f.write("""
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'frontend';
}
""")

# Move original dashboard content to dashboard.component.html
with open("src/app/components/dashboard/dashboard.component.html", "w") as f:
    f.write("""
    <div class="cards">
      <div class="card-single">
        <div>
          <h1 *ngIf="statsGlobal">{{statsGlobal.totalFormations || 0}}</h1>
          <h1 *ngIf="!statsGlobal">...</h1>
          <span>Total Formations</span>
        </div>
        <div><i class="fas fa-book-open"></i></div>
      </div>

      <div class="card-single">
        <div>
          <h1 *ngIf="statsGlobal">{{statsGlobal.totalInscriptions || 0}}</h1>
          <h1 *ngIf="!statsGlobal">...</h1>
          <span>Inscriptions</span>
        </div>
        <div><i class="fas fa-clipboard-list"></i></div>
      </div>

      <div class="card-single">
        <div>
          <h1>12</h1>
          <span>Domaines</span>
        </div>
        <div><i class="fas fa-layer-group"></i></div>
      </div>
    </div>

    <div class="recent-grid">
      <div class="projects">
        <div class="card">
          <div class="card-header">
            <h3>Formations Récentes</h3>
            <button>Voir tout <span class="fas fa-arrow-right"></span></button>
          </div>
          <div class="card-body">
            <div class="table-responsive">
              <table width="100%">
                <thead>
                  <tr>
                    <td>Titre</td>
                    <td>Domaine</td>
                    <td>Status</td>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let formation of formations">
                    <td>{{formation.titre}}</td>
                    <td>{{formation.domaine?.libelle}}</td>
                    <td>
                      <span class="status" [ngClass]="formation.statut?.toLowerCase()"></span>
                      {{formation.statut}}
                    </td>
                  </tr>
                  <tr *ngIf="formations.length === 0">
                    <td colspan="3" class="text-center">Aucune formation trouvée.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
""")

# Replace dashboard.component.ts
with open("src/app/components/dashboard/dashboard.component.ts", "w") as f:
    f.write("""
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormationService } from '../../services/formation.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  statsGlobal: any = null;
  formations: any[] = [];

  constructor(private formationService: FormationService, private http: HttpClient) {}

  ngOnInit() {
    this.http.get('http://localhost:8080/api/statistiques/global').subscribe({
      next: (data) => this.statsGlobal = data,
      error: (err) => console.error(err)
    });

    this.formationService.getAll().subscribe({
      next: (data) => this.formations = data,
      error: (err) => console.error(err)
    });
  }
}
""")

# Replace app.routes.ts
with open("src/app/app.routes.ts", "w") as f:
    f.write("""
import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { FormationsComponent } from './components/formations/formations.component';
import { ParticipantsComponent } from './components/participants/participants.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'formations', component: FormationsComponent },
  { path: 'participants', component: ParticipantsComponent }
];
""")

# Formations component template
with open("src/app/components/formations/formations.component.html", "w") as f:
    f.write("""
<div style="padding: 2rem;">
  <h2>Liste des Formations</h2>
  <div class="card" style="margin-top: 1rem;">
    <div class="card-body">
      <table width="100%">
        <thead>
          <tr>
            <td>Titre</td>
            <td>Année</td>
            <td>Durée (Jours)</td>
            <td>Budget</td>
            <td>Statut</td>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let f of formations">
            <td>{{f.titre}}</td>
            <td>{{f.annee}}</td>
            <td>{{f.duree}}</td>
            <td>{{f.budget}} TND</td>
            <td><span class="status" [ngClass]="f.statut?.toLowerCase()"></span>{{f.statut}}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
""")

# Formations component ts
with open("src/app/components/formations/formations.component.ts", "w") as f:
    f.write("""
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormationService } from '../../services/formation.service';

@Component({
  selector: 'app-formations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './formations.component.html',
  styleUrls: ['./formations.component.css']
})
export class FormationsComponent implements OnInit {
  formations: any[] = [];
  constructor(private srv: FormationService) {}
  ngOnInit() {
    this.srv.getAll().subscribe(d => this.formations = d);
  }
}
""")

# Participants component template
with open("src/app/components/participants/participants.component.html", "w") as f:
    f.write("""
<div style="padding: 2rem;">
  <h2>Liste des Participants</h2>
  <div class="card" style="margin-top: 1rem;">
    <div class="card-body">
      <table width="100%">
        <thead>
          <tr>
            <td>Nom</td>
            <td>Prénom</td>
            <td>Email</td>
            <td>Téléphone</td>
            <td>Structure</td>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let p of participants">
            <td>{{p.nom}}</td>
            <td>{{p.prenom}}</td>
            <td>{{p.email}}</td>
            <td>{{p.tel}}</td>
            <td>{{p.structure?.libelle}}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
""")

# Participants component ts
with open("src/app/components/participants/participants.component.ts", "w") as f:
    f.write("""
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ParticipantService } from '../../services/participant.service';

@Component({
  selector: 'app-participants',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './participants.component.html',
  styleUrls: ['./participants.component.css']
})
export class ParticipantsComponent implements OnInit {
  participants: any[] = [];
  constructor(private srv: ParticipantService) {}
  ngOnInit() {
    this.srv.getAll().subscribe(d => this.participants = d);
  }
}
""")

print("Angular frontend routes and components updated successfully!")
