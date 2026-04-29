package com.isi.GestionDesFormations.DTO;

import lombok.Getter;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
public class ParticipantDTO {
    private int id;
    private String nom;
    private String prenom;
    private String email;
    private String telephone;
    private String structure;
    private String profil;
    private List<Long> formations = new ArrayList<>();
    private String initials;
}
