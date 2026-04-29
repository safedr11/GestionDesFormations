package com.isi.GestionDesFormations.dto;

public class ParticipantDTO {
    private Long id;
    private String nom;
    private String prenom;
    private String email;
    private String telephone;
    private String structure;
    private String profil;
    private String initials;

    public ParticipantDTO() {}

    public ParticipantDTO(Long id, String nom, String prenom, String email,
                          String telephone, String structure, String profil) {
        this.id = id;
        this.nom = nom;
        this.prenom = prenom;
        this.email = email;
        this.telephone = telephone;
        this.structure = structure;
        this.profil = profil;
        this.initials = (prenom != null && nom != null) ?
                (prenom.substring(0, 1) + nom.substring(0, 1)).toUpperCase() : "";
    }

    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }

    public String getPrenom() { return prenom; }
    public void setPrenom(String prenom) { this.prenom = prenom; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getTelephone() { return telephone; }
    public void setTelephone(String telephone) { this.telephone = telephone; }

    public String getStructure() { return structure; }
    public void setStructure(String structure) { this.structure = structure; }

    public String getProfil() { return profil; }
    public void setProfil(String profil) { this.profil = profil; }

    public String getInitials() { return initials; }
    public void setInitials(String initials) { this.initials = initials; }
}