package com.isi.GestionDesFormations.model;

import jakarta.persistence.*;

import java.util.List;

@Entity
public class Participant extends Intervenant{
    @ManyToOne(fetch=FetchType.LAZY)
    @JoinColumn(name ="structure_id")
    private Structure structure;
    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
            name = "Participant_Formation",
            joinColumns = @JoinColumn(name = "participant_id"),
            inverseJoinColumns = @JoinColumn(name = "formation_id")
    )
    private List<Formation> formation;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="profil_id")
    private Profil profil;

}
