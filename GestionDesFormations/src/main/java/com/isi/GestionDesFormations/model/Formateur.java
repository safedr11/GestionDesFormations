package com.isi.GestionDesFormations.model;

import jakarta.persistence.*;

public class Formateur extends Intervenant{

    @Enumerated(EnumType.STRING)
    @Column(nullable=false)
    private Type type;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="id")
    private Employeur id;

}
