package com.isi.GestionDesFormations.dto;

import java.time.LocalDate;

public class FormationDTO {
    private Long id;
    private String titre;
    private String description;
    private LocalDate dateDebut;
    private LocalDate dateFin;
    private Integer dureeHeures;
    private Integer capacite;
    private Double budget;
    private String statut;
    private Long formateurId;
    private String formateurNom;
    private String domaine;
    private Integer inscritsActuels;

    // Constructeurs
    public FormationDTO() {}

    public FormationDTO(Long id, String titre, String description, LocalDate dateDebut,
                        LocalDate dateFin, Integer dureeHeures, Integer capacite,
                        Double budget, String statut, Long formateurId, String domaine) {
        this.id = id;
        this.titre = titre;
        this.description = description;
        this.dateDebut = dateDebut;
        this.dateFin = dateFin;
        this.dureeHeures = dureeHeures;
        this.capacite = capacite;
        this.budget = budget;
        this.statut = statut;
        this.formateurId = formateurId;
        this.domaine = domaine;
    }

    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitre() { return titre; }
    public void setTitre(String titre) { this.titre = titre; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public LocalDate getDateDebut() { return dateDebut; }
    public void setDateDebut(LocalDate dateDebut) { this.dateDebut = dateDebut; }

    public LocalDate getDateFin() { return dateFin; }
    public void setDateFin(LocalDate dateFin) { this.dateFin = dateFin; }

    public Integer getDureeHeures() { return dureeHeures; }
    public void setDureeHeures(Integer dureeHeures) { this.dureeHeures = dureeHeures; }

    public Integer getCapacite() { return capacite; }
    public void setCapacite(Integer capacite) { this.capacite = capacite; }

    public Double getBudget() { return budget; }
    public void setBudget(Double budget) { this.budget = budget; }

    public String getStatut() { return statut; }
    public void setStatut(String statut) { this.statut = statut; }

    public Long getFormateurId() { return formateurId; }
    public void setFormateurId(Long formateurId) { this.formateurId = formateurId; }

    public String getFormateurNom() { return formateurNom; }
    public void setFormateurNom(String formateurNom) { this.formateurNom = formateurNom; }

    public String getDomaine() { return domaine; }
    public void setDomaine(String domaine) { this.domaine = domaine; }

    public Integer getInscritsActuels() { return inscritsActuels; }
    public void setInscritsActuels(Integer inscritsActuels) { this.inscritsActuels = inscritsActuels; }
}