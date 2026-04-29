import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formateurs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formateurs.component.html',
  styleUrls: ['./formateurs.component.css']
})
export class FormateursComponent implements OnInit {
  formateurs: any[] = [];
  showForm = false;
  editMode = false;
  q = '';
  form: any = { nom: '', prenom: '', email: '', tel: '', type: 'INTERNE', employeur: null };

  ngOnInit() {
    // Données de démonstration
    this.formateurs = [
      { id: 1, nom: 'Jlassi', prenom: 'Karim', email: 'k.jlassi@org.tn', tel: '98 123 456', type: 'INTERNE', employeur: '' },
      { id: 2, nom: 'Smith', prenom: 'John', email: 'j.smith@org.tn', tel: '98 123 457', type: 'EXTERNE', employeur: 'BDO Consulting' },
      { id: 3, nom: 'Gharbi', prenom: 'Sonia', email: 's.gharbi@org.tn', tel: '98 123 458', type: 'INTERNE', employeur: '' }
    ];
  }

  filtered() {
    if (!this.q) return this.formateurs;
    return this.formateurs.filter(f =>
      (f.nom + f.prenom).toLowerCase().includes(this.q.toLowerCase())
    );
  }

  openNew() {
    this.editMode = false;
    this.form = { nom: '', prenom: '', email: '', tel: '', type: 'INTERNE', employeur: null };
    this.showForm = true;
  }

  edit(f: any) {
    this.form = { ...f };
    this.editMode = true;
    this.showForm = true;
  }

  save() {
    if (this.editMode) {
      const index = this.formateurs.findIndex(f => f.id === this.form.id);
      if (index !== -1) {
        this.formateurs[index] = { ...this.form };
      }
    } else {
      const newId = Math.max(...this.formateurs.map(f => f.id), 0) + 1;
      this.formateurs.push({ ...this.form, id: newId });
    }
    this.closeForm();
  }

  del(id: number) {
    if (confirm('Supprimer ce formateur ?')) {
      this.formateurs = this.formateurs.filter(f => f.id !== id);
    }
  }

  closeForm() {
    this.showForm = false;
  }
}
