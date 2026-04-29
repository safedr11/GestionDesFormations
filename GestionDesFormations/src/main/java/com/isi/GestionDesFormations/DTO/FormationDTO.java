package com.isi.GestionDesFormations.DTO;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class FormationDTO {
    private long id;
    private String titre;
    private String domaine;
    private String formateur;
    private String duree;
    private double budget;
    private int inscrits;
    private int capaciteMax;
    private int annee;
    private String statut;
}
