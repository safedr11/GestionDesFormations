import os

base_dir = "frontend/src/app"
models_dir = os.path.join(base_dir, "models")
services_dir = os.path.join(base_dir, "services")
components_dir = os.path.join(base_dir, "components")

os.makedirs(models_dir, exist_ok=True)
os.makedirs(services_dir, exist_ok=True)
os.makedirs(components_dir, exist_ok=True)

entities = [
    "Domaine", "Employeur", "Formateur", "Formation", 
    "Intervenant", "Participant", "Profil", "Structure", 
    "Utilisateur", "Role", "Inscription"
]

for entity in entities:
    # Model
    with open(os.path.join(models_dir, f"{entity.lower()}.ts"), "w") as f:
        f.write(f"export interface {entity} {{\n  id?: number | string;\n  // Add fields based on backend\n}}\n")
    
    # Service
    with open(os.path.join(services_dir, f"{entity.lower()}.service.ts"), "w") as f:
        f.write(f"""import {{ Injectable }} from '@angular/core';
import {{ HttpClient }} from '@angular/common/http';
import {{ Observable }} from 'rxjs';
import {{ {entity} }} from '../models/{entity.lower()}';

@Injectable({{
  providedIn: 'root'
}})
export class {entity}Service {{
  private apiUrl = 'http://localhost:8080/api/{entity.lower()}s';

  constructor(private http: HttpClient) {{}}

  getAll(): Observable<{entity}[]> {{
    return this.http.get<{entity}[]>(this.apiUrl);
  }}

  getById(id: number | string): Observable<{entity}> {{
    return this.http.get<{entity}>(`${{this.apiUrl}}/${{id}}`);
  }}

  create(data: {entity}): Observable<{entity}> {{
    return this.http.post<{entity}>(this.apiUrl, data);
  }}

  update(id: number | string, data: {entity}): Observable<{entity}> {{
    return this.http.put<{entity}>(this.apiUrl, data);
  }}

  delete(id: number | string): Observable<any> {{
    return this.http.delete(`${{this.apiUrl}}/${{id}}`);
  }}
}}
""")

print("Angular Services and Models generated successfully.")
