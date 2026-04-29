package com.isi.GestionDesFormations.dto;

public class FormateurDTO {
    private Long id;
    private String nom;
    private String prenom;
    private String email;
    private String telephone;
    private String type; // INTERNE ou EXTERNE
    private String employeur;
    private Integer nombreFormations;

    public FormateurDTO() {}

    public FormateurDTO(Long id, String nom, String prenom, String email,
                        String telephone, String type, String employeur) {
        this.id = id;
        this.nom = nom;
        this.prenom = prenom;
        this.email = email;
        this.telephone = telephone;
        this.type = type;
        this.employeur = employeur;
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

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getEmployeur() { return employeur; }
    public void setEmployeur(String employeur) { this.employeur = employeur; }

    public Integer getNombreFormations() { return nombreFormations; }
    public void setNombreFormations(Integer nombreFormations) { this.nombreFormations = nombreFormations; }
}