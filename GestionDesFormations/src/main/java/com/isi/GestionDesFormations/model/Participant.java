package com.isi.GestionDesFormations.model;

import jakarta.persistence.*;

import java.util.List;

@Entity
@Table(name="Participant")
public class Participant extends Intervenant{
    @ManyToOne(fetch=FetchType.LAZY)
    @JoinColumn(name ="id")
    private Structure idStructure;
    @ManyToMany(fetch = FetchType.LAZY)
    @JoinColumn(name="id")
    private List<Formation> idFormation;

}
