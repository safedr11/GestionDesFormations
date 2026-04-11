package com.isi.GestionDesFormations.model;

import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Formateur extends Intervenant{

    @Enumerated(EnumType.STRING)
    @Column(nullable=false)
    private Type type;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="employeur_id")
    private Employeur employeur;

}
