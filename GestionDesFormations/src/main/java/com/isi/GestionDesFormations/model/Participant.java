package com.isi.GestionDesFormations.model;
import jakarta.persistence.*;
import lombok.*;
@Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Participant extends Intervenant {
    @ManyToOne
    @JoinColumn(name="structure_id")
    private Structure structure;
    @ManyToOne
    @JoinColumn(name="profil_id")
    private Profil profil;

    @Transient
    private Long assignedFormationId;
}
