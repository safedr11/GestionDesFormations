package com.isi.GestionDesFormations.model;
import jakarta.persistence.*;
import lombok.*;
@Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Formateur extends Intervenant {
    @Enumerated(EnumType.STRING)
    private Type type;
    @ManyToOne
    @JoinColumn(name="employeur_id")
    private Employeur employeur;

    public boolean isInterne() {
        return this.type == Type.INTERNE;
    }
}
