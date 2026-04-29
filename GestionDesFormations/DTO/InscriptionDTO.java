package com.isi.GestionDesFormations.dto;

import java.time.LocalDate;

public class InscriptionDTO {
    private Long id;
    private Long formationId;
    private String formationTitre;
    private Long participantId;
    private String participantNom;
    private LocalDate dateInscription;
    private String statut;
    private Double prixPaye;

    public InscriptionDTO() {}

    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getFormationId() { return formationId; }
    public void setFormationId(Long formationId) { this.formationId = formationId; }

    public String getFormationTitre() { return formationTitre; }
    public void setFormationTitre(String formationTitre) { this.formationTitre = formationTitre; }

    public Long getParticipantId() { return participantId; }
    public void setParticipantId(Long participantId) { this.participantId = participantId; }

    public String getParticipantNom() { return participantNom; }
    public void setParticipantNom(String participantNom) { this.participantNom = participantNom; }

    public LocalDate getDateInscription() { return dateInscription; }
    public void setDateInscription(LocalDate dateInscription) { this.dateInscription = dateInscription; }

    public String getStatut() { return statut; }
    public void setStatut(String statut) { this.statut = statut; }

    public Double getPrixPaye() { return prixPaye; }
    public void setPrixPaye(Double prixPaye) { this.prixPaye = prixPaye; }
}